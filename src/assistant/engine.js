// Draws the assistant, moves her around and shows her speech box. It knows nothing about
// the portfolio itself: tour.js tells it what to do on each slide.
//
// Her drawings change 10-16 times a second; her position changes every screen frame.

const TALL = 262 // her height in the sheets, in drawing pixels
const PAD = { l: 190, r: 270, t: 300, b: 104 } // room around her feet inside the canvas

// Thrown inside a scene when a newer scene has taken over. runScene swallows it.
export class Stop extends Error {}

export function createEngine({ canvas, bubble, text, live }) {
  const g = canvas.getContext('2d')
  const scratch = document.createElement('canvas')
  const sg = scratch.getContext('2d')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const clips = {}
  const girl = { x: 0, y: 0, lift: 0, name: '', clip: null, i: 0, t: 0, flip: false, seen: false, done: null, move: null, cycle: null }
  let place = null // from layout.js
  let scale = 1 // css pixels per drawing pixel
  let take = 0
  let raf = 0
  let last = 0
  let typing = 0
  let tweens = [] // everything besides her that is moving right now

  // ---- loading ----
  async function load(name) {
    const img = new Image()
    img.src = `/assistant/${name}.webp`
    const [res] = await Promise.all([fetch(`/assistant/${name}.json`), img.decode()])
    if (!res.ok) throw new Error(`Assistant: /assistant/${name}.json answered ${res.status}`)
    const json = await res.json()
    for (const [k, c] of Object.entries(json)) clips[k] = { ...c, img }
  }

  // ---- drawing ----
  function paint() {
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.clearRect(0, 0, canvas.width, canvas.height)
    if (!girl.clip || !girl.seen) return
    const [sx, sy, w, h, ox, oy] = girl.clip.f[girl.i]
    const d = scale * devicePixelRatio
    g.setTransform(girl.flip ? -d : d, 0, 0, d, (girl.flip ? PAD.r : PAD.l) * d, PAD.t * d)
    if (d > 1.02) {
      // between whole sizes: double the pixels first, then ease down, so edges stay clean
      const n = Math.ceil(d)
      scratch.width = w * n
      scratch.height = h * n
      sg.imageSmoothingEnabled = false
      sg.drawImage(girl.clip.img, sx, sy, w, h, 0, 0, w * n, h * n)
      g.imageSmoothingEnabled = true
      g.drawImage(scratch, ox, oy, w, h)
    } else {
      g.imageSmoothingEnabled = d < 0.99
      g.imageSmoothingQuality = 'high'
      g.drawImage(girl.clip.img, sx, sy, w, h, ox, oy, w, h)
    }
  }
  const snap = (v) => Math.round(v * devicePixelRatio) / devicePixelRatio
  function position() {
    const left = girl.x - (girl.flip ? PAD.r : PAD.l) * scale
    canvas.style.transform = `translate3d(${snap(left)}px, ${snap(girl.y + girl.lift - PAD.t * scale)}px, 0)`
  }
  function size(tall) {
    let d = (tall / TALL) * devicePixelRatio
    if (Math.abs(d - Math.round(d)) < 0.13 && d > 0.8) d = Math.round(d) // whole pixels are the crispest
    scale = d / devicePixelRatio
    canvas.width = Math.ceil((PAD.l + PAD.r) * d)
    canvas.height = Math.ceil((PAD.t + PAD.b) * d)
    canvas.style.width = canvas.width / devicePixelRatio + 'px'
    canvas.style.height = canvas.height / devicePixelRatio + 'px'
  }

  function tick(now) {
    raf = requestAnimationFrame(tick)
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)) // the first frame can be stamped before start()
    last = now
    const c = girl.clip
    if (!c) return
    if (!calm) girl.t += dt
    const n = Math.floor(girl.t * c.fps)
    const i = c.loop ? n % c.f.length : Math.min(n, c.f.length - 1)
    if (i !== girl.i) {
      girl.i = i
      paint()
    }
    girl.move?.(dt)
    for (const f of [...tweens]) f(dt)
    if (girl.cycle && girl.t >= girl.cycle.end) {
      const { done } = girl.cycle
      girl.cycle = null
      done()
    }
    if (!c.loop && n >= c.f.length && girl.done) {
      const d = girl.done
      girl.done = null
      d()
    }
    position()
  }

  // ---- one scene at a time ----
  const guard = (p) => {
    const me = take
    return p.then((v) => {
      if (me !== take) throw new Stop()
      return v
    })
  }
  const wait = (ms) => guard(new Promise((r) => setTimeout(r, ms)))
  function cancel() {
    take += 1
    typing += 1
    tweens = []
    girl.move = null
    girl.done = null
    girl.cycle = null
    girl.lift = 0
  }
  async function runScene(fn) {
    cancel()
    try {
      await fn()
    } catch (e) {
      if (!(e instanceof Stop)) throw e
    }
  }

  // ---- moves ----
  function set(name, flip = girl.flip) {
    const c = clips[name]
    if (!c) throw new Error(`Assistant: no move called "${name}". Is its sheet loaded?`)
    Object.assign(girl, { clip: c, name, flip, i: 0, t: 0, done: null })
    paint()
    position()
  }
  const once = (name) =>
    calm
      ? guard(Promise.resolve(set(name)))
      : guard(
          new Promise((r) => {
            set(name)
            girl.done = r
          }),
        )
  // finish the current cycle first, so the next move starts from the pose it was drawn for
  const settle = () =>
    guard(
      new Promise((r) => {
        const c = girl.clip
        if (calm || !c?.loop) return r()
        girl.cycle = { end: (Math.ceil((girl.t * c.fps) / c.f.length) * c.f.length) / c.fps, done: r }
      }),
    )
  async function act(...names) {
    await settle()
    for (const n of names) {
      if (clips[n]?.loop) set(n)
      else await once(n)
    }
  }
  const smooth = (t) => t * t * (3 - 2 * t)
  const glide = (to, ms, ease = smooth) =>
    guard(
      new Promise((r) => {
        if (calm) {
          girl.x = to
          return r()
        }
        const from = girl.x
        let t = 0
        girl.move = (dt) => {
          t = Math.min(1, t + (dt * 1000) / ms)
          girl.x = from + (to - from) * ease(t)
          if (t === 1) {
            girl.move = null
            r()
          }
        }
      }),
    )
  const show = (on) => {
    girl.seen = on
    paint()
  }
  // where the hand is, in screen pixels (side moves only)
  const handX = () => girl.x + (girl.clip?.f[girl.i][6] ?? 0) * scale * (girl.flip ? -1 : 1)
  // how high she holds a window in this move, in screen pixels
  const gripY = (name) => girl.y + clips[name].f[0][7] * scale
  // the same for this very drawing, or for the first one of a move: where the thing she holds is
  const hand = () => ({ x: handX(), y: girl.y + (girl.clip?.f[girl.i][7] ?? 0) * scale })
  const gripAt = (name) => ({ x: clips[name].f[0][6] * scale, y: clips[name].f[0][7] * scale })
  // calls fn(0..1) on every screen frame for ms
  const tween = (ms, fn) =>
    guard(
      new Promise((r) => {
        let t = 0
        fn(0)
        const step = (dt) => {
          t = Math.min(1, t + (dt * 1000) / ms)
          fn(t)
          if (t < 1) return
          tweens = tweens.filter((s) => s !== step)
          r()
        }
        tweens.push(step)
      }),
    )
  // checks on every screen frame, and goes on once it is true
  const until = (check) =>
    guard(
      new Promise((r) => {
        const step = () => {
          if (!check()) return
          tweens = tweens.filter((s) => s !== step)
          r()
        }
        tweens.push(step)
      }),
    )
  // a jump from where she is to x, y, passing `over` pixels above the higher end
  const leap = (x, y, ms, over) =>
    guard(
      new Promise((r) => {
        const from = { x: girl.x, y: girl.y }
        const top = Math.min(from.y, y) - over
        const up = Math.sqrt(from.y - top)
        const peak = up / (up + Math.sqrt(y - top)) // the moment she is highest, so gravity feels the same both ways
        let t = 0
        girl.move = (dt) => {
          t = Math.min(1, t + (dt * 1000) / ms)
          girl.x = from.x + (x - from.x) * t
          girl.y = t < peak ? top + (from.y - top) * (1 - t / peak) ** 2 : top + (y - top) * ((t - peak) / (1 - peak)) ** 2
          if (t === 1) {
            girl.move = null
            r()
          }
        }
      }),
    )

  // ---- speech ----
  async function say(line, hold) {
    const id = ++typing
    live.textContent = line
    bubble.dataset.on = 'true'
    text.textContent = ''
    const rest = document.createElement('i')
    const typed = document.createTextNode('')
    text.append(typed, rest)
    rest.textContent = line
    if (!calm) {
      for (let n = 1; n <= line.length; n++) {
        if (id !== typing) throw new Stop()
        typed.data = line.slice(0, n)
        rest.textContent = line.slice(n)
        await wait(/[.!?]/.test(line[n - 1]) ? 130 : 22)
      }
    }
    text.textContent = line
    await wait(hold ?? 900 + line.length * 32)
  }
  const hush = () => {
    typing += 1
    bubble.dataset.on = 'false'
  }

  return {
    girl, clips, calm, guard, load, set, once, act, settle, glide, leap, show, say, hush, wait, cancel, runScene, handX, gripY, hand, gripAt, tween, until,
    get scale() {
      return scale
    },
    // new spot and size, from the page layout
    setPlace(p) {
      place = p
      size(p.tall)
      girl.y = p.floor
      paint()
      position()
    },
    get place() {
      return place
    },
    start() {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    },
    stop() {
      cancelAnimationFrame(raf)
      raf = 0
    },
    destroy() {
      cancel()
      cancelAnimationFrame(raf)
      raf = 0
    },
  }
}
