import AVFoundation

let format  = AVAudioFormat(standardFormatWithSampleRate: 44100, channels: 2)!
let engine  = AVAudioEngine()
var sounds  = [String: [Float]]()
var next    = 0
var silence = Date()

let players = (0..<48).map { _ -> AVAudioPlayerNode in
    let player = AVAudioPlayerNode()
    engine.attach(player)
    engine.connect(player, to: engine.mainMixerNode, format: format)
    return player
}

func load(_ name: String, _ base64: String) {
    guard let data = Data(base64Encoded: base64) else { return }
    sounds[name] = data.withUnsafeBytes { raw in
        (0..<(data.count / 2)).map { i in
            Float(Int16(littleEndian: raw.loadUnaligned(fromByteOffset: i * 2, as: Int16.self))) / 32768
        }
    }
}

func play(_ name: String, _ volume: Float, _ pan: Float) {
    guard let samples = sounds[name], !samples.isEmpty,
          let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(samples.count)),
          let out = buffer.floatChannelData else { return }
    buffer.frameLength = buffer.frameCapacity
    let left  = volume * min(1, 1 - pan)
    let right = volume * min(1, 1 + pan)
    for i in 0..<samples.count {
        out[0][i] = samples[i] * left
        out[1][i] = samples[i] * right
    }
    if !engine.isRunning {
        try? engine.start()
        guard engine.isRunning else { return }
    }
    let player = players[next]
    next = (next + 1) % players.count
    player.stop()
    player.scheduleBuffer(buffer, at: nil, options: [], completionHandler: nil)
    player.play()
    silence = max(silence, Date(timeIntervalSinceNow: Double(samples.count) / format.sampleRate))
}

struct Flow {
    var aimLeft:  Float = 0
    var aimRight: Float = 0
    var aimOpen:  Float = 0
    var left:     Float = 0
    var right:    Float = 0
    var open:     Float = 0
    var low:      Float = 0
    var lower:    Float = 0
    var position  = 0
}

var flows = [String: UnsafeMutablePointer<Flow>]()

func startFlow(_ name: String) -> UnsafeMutablePointer<Flow>? {
    guard let samples = sounds[name], !samples.isEmpty else { return nil }
    let count = samples.count
    let wave  = UnsafeMutablePointer<Float>.allocate(capacity: count)
    wave.initialize(from: samples, count: count)
    let flow  = UnsafeMutablePointer<Flow>.allocate(capacity: 1)
    flow.initialize(to: Flow())
    let ease  = 1 - exp(-1 / (Float(format.sampleRate) * 0.04))

    let node = AVAudioSourceNode(format: format) { silent, _, frames, list in
        let buffers = UnsafeMutableAudioBufferListPointer(list)
        guard buffers.count == 2,
              let left  = buffers[0].mData?.assumingMemoryBound(to: Float.self),
              let right = buffers[1].mData?.assumingMemoryBound(to: Float.self) else { return noErr }
        var f = flow.pointee
        for i in 0..<Int(frames) {
            f.left  += (f.aimLeft  - f.left)  * ease
            f.right += (f.aimRight - f.right) * ease
            f.open  += (f.aimOpen  - f.open)  * ease
            f.low   += (wave[f.position] - f.low) * f.open
            f.lower += (f.low - f.lower) * f.open
            left[i]  = f.lower * f.left
            right[i] = f.lower * f.right
            f.position = f.position + 1 == count ? 0 : f.position + 1
        }
        if f.aimLeft + f.aimRight == 0 && f.left + f.right < 0.00001 {
            f.left  = 0
            f.right = 0
            silent.pointee = true
        }
        flow.pointee.left     = f.left
        flow.pointee.right    = f.right
        flow.pointee.open     = f.open
        flow.pointee.low      = f.low
        flow.pointee.lower    = f.lower
        flow.pointee.position = f.position
        return noErr
    }
    engine.attach(node)
    engine.connect(node, to: engine.mainMixerNode, format: format)
    flows[name] = flow
    return flow
}

func loop(_ name: String, _ volume: Float, _ pan: Float, _ cutoff: Float) {
    guard let flow = flows[name] ?? (volume > 0 ? startFlow(name) : nil) else { return }
    if volume > 0 && !engine.isRunning {
        try? engine.start()
    }
    flow.pointee.aimLeft  = volume * min(1, 1 - pan)
    flow.pointee.aimRight = volume * min(1, 1 + pan)
    flow.pointee.aimOpen  = 1 - exp(-2 * Float.pi * cutoff / Float(format.sampleRate))
}

let watch  = DispatchQueue(label: "pointer")
var hidden = false
var away   = false
var alive  = Date()
var window = CGRect.null
var pen    = CGRect.null
var probe: (at: CGPoint, numbers: [Double], since: Date)?

func allowBackgroundHiding() {
    typealias Connection = @convention(c) () -> Int32
    typealias SetProperty = @convention(c) (Int32, Int32, CFString, CFTypeRef) -> Int32
    guard let connection = dlsym(dlopen(nil, RTLD_NOW), "CGSMainConnectionID"),
          let property   = dlsym(dlopen(nil, RTLD_NOW), "CGSSetConnectionProperty") else { return }
    let id = unsafeBitCast(connection, to: Connection.self)()
    _ = unsafeBitCast(property, to: SetProperty.self)(id, id, "SetsCursorInBackground" as CFString, kCFBooleanTrue)
}

func kittyWindow(at point: CGPoint) -> CGRect {
    let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
    for info in list where info[kCGWindowLayer as String] as? Int == 0 {
        guard let bounds = info[kCGWindowBounds as String] as? NSDictionary,
              let rect   = CGRect(dictionaryRepresentation: bounds), rect.contains(point) else { continue }
        return info[kCGWindowOwnerName as String] as? String == "kitty" ? rect.insetBy(dx: 6, dy: 6) : .null
    }
    return .null
}

func pixelsPerPoint(at point: CGPoint) -> Double {
    var display = CGMainDisplayID()
    var count: UInt32 = 0
    CGGetDisplaysWithPoint(point, 1, &display, &count)
    guard let mode = CGDisplayCopyDisplayMode(display), mode.width > 0 else { return 1 }
    return Double(mode.pixelWidth) / Double(mode.width)
}

func showPointer() {
    away = false
    guard hidden else { return }
    hidden = false
    CGDisplayShowCursor(CGMainDisplayID())
}

func hidePointer(_ numbers: [Double]) {
    if numbers.count == 6 { away = false }
    guard !away, let at = CGEvent(source: nil)?.location else { return }
    alive = Date()
    if !hidden {
        window = kittyWindow(at: at)
        guard !window.isNull else { return }
        pen    = .null
        probe  = nil
        hidden = true
        allowBackgroundHiding()
        CGDisplayHideCursor(CGMainDisplayID())
        watchPointer()
    }
    if numbers.count == 6 { probe = (at, numbers, Date()) }
}

func pointerLeft() {
    guard pen.isNull else { return }
    showPointer()
    away = true
}

func locatePen(_ at: CGPoint, _ n: [Double]) {
    let current = kittyWindow(at: at)
    guard !current.isNull else { return }
    let scale = pixelsPerPoint(at: at)
    let rect  = CGRect(x: at.x + (n[2] - n[0]) / scale, y: at.y + (n[3] - n[1]) / scale,
                       width: (n[4] - n[2]) / scale, height: (n[5] - n[3]) / scale)
    window = current
    pen    = rect.intersection(current)
}

func watchPointer() {
    watch.asyncAfter(deadline: .now() + 0.008) {
        guard hidden else { return }
        guard alive.timeIntervalSinceNow > -1.5 else { return showPointer() }
        if let at = CGEvent(source: nil)?.location {
            if let p = probe {
                if p.at != at {
                    probe = nil
                } else if p.since.timeIntervalSinceNow < -0.03 {
                    probe = nil
                    locatePen(at, p.numbers)
                }
            }
            let area = pen.isNull ? window : pen
            let back = CGPoint(x: min(max(at.x, area.minX), area.maxX - 1), y: min(max(at.y, area.minY), area.maxY - 1))
            if back != at {
                CGWarpMouseCursorPosition(back)
                CGAssociateMouseAndMouseCursorPosition(1)
            }
        }
        watchPointer()
    }
}

while let line = readLine() {
    let words = line.split(separator: " ")
    if words.count == 3, words[0] == "load" {
        load(String(words[1]), String(words[2]))
    } else if words.count == 4, words[0] == "play", let volume = Float(words[2]), let pan = Float(words[3]) {
        play(String(words[1]), volume, pan)
    } else if words.count == 5, words[0] == "loop", let volume = Float(words[2]), let pan = Float(words[3]), let cutoff = Float(words[4]) {
        loop(String(words[1]), volume, pan, cutoff)
    } else if words.count > 1, words[0] == "pointer" {
        let order   = words[1]
        let numbers = words.dropFirst(2).compactMap { Double($0) }
        watch.async {
            switch order {
            case "hide": hidePointer(numbers)
            case "left": pointerLeft()
            default:     showPointer()
            }
        }
    }
}

watch.sync { showPointer() }

for flow in flows.values {
    flow.pointee.aimLeft  = 0
    flow.pointee.aimRight = 0
}

Thread.sleep(forTimeInterval: max(0.5, silence.timeIntervalSinceNow + 0.2))
