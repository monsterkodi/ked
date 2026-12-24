import AVFoundation

let format  = AVAudioFormat(standardFormatWithSampleRate: 44100, channels: 2)!
let engine  = AVAudioEngine()
var sounds  = [String: [Float]]()
var next    = 0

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
}

while let line = readLine() {
    let words = line.split(separator: " ")
    if words.count == 3, words[0] == "load" {
        load(String(words[1]), String(words[2]))
    } else if words.count == 4, words[0] == "play", let volume = Float(words[2]), let pan = Float(words[3]) {
        play(String(words[1]), volume, pan)
    }
}

Thread.sleep(forTimeInterval: 0.5)
