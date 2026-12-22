import CoreText
import CoreGraphics
import Foundation

let arg = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "{}"
let specs = (try? JSONSerialization.jsonObject(with: Data(arg.utf8))) as? [String: [String: String]] ?? [:]

func descriptor(_ spec: [String: String]?) -> CTFontDescriptor? {
    guard let spec = spec else { return nil }
    var attrs: [CFString: String] = [:]
    if let ps = spec["postscript"] {
        attrs[kCTFontNameAttribute] = ps
    } else if let family = spec["family"] {
        attrs[kCTFontFamilyNameAttribute] = family
        if let style = spec["style"] { attrs[kCTFontStyleNameAttribute] = style }
    } else {
        return nil
    }
    return CTFontDescriptorCreateWithAttributes(attrs as CFDictionary)
}

let regular = descriptor(specs["regular"]) ?? CTFontDescriptorCreateWithAttributes([kCTFontFamilyNameAttribute: "Menlo"] as CFDictionary)
var fonts: [String: CTFont] = [:]

func font(_ px: CGFloat, _ bold: Bool, _ italic: Bool) -> CTFont {
    let key = "\(px) \(bold) \(italic)"
    if let f = fonts[key] { return f }
    let face = bold ? (italic ? "bolditalic" : "bold") : (italic ? "italic" : "regular")
    var f: CTFont
    if let desc = descriptor(specs[face]) {
        f = CTFontCreateWithFontDescriptor(desc, px, nil)
    } else {
        f = CTFontCreateWithFontDescriptor(regular, px, nil)
        var traits: CTFontSymbolicTraits = []
        if bold { traits.insert(.traitBold) }
        if italic { traits.insert(.traitItalic) }
        if !traits.isEmpty, let t = CTFontCreateCopyWithSymbolicTraits(f, px, nil, traits, traits) { f = t }
    }
    fonts[key] = f
    return f
}

func unitAdvance() -> CGFloat {
    let f = font(100, false, false)
    var c: [UniChar] = Array("M".utf16)
    var g: CGGlyph = 0
    CTFontGetGlyphsForCharacters(f, &c, &g, 1)
    var adv = CGSize.zero
    CTFontGetAdvancesForGlyphs(f, .horizontal, &g, &adv, 1)
    return adv.width / 100
}

let unit = unitAdvance()

func render(_ req: [String: Any]) -> String? {
    guard let text = req["c"] as? String,
          let s = req["s"] as? Int, let width = req["w"] as? Int,
          let cw = req["cw"] as? Int, let ch = req["ch"] as? Int else { return nil }

    let basePx = CGFloat(cw) / unit
    let base = font(basePx, false, false)
    let asc = CTFontGetAscent(base), dsc = CTFontGetDescent(base), lead = CTFontGetLeading(base)
    if Int((asc + dsc + lead).rounded(.up)) != ch { return nil }

    var f = font(basePx * CGFloat(s), req["b"] as? Bool ?? false, req["i"] as? Bool ?? false)
    let str = text as CFString
    f = CTFontCreateForString(f, str, CFRange(location: 0, length: CFStringGetLength(str)))

    let w = s * cw * width
    let h = s * ch
    let space = CGColorSpaceCreateDeviceGray()
    guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w,
                              space: space, bitmapInfo: CGImageAlphaInfo.none.rawValue) else { return nil }
    ctx.setFillColor(gray: 0, alpha: 1)
    ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.setFillColor(gray: 1, alpha: 1)
    ctx.setShouldAntialias(true)
    ctx.setShouldSmoothFonts(false)

    let pad = (CGFloat(ch) - (asc + dsc + lead)) / 2
    let baseline = CGFloat(h) - (pad + lead / 2 + asc) * CGFloat(s)

    var chars = Array(text.utf16)
    var glyphs = [CGGlyph](repeating: 0, count: chars.count)
    CTFontGetGlyphsForCharacters(f, &chars, &glyphs, chars.count)
    var advances = [CGSize](repeating: .zero, count: glyphs.count)
    CTFontGetAdvancesForGlyphs(f, .horizontal, &glyphs, &advances, glyphs.count)
    var pos: [CGPoint] = []
    var x: CGFloat = 0
    for a in advances {
        pos.append(CGPoint(x: x, y: baseline))
        x += a.width
    }
    CTFontDrawGlyphs(f, &glyphs, &pos, glyphs.count, ctx)

    guard let data = ctx.data else { return nil }
    return Data(bytes: data, count: w * h).base64EncodedString()
}

setvbuf(stdout, nil, _IOLBF, 0)

while let line = readLine() {
    guard let json = try? JSONSerialization.jsonObject(with: Data(line.utf8)) as? [String: Any],
          let id = json["id"] as? Int else { continue }
    if let mask = render(json) {
        print("\(id) \(mask)")
    } else {
        print("\(id) -")
    }
}
