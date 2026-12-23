// Prepares the phone and the tablet from Sketchfab for the site:
//   node scripts/make-handheld-glb.cjs phone  <downloaded iphone.glb> public/models/phone.glb
//   node scripts/make-handheld-glb.cjs tablet <downloaded ipad.glb>   public/models/tablet.glb
// phone:  "Apple iPhone 13 Pro Max" by DatSketch, CC BY 4.0:
//   https://sketchfab.com/3d-models/apple-iphone-13-pro-max-4328dea00e47497dbeac73c556121bc9
// tablet: "Apple Ipad Pro 2020" by ArjB, CC BY 4.0:
//   https://sketchfab.com/3d-models/apple-ipad-pro-2020-6c744f3da64247cfb2a0cbfeaf361c87
// Changes: the logo, the rear cameras and other parts nobody sees are left out, the device is
// turned to face the viewer, plain materials replace the pictures, and the tablet body is simplified.
const fs = require('fs')
const path = require('path')
const { BufferGeometry, Float32BufferAttribute, Matrix4, Matrix3, Vector3, Quaternion } = require('three')

const ALUMINIUM = { name: 'Aluminium', color: [0.61, 0.63, 0.665, 1], metal: 1, rough: 0.36 }
const GRAPHITE = { name: 'Graphite', color: [0.085, 0.088, 0.095, 1], metal: 1, rough: 0.32 }
const SEAM = { name: 'Seam', color: [0.03, 0.031, 0.034, 1], metal: 0, rough: 0.6 }
const GLASS = { name: 'Glass', color: [0.006, 0.006, 0.007, 1], metal: 0, rough: 0.35 }
const SCREEN = { name: 'Screen', color: [0.004, 0.004, 0.005, 1], metal: 0, rough: 0.5 }
const DEVICES = {
  phone: {
    turn: new Matrix4().makeRotationY(Math.PI),
    parts: [
      ['Frame_Frame_0', 'Frame', GRAPHITE],
      ['Frame_Antenna_0', 'Antenna', SEAM],
      ['Frame_Frame2_0', 'FrameDetail', GRAPHITE],
      ['Button_Frame_0', 'Buttons', GRAPHITE],
      ['Circle.003_Frame_0', 'ButtonRims', GRAPHITE],
      ['Body_Body_0', 'Back', GRAPHITE],
      ['Body_Bezel_0', 'Front', GLASS],
      ['Body_Mic_0', 'Earpiece', SEAM],
      ['Body_Material_0', 'FrontSensors', GLASS],
      ['Body_Camera Glass_0', 'FrontCamera', GLASS],
      ['Body.001_Screen Glass_0', 'Screen', SCREEN], // the site puts the project picture on this one; it has the notch cut out
    ],
  },
  tablet: {
    // lying face down in the file: stand it up, then on its long side
    turn: new Matrix4().makeRotationZ(Math.PI / 2).multiply(new Matrix4().makeRotationX(-Math.PI / 2)),
    parts: [
      ['Object_14', 'Body', ALUMINIUM, 0.1], // the last number is how much of the detail to keep
      ['Object_15', 'Front', GLASS],
      ['Object_19', 'PencilStrip', ALUMINIUM],
      ['Object_17', 'Screen', SCREEN],
    ],
  },
}

const [, , kind, input, output] = process.argv
const device = DEVICES[kind]
if (!device || !input || !output) throw new Error('usage: make-handheld-glb.cjs phone|tablet <in.glb> <out.glb>')

const file = fs.readFileSync(input)
const jsonLength = file.readUInt32LE(12)
const src = JSON.parse(file.subarray(20, 20 + jsonLength))
const bin = file.subarray(28 + jsonLength)

function read(i) {
  const a = src.accessors[i]
  const v = src.bufferViews[a.bufferView]
  const size = { SCALAR: 1, VEC3: 3 }[a.type]
  const bytes = a.componentType === 5123 ? 2 : 4
  const stride = v.byteStride || size * bytes
  const start = (v.byteOffset || 0) + (a.byteOffset || 0)
  const out = []
  for (let k = 0; k < a.count; k++)
    for (let q = 0; q < size; q++) {
      const at = start + k * stride + q * bytes
      out.push(a.componentType === 5126 ? bin.readFloatLE(at) : bytes === 2 ? bin.readUInt16LE(at) : bin.readUInt32LE(at))
    }
  return out
}

// where every part really is, turned to face +Z
const world = new Map()
const visit = (i, parent) => {
  const n = src.nodes[i]
  const own = n.matrix
    ? new Matrix4().fromArray(n.matrix)
    : new Matrix4().compose(new Vector3(...(n.translation || [0, 0, 0])), new Quaternion(...(n.rotation || [0, 0, 0, 1])), new Vector3(...(n.scale || [1, 1, 1])))
  const m = parent.clone().multiply(own)
  if (n.mesh !== undefined) world.set(n.name, { m, mesh: n.mesh })
  for (const c of n.children || []) visit(c, m)
}
for (const i of src.scenes[0].nodes) visit(i, device.turn)

const chunks = []
let length = 0
const materials = [...new Set(device.parts.map((p) => p[2]))]
const out = {
  asset: { version: '2.0', generator: 'make-handheld-glb.cjs', extras: { ...src.asset.extras, changes: 'Logo, rear cameras and hidden parts removed, materials changed.' } },
  scene: 0, scenes: [{ nodes: device.parts.map((_, i) => i) }], nodes: [], meshes: [],
  materials: materials.map((m) => ({ name: m.name, doubleSided: true, pbrMetallicRoughness: { baseColorFactor: m.color, metallicFactor: m.metal, roughnessFactor: m.rough } })),
  accessors: [], bufferViews: [], buffers: [],
}
function accessor(list, type) {
  const index = type === 'SCALAR'
  const typed = (index ? Uint16Array : Float32Array).from(list)
  const data = Buffer.from(typed.buffer)
  const pad = Buffer.alloc((4 - (data.length % 4)) % 4)
  out.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: data.length, target: index ? 34963 : 34962 })
  chunks.push(data, pad)
  length += data.length + pad.length
  const a = { bufferView: out.bufferViews.length - 1, componentType: index ? 5123 : 5126, count: index ? list.length : list.length / 3, type }
  if (!index) for (const [key, pick] of [['min', Math.min], ['max', Math.max]]) a[key] = [0, 1, 2].map((k) => typed.filter((_, i) => i % 3 === k).reduce((x, y) => pick(x, y)))
  return out.accessors.push(a) - 1
}

async function simplify(pos, idx, keep) {
  const { MeshoptSimplifier } = await import('three/examples/jsm/libs/meshopt_simplifier.module.js')
  const { mergeVertices, toCreasedNormals } = await import('three/examples/jsm/utils/BufferGeometryUtils.js')
  await MeshoptSimplifier.ready
  let g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g = mergeVertices(g, 1e-4) // the file splits its corners, which blocks simplifying
  const [slim] = MeshoptSimplifier.simplify(Uint32Array.from(g.index.array), g.attributes.position.array, 3, Math.floor((idx.length * keep) / 3) * 3, 0.002, ['Prune'])
  g.setIndex([...slim])
  g = mergeVertices(toCreasedNormals(g, 0.6), 1e-4)
  return [[...g.attributes.position.array], [...g.attributes.normal.array], [...g.index.array]]
}

async function main() {
  for (const [node, name, material, keep] of device.parts) {
    const { m, mesh } = world.get(node)
    const p = src.meshes[mesh].primitives[0]
    const normals = new Matrix3().getNormalMatrix(m)
    const v = new Vector3()
    const through = (list, f) => list.flatMap((_, i) => (i % 3 ? [] : f(v.fromArray(list, i)).toArray()))
    let pos = through(read(p.attributes.POSITION), (q) => q.applyMatrix4(m))
    let nor = through(read(p.attributes.NORMAL), (q) => q.applyMatrix3(normals).normalize())
    if (name === 'Screen' && nor[2] < 0) nor = nor.map((x) => -x) // must look at the viewer
    let idx = read(p.indices)
    if (keep) [pos, nor, idx] = await simplify(pos, idx, keep)
    out.meshes.push({ name, primitives: [{ attributes: { POSITION: accessor(pos, 'VEC3'), NORMAL: accessor(nor, 'VEC3') }, indices: accessor(idx, 'SCALAR'), material: materials.indexOf(material) }] })
    out.nodes.push({ name, mesh: out.meshes.length - 1 })
    console.log(name, idx.length / 3, 'triangles')
  }
  out.buffers.push({ byteLength: length })

  let json = Buffer.from(JSON.stringify(out))
  json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)])
  const u32 = (...n) => Buffer.from(Uint32Array.from(n).buffer)
  fs.mkdirSync(path.dirname(output), { recursive: true })
  fs.writeFileSync(output, Buffer.concat([u32(0x46546c67, 2, 28 + json.length + length), u32(json.length, 0x4e4f534a), json, u32(length, 0x004e4942), ...chunks]))
  console.log(output, Math.round(fs.statSync(output).size / 1024) + ' kB')
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
