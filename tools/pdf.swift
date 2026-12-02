// PDF helper (PDFKit). Build: swiftc -O tools/pdf.swift -o tools/bin/pdf
//   pdf index <pdf> A B          page <TAB> char count <TAB> first line
//   pdf text  <pdf> A B          text of pages A..B
//   pdf png   <pdf> P out.png    one page, width 1280
//   pdf jpg   <pdf> P out.jpg    one page, max width 1280, quality 0.72
//   pdf sheet <pdf> A B out.png  contact sheet, 3 columns, max 12 pages
//   pdf all   <pdf> outdir       every page at 100 dpi (max width 1280) as outdir/pNNN.jpg
//   pdf grid  <pdf> dir out.png P...  2-column sheet from already rendered dir/pNNN.jpg, max 8
import AppKit
import PDFKit

func fail(_ m: String) -> Never { FileHandle.standardError.write((m + "\n").data(using: .utf8)!); exit(1) }
let a = Array(CommandLine.arguments.dropFirst())
guard a.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { fail("usage: pdf <cmd> <pdf> ...") }

func num(_ i: Int) -> Int {
    guard a.count > i, let n = Int(a[i]), n >= 1, n <= doc.pageCount else { fail("bad page number (1..\(doc.pageCount))") }
    return n
}
func text(_ n: Int) -> String { (doc.page(at: n - 1)?.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines) }

func canvas(_ w: Int, _ h: Int, _ draw: () -> Void) -> NSBitmapImageRep {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    NSColor.white.setFill(); NSRect(x: 0, y: 0, width: w, height: h).fill()
    draw()
    NSGraphicsContext.restoreGraphicsState()
    return rep
}
func thumb(_ n: Int, _ width: CGFloat) -> NSImage {
    let page = doc.page(at: n - 1)!
    let b = page.bounds(for: .mediaBox)
    let turned = page.rotation % 180 != 0
    let ratio = turned ? b.width / b.height : b.height / b.width
    return page.thumbnail(of: NSSize(width: width, height: (width * ratio).rounded()), for: .mediaBox)
}
func render(_ n: Int) -> NSBitmapImageRep {
    let img = thumb(n, 1280)
    return canvas(Int(img.size.width), Int(img.size.height)) { img.draw(in: NSRect(origin: .zero, size: img.size)) }
}
func save(_ rep: NSBitmapImageRep, _ path: String, _ type: NSBitmapImageRep.FileType) {
    let data = rep.representation(using: type, properties: type == .jpeg ? [.compressionFactor: 0.72] : [:])!
    do { try data.write(to: URL(fileURLWithPath: path)) } catch { fail("cannot write \(path)") }
}

switch a[0] {
case "index":
    for n in num(2)...num(3) {
        let s = text(n)
        print("\(n)\t\(s.count)\t\((s.split(separator: "\n").first.map(String.init) ?? "").prefix(70))")
    }
case "text":
    for n in num(2)...num(3) { let s = text(n); print("=== p\(n) [\(s.count)]"); print(s.replacingOccurrences(of: "\u{FFFC}", with: "[img]")) }
case "png", "jpg":
    guard a.count == 4 else { fail("usage: pdf \(a[0]) <pdf> P out") }
    save(render(num(2)), a[3], a[0] == "png" ? .png : .jpeg)
case "sheet":
    guard a.count == 5 else { fail("usage: pdf sheet <pdf> A B out.png") }
    let pages = Array(num(2)...num(3))
    guard pages.count <= 12 else { fail("max 12 pages per sheet") }
    let cw = 426, ch = 262, cols = 3, rows = (pages.count + cols - 1) / cols
    let rep = canvas(cw * cols, ch * rows) {
        for (i, n) in pages.enumerated() {
            let x = (i % cols) * cw, y = (rows - 1 - i / cols) * ch
            let img = thumb(n, CGFloat(cw - 6))
            let s = min(1, CGFloat(ch - 22) / img.size.height)
            img.draw(in: NSRect(x: CGFloat(x + 3), y: CGFloat(y + 2), width: img.size.width * s, height: img.size.height * s))
            ("p\(n)" as NSString).draw(at: NSPoint(x: x + 4, y: y + ch - 18),
                withAttributes: [.font: NSFont.boldSystemFont(ofSize: 14), .foregroundColor: NSColor.red])
            NSColor.gray.setStroke(); NSBezierPath.stroke(NSRect(x: x, y: y, width: cw, height: ch))
        }
    }
    save(rep, a[4], .png)
case "all":
    try? FileManager.default.createDirectory(atPath: a[2], withIntermediateDirectories: true)
    for n in 1...doc.pageCount {
        autoreleasepool {
            let page = doc.page(at: n - 1)!
            let b = page.bounds(for: .mediaBox)
            let w = min(1280, ((page.rotation % 180 != 0 ? b.height : b.width) * 100 / 72).rounded())
            let img = thumb(n, w)
            let rep = canvas(Int(img.size.width), Int(img.size.height)) { img.draw(in: NSRect(origin: .zero, size: img.size)) }
            let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.75])!
            try! data.write(to: URL(fileURLWithPath: String(format: "%@/p%03d.jpg", a[2], n)))
        }
    }
    print("\(doc.pageCount) halaman")
case "grid":
    guard a.count >= 5, a.count <= 12 else { fail("usage: pdf grid <pdf> dir out.png P... (max 8)") }
    let pages = (4..<a.count).map { num($0) }
    let cw = 640, ch = 372, rows = (pages.count + 1) / 2
    let rep = canvas(cw * 2, ch * rows) {
        for (i, n) in pages.enumerated() {
            guard let img = NSImage(contentsOfFile: String(format: "%@/p%03d.jpg", a[2], n)) else { fail("missing slide \(n)") }
            let x = (i % 2) * cw, y = (rows - 1 - i / 2) * ch
            let s = min(CGFloat(cw - 4) / img.size.width, CGFloat(ch - 4) / img.size.height)
            img.draw(in: NSRect(x: CGFloat(x + 2), y: CGFloat(y + 2), width: img.size.width * s, height: img.size.height * s))
            ("p\(n)" as NSString).draw(at: NSPoint(x: x + 4, y: y + ch - 20),
                withAttributes: [.font: NSFont.boldSystemFont(ofSize: 15), .foregroundColor: NSColor.red, .backgroundColor: NSColor.white])
            NSColor.gray.setStroke(); NSBezierPath.stroke(NSRect(x: x, y: y, width: cw, height: ch))
        }
    }
    save(rep, a[3], .png)
default:
    fail("unknown command \(a[0])")
}
