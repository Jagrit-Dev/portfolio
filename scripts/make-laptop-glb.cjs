// Prepares the laptop from Sketchfab for the site:
//   node scripts/make-laptop-glb.cjs <downloaded laptop.glb> <output.glb>   (needs ffmpeg)
// "Laptop" by Aullwen, CC BY 4.0: https://sketchfab.com/3d-models/laptop-7d870e900889481395b4a575b9fa8c3e
// Changes: the display becomes its own mesh "Screen", the lid leans back, the body is
// aluminium instead of flat grey, and nothing glows any more.
const fs = require('fs')
const os = require('os')
const path = require('path')
const { execFileSync } = require('child_process')

const [, , input, output] = process.argv
const LEAN = 12 // degrees past upright
const DISPLAY = [38, 39] // the two triangles of the display in the lid

const file = fs.readFileSync(input)
const jsonLength = file.readUInt32LE(12)
const src = JSON.parse(file.subarray(20, 20 + jsonLength))
const bin = file.subarray(28 + jsonLength)

function read(i) {
  const a = src.accessors[i]
  const v = src.bufferViews[a.bufferView]
  const size = { SCALAR: 1, VEC2: 2, VEC3: 3 }[a.type]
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
const part = (m) => {
  const p = src.meshes[m].primitives[0]
  return { pos: read(p.attributes.POSITION), nor: read(p.attributes.NORMAL), uv: read(p.attributes.TEXCOORD_0), idx: read(p.indices) }
}
// only these triangles, and only the corners they use
function take(g, keep) {
  const map = new Map()
  const out = { pos: [], nor: [], uv: [], idx: [] }
  for (let t = 0; t < g.idx.length / 3; t++) {
    if (!keep(t)) continue
    for (const v of g.idx.slice(t * 3, t * 3 + 3)) {
      if (!map.has(v)) {
        map.set(v, map.size)
        out.pos.push(...g.pos.slice(v * 3, v * 3 + 3))
        out.nor.push(...g.nor.slice(v * 3, v * 3 + 3))
        out.uv.push(...g.uv.slice(v * 2, v * 2 + 2))
      }
      out.idx.push(map.get(v))
    }
  }
  return out
}

const chunks = []
const out = {
  asset: { version: '2.0', generator: 'make-laptop-glb.cjs', extras: { ...src.asset.extras, changes: 'Display separated, lid tilted, materials changed.' } },
  scene: 0, scenes: [{ nodes: [0] }], nodes: [], meshes: [], materials: [], textures: [], images: [],
  samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }], accessors: [], bufferViews: [], buffers: [],
}
let length = 0
function store(data, target) {
  const pad = Buffer.alloc((4 - (data.length % 4)) % 4)
  out.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: data.length, ...(target && { target }) })
  chunks.push(data, pad)
  length += data.length + pad.length
  return out.bufferViews.length - 1
}
function accessor(list, type, size) {
  const index = type === 'SCALAR'
  const data = Buffer.from((index ? Uint16Array : Float32Array).from(list).buffer)
  const a = { bufferView: store(data, index ? 34963 : 34962), componentType: index ? 5123 : 5126, count: list.length / size, type }
  if (type === 'VEC3') {
    const axis = (k) => Array.from(Float32Array.from(list)).filter((_, i) => i % 3 === k)
    a.min = [0, 1, 2].map((k) => axis(k).reduce((x, y) => Math.min(x, y)))
    a.max = [0, 1, 2].map((k) => axis(k).reduce((x, y) => Math.max(x, y)))
  }
  return out.accessors.push(a) - 1
}
const mesh = (name, g, material) =>
  out.meshes.push({
    name,
    primitives: [{ attributes: { POSITION: accessor(g.pos, 'VEC3', 3), NORMAL: accessor(g.nor, 'VEC3', 3), TEXCOORD_0: accessor(g.uv, 'VEC2', 2) }, indices: accessor(g.idx, 'SCALAR', 1), material }],
  }) - 1

// The colour picture is black (keys, bezel), mid grey (body) and white (letters).
// From it: a new colour picture, and one that says where it is metal (blue) and how rough (green).
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'laptop-'))
const BODY = 'between(val,100,225)'
const LUTS = {
  color: `lutrgb=r='if(${BODY},205,if(lt(val,100),17+val*0.6,225))':g='if(${BODY},208,if(lt(val,100),18+val*0.6,226))':b='if(${BODY},213,if(lt(val,100),20+val*0.6,228))'`,
  metal: `lutrgb=r='0':g='if(${BODY},92,150)':b='if(${BODY},255,0)'`,
}
function picture(image, lut) {
  const v = src.bufferViews[src.images[image].bufferView]
  const from = path.join(tmp, 'in.png')
  const to = path.join(tmp, 'out.png')
  fs.writeFileSync(from, bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', from, '-vf', `format=rgb24,${LUTS[lut]}`, '-frames:v', '1', to])
  out.images.push({ mimeType: 'image/png', bufferView: store(fs.readFileSync(to)) })
  return out.textures.push({ sampler: 0, source: out.images.length - 1 }) - 1
}
const material = (name, image) =>
  out.materials.push({
    name,
    doubleSided: true,
    pbrMetallicRoughness: { baseColorTexture: { index: picture(image, 'color') }, metallicRoughnessTexture: { index: picture(image, 'metal') }, metallicFactor: 1, roughnessFactor: 1 },
  }) - 1
const imageOf = (m) => src.textures[src.materials[m].pbrMetallicRoughness.baseColorTexture.index].source

const base = part(0)
const lid = part(1)
const matBase = material('Base', imageOf(0))
const matLid = material('Lid', imageOf(1))
const matScreen = out.materials.push({ name: 'Screen', pbrMetallicRoughness: { baseColorFactor: [0.01, 0.01, 0.012, 1], metallicFactor: 0, roughnessFactor: 0.4 } }) - 1

const find = (name) => src.nodes.find((n) => n.name === name).matrix
const hinge = find('Screen')
const half = (-LEAN * Math.PI) / 360
out.nodes.push(
  { name: 'Laptop', children: [1, 2] },
  { name: 'Base', mesh: mesh('Base', base, matBase), matrix: find('Frame') },
  { name: 'Hinge', children: [3, 4], translation: hinge.slice(12, 15), rotation: [Math.sin(half), 0, 0, Math.cos(half)] },
  { name: 'Lid', mesh: mesh('Lid', take(lid, (t) => !DISPLAY.includes(t)), matLid), matrix: [...hinge.slice(0, 12), 0, 0, 0, 1] },
  { name: 'Screen', mesh: mesh('Screen', take(lid, (t) => DISPLAY.includes(t)), matScreen), matrix: [...hinge.slice(0, 12), 0, 0, 0, 1] },
)
out.buffers.push({ byteLength: length })

let json = Buffer.from(JSON.stringify(out))
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)])
const u32 = (...n) => Buffer.from(Uint32Array.from(n).buffer)
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, Buffer.concat([u32(0x46546c67, 2, 28 + json.length + length), u32(json.length, 0x4e4f534a), json, u32(length, 0x004e4942), ...chunks]))
fs.rmSync(tmp, { recursive: true })
console.log(output, Math.round(fs.statSync(output).size / 1024) + ' kB')
