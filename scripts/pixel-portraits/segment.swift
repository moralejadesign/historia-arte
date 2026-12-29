import Vision
import AppKit
import CoreImage
let dir = CommandLine.arguments[1], out = CommandLine.arguments[2]
let ctx = CIContext()
func save(_ pb: CVPixelBuffer, _ path: String) { let ci = CIImage(cvPixelBuffer: pb); if let cg = ctx.createCGImage(ci, from: ci.extent) { try! NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: path)) } }
var all: [String: Any] = [:]
for f in try! FileManager.default.contentsOfDirectory(atPath: dir).sorted() where f.hasSuffix(".png") {
  let id = String(f.dropLast(4))
  guard let img = NSImage(contentsOfFile: dir + "/" + f)?.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let faces = VNDetectFaceLandmarksRequest(), seg = VNGeneratePersonSegmentationRequest(), fg = VNGenerateForegroundInstanceMaskRequest()
  seg.qualityLevel = .accurate; seg.outputPixelFormat = kCVPixelFormatType_OneComponent8
  let h = VNImageRequestHandler(cgImage: img, options: [:])
  try? h.perform([faces]); try? h.perform([seg]); try? h.perform([fg])
  var r: [String: Any] = ["w": img.width, "h": img.height]
  if let face = faces.results?.max(by: { $0.boundingBox.width < $1.boundingBox.width }) {
    let b = face.boundingBox
    r["box"] = [b.minX, 1 - b.maxY, b.width, b.height]
    let size = CGSize(width: 1, height: 1)
    func pts(_ x: VNFaceLandmarkRegion2D?) -> [[Double]] { (x?.pointsInImage(imageSize: size) ?? []).map { [Double($0.x), Double(1 - $0.y)] } }
    let l = face.landmarks
    r["lm"] = ["leftEye": pts(l?.leftEye), "rightEye": pts(l?.rightEye), "leftBrow": pts(l?.leftEyebrow), "rightBrow": pts(l?.rightEyebrow), "nose": pts(l?.nose), "lips": pts(l?.outerLips), "inner": pts(l?.innerLips), "leftPupil": pts(l?.leftPupil), "rightPupil": pts(l?.rightPupil)]
  }
  if let m = seg.results?.first?.pixelBuffer { save(m, out + "/" + id + "-seg.png"); r["seg"] = true }
  if let o = fg.results?.first, let m = try? o.generateScaledMaskForImage(forInstances: o.allInstances, from: h) {
    let ci = CIImage(cvPixelBuffer: m).applyingFilter("CIColorMatrix", parameters: [:]); if let cg = ctx.createCGImage(ci, from: ci.extent, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.linearSRGB)!) { try! NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out + "/" + id + "-fg.png")); r["fg"] = true }
  }
  all[id] = r
}
try! JSONSerialization.data(withJSONObject: all).write(to: URL(fileURLWithPath: out + "/faces.json"))
