// Prepares the desktop display from Sketchfab for the site:
//   node scripts/make-display-glb.cjs <downloaded imac.glb> <output.glb>
// "Apple iMac 27-inch Retina 5K (Late 2015)" by dub, CC BY 4.0:
// https://sketchfab.com/3d-models/apple-imac-27-inch-retina-5k-late-2015-3d8da1f1492e47adb4424f4208951a15
// Changes: only the display and its stand are kept (no keyboard, mouse, cables or logo), it is
// turned to face the viewer, and plain materials replace the pictures.
const fs = require('fs')
const path = require('path')
const { Matrix4, Matrix3, ShapeUtils, Vector2, Vector3 } = require('three')

const [, , input, output] = process.argv
const PARTS = [
  { node: 'Object_6', name: 'Body', material: 0 },
  { node: 'Object_8', name: 'Stand', material: 0 },
  { node: 'Object_10', name: 'StandJoint', material: 0 },
  { node: 'Object_24', name: 'Front', material: 1 },
  { node: 'Object_26', name: 'Screen', material: 2 }, // the site puts the project picture on this one
]
const materials = [
  { name: 'Aluminium', doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.61, 0.63, 0.665, 1], metallicFactor: 1, roughnessFactor: 0.36 } },
  { name: 'Glass', doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.006, 0.006, 0.007, 1], metallicFactor: 0, roughnessFactor: 0.35 } },
  { name: 'Screen', doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.004, 0.004, 0.005, 1], metallicFactor: 0, roughnessFactor: 0.5 } },
]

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
// where every node really is, turned so the screen faces +Z
const world = new Map()
const visit = (i, parent) => {
  const n = src.nodes[i]
  const m = parent.clone()
  if (n.matrix) m.multiply(new Matrix4().fromArray(n.matrix))
  else if (n.translation || n.rotation || n.scale) throw new Error(`node ${n.name}: only matrices are handled`)
  world.set(n.name, { m, mesh: n.mesh })
  for (const c of n.children || []) visit(c, m)
}
for (const i of src.scenes[0].nodes) visit(i, new Matrix4().makeRotationY(Math.PI / 2))

// The logo is two holes cut into the metal under the screen (the apple and its leaf): close them.
const LOGO = { x: [33.9, 34.12], y: [-1.17, -0.92], z: -0.155 } // behind z is the back of the case
function fillLogo(pos, nor, idx) {
  const at = (i) => pos.slice(i * 3, i * 3 + 3)
  const ids = new Map()
  const weld = [] // corners at the same place count as one
  for (let i = 0; i < pos.length / 3; i++) {
    const key = at(i).map((x) => x.toFixed(4)).join()
    // keep the corner whose normal looks forward, so the patch is lit like the metal around it
    if (!ids.has(key) || nor[i * 3 + 2] > nor[ids.get(key) * 3 + 2]) ids.set(key, i)
    weld.push(key)
  }
  const edges = new Map()
  for (let t = 0; t < idx.length; t += 3)
    for (let k = 0; k < 3; k++) {
      const pair = [ids.get(weld[idx[t + k]]), ids.get(weld[idx[t + ((k + 1) % 3)]])]
      const key = [...pair].sort((a, b) => a - b).join()
      edges.set(key, edges.has(key) ? null : pair)
    }
  const inside = (i) => at(i)[0] > LOGO.x[0] && at(i)[0] < LOGO.x[1] && at(i)[1] > LOGO.y[0] && at(i)[1] < LOGO.y[1] && at(i)[2] > LOGO.z
  // Its rim is bevelled and would still catch the light: press everything there flat onto the metal.
  // The metal under the screen is one plane, leaning back 10 degrees.
  const lean = (10 * Math.PI) / 180
  const n = [0, Math.sin(lean), Math.cos(lean)]
  const height = (i) => at(i)[1] * n[1] + at(i)[2] * n[2]
  const rim = [...Array(pos.length / 3).keys()].filter(inside)
  const top = rim.map(height).reduce((a, b) => Math.max(a, b))
  for (const i of rim) {
    const lift = top - height(i)
    for (const k of [0, 1, 2]) {
      pos[i * 3 + k] += n[k] * lift
      nor[i * 3 + k] = n[k]
    }
  }
  const near = new Map()
  for (const pair of edges.values()) {
    if (!pair || pair[0] === pair[1] || !pair.every(inside)) continue
    for (const [a, b] of [pair, [...pair].reverse()]) near.set(a, [...(near.get(a) || []), b])
  }
  let holes = 0
  while (near.size) {
    const loop = [near.keys().next().value]
    for (let next = near.get(loop[0])[0]; next !== undefined; next = near.get(next)?.find((n) => !loop.includes(n))) loop.push(next)
    loop.forEach((i) => near.delete(i))
    let flat = loop.map((i) => new Vector2(at(i)[0], at(i)[1]))
    if (ShapeUtils.isClockWise(flat)) {
      loop.reverse()
      flat = flat.reverse()
    }
    for (const face of ShapeUtils.triangulateShape(flat, [])) idx.push(...face.map((k) => loop[k]))
    holes++
  }
  if (holes !== 2) throw new Error(`expected the logo to be 2 holes, found ${holes}`)
}

const chunks = []
let length = 0
const out = {
  asset: { version: '2.0', generator: 'make-display-glb.cjs', extras: { ...src.asset.extras, changes: 'Only the display and stand kept, logo removed, materials changed.' } },
  scene: 0, scenes: [{ nodes: PARTS.map((_, i) => i) }], nodes: [], meshes: [], materials, accessors: [], bufferViews: [], buffers: [],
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
for (const part of PARTS) {
  const { m, mesh } = world.get(part.node)
  const p = src.meshes[mesh].primitives[0]
  const normals = new Matrix3().getNormalMatrix(m)
  const v = new Vector3()
  const through = (list, f) => list.flatMap((_, i) => (i % 3 ? [] : f(v.fromArray(list, i)).toArray()))
  const pos = through(read(p.attributes.POSITION), (q) => q.applyMatrix4(m))
  let nor = through(read(p.attributes.NORMAL), (q) => q.applyMatrix3(normals).normalize())
  if (part.name === 'Screen' && nor[2] < 0) nor = nor.map((x) => -x) // must look at the viewer
  const idx = read(p.indices)
  if (m.determinant() < 0) for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]
  if (part.name === 'Body') fillLogo(pos, nor, idx)
  out.meshes.push({ name: part.name, primitives: [{ attributes: { POSITION: accessor(pos, 'VEC3'), NORMAL: accessor(nor, 'VEC3') }, indices: accessor(idx, 'SCALAR'), material: part.material }] })
  out.nodes.push({ name: part.name, mesh: out.meshes.length - 1 })
}
out.buffers.push({ byteLength: length })

let json = Buffer.from(JSON.stringify(out))
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)])
const u32 = (...n) => Buffer.from(Uint32Array.from(n).buffer)
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, Buffer.concat([u32(0x46546c67, 2, 28 + json.length + length), u32(json.length, 0x4e4f534a), json, u32(length, 0x004e4942), ...chunks]))
console.log(output, Math.round(fs.statSync(output).size / 1024) + ' kB')
