// The ways she can bring a window in, besides dragging it. Each one takes under three seconds
// and leaves the window exactly where the page put it.
//
// Every entrance gets: el (the window), home (its final place), reveal() to make it visible,
// landed() to call the moment it is in place: from then on it belongs to the visitor.
// Things that are not part of her drawings (line, cord, paper plane) live in one svg behind her.

const NS = 'http://www.w3.org/2000/svg'
const clamp = (v) => Math.max(0, Math.min(1, v))
const lerp = (a, b, t) => a + (b - a) * t
const outCubic = (t) => 1 - (1 - t) ** 3
const spring = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2 // a little too far, then back
const bounce = (t) => (t < 0.72 ? (t / 0.72) ** 2 : 1 - 0.035 * Math.sin(((t - 0.72) / 0.28) * Math.PI))

export function createEntrances({ e, svg }) {
  const girl = e.girl
  const px = () => e.scale // screen pixels per drawing pixel
  const draw = (tag, attrs) => {
    const n = document.createElementNS(NS, tag)
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v)
    svg.append(n)
    return n
  }
  const clear = () => svg.replaceChildren()

  // puts the window's middle at x, y, at size s
  const pose = (el, home, x, y, s, turn = 0) => {
    el.style.transformOrigin = '50% 50%'
    el.style.translate = `${x - home.x - home.w / 2}px ${y - home.y - home.h / 2}px`
    el.style.scale = Math.max(0.01, s)
    el.style.rotate = turn + 'deg'
  }
  const middle = (home) => ({ x: home.x + home.w / 2, y: home.y + home.h / 2 })

  return {
    clear,

    // a tiny window out of her coat pocket, tossed up until it is full size
    async pocket({ el, home, reveal, landed }) {
      await e.once('pocket')
      const from = e.hand()
      const to = middle(home)
      const small = (40 * px()) / home.w
      const top = Math.min(from.y, to.y) - 70
      pose(el, home, from.x, from.y, small)
      reveal(el)
      await e.tween(640, (t) => {
        const rise = lerp(from.y, top, Math.sin(clamp(t * 2) * (Math.PI / 2)))
        const y = t < 0.5 ? rise : lerp(top, to.y, ((t - 0.5) * 2) ** 2)
        pose(el, home, lerp(from.x, to.x, outCubic(t)), y, lerp(small, 1, spring(t ** 1.35)), 360 * outCubic(t))
      })
      landed()
      e.set('hop')
      await e.act('hop>idle')
      e.set('idle')
    },

    // a paper plane that loops round and unfolds into the window
    async plane({ el, home, reveal, landed }) {
      await e.act('toSide')
      const thrown = e.once('plane')
      await e.until(() => girl.name !== 'plane' || girl.i >= 10)
      const a = e.hand()
      const d = middle(home)
      const b = { x: e.place.W * 1.02, y: a.y - 40 }
      const c = { x: e.place.W * 0.98, y: -e.place.H * 0.22 }
      const s = Math.max(1.9, 3.4 * px())
      const trail = draw('path', { fill: 'none', stroke: '#fdfcff', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '1 11' })
      const shade = draw('path', { fill: 'none', stroke: '#17141f', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-dasharray': '1 11' })
      let way = `M${a.x} ${a.y}`
      const plane = draw('g', { 'stroke-linejoin': 'round', 'stroke-width': 1, stroke: '#17141f' })
      plane.innerHTML = '<path d="M-10-4.6 12 0-10 2.4-6.6-.8Z" fill="#fdfcff"/><path d="M-6.6-.6 12 0-5 5.4Z" fill="#cdcad9"/>'
      const at = (t, k) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k]
      let angle = 0
      await e.tween(860, (t) => {
        const q = Math.min(1, t * 1.02)
        const x = at(q, 'x')
        const y = at(q, 'y')
        way += `L${x} ${y}`
        trail.setAttribute('d', way)
        shade.setAttribute('d', way)
        if (q < 1) angle = (Math.atan2(at(q + 0.01, 'y') - y, at(q + 0.01, 'x') - x) * 180) / Math.PI
        // seen from the other side once it has turned round, so it never flies upside down
        const over = Math.abs(angle) > 90 ? -1 : 1
        const big = s * (1 + 0.5 * t)
        plane.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${big} ${big * over})`)
      })
      clear()
      reveal(el)
      await e.tween(400, (t) => {
        pose(el, home, d.x, d.y, 1, -14 * (1 - outCubic(t)))
        el.style.scale = `${Math.max(0.01, lerp(0.05, 1, spring(t)))} ${Math.max(0.01, lerp(0.02, 1, spring(clamp(t * 1.35 - 0.35))))}`
      })
      landed()
      await thrown
      await e.act('toIdle')
      e.set('idle')
    },

    // the bottom of the screen is the water: she drops a hook in, gets a bite and hauls the window up
    async fish({ el, home, reveal, landed }) {
      const { W, H } = e.place
      await e.act('toSide')
      const rings = draw('g', { fill: 'none', stroke: '#62aed6', 'stroke-width': 2.5 })
      const glow = draw('path', { fill: 'none', stroke: '#fdfcff', 'stroke-width': 4 }) // keeps the line readable on dark pictures
      const line = draw('path', { fill: 'none', stroke: '#3a364a', 'stroke-width': 2 })
      const hook = draw('path', { fill: 'none', stroke: '#e2a433', 'stroke-width': 4, 'stroke-linecap': 'round' })
      const string = (x, y, sag) => {
        const a = e.hand()
        const d = `M${a.x} ${a.y}Q${(a.x + x) / 2} ${(a.y + y) / 2 + sag} ${x} ${y}`
        line.setAttribute('d', d)
        glow.setAttribute('d', d)
        hook.setAttribute('d', `M${x} ${y}v9a7 7 0 1 0 14 0`)
      }
      // rings on the surface, and drops thrown up from it
      const splash = (x, wide, count, power) => {
        const ring = draw('ellipse', { cx: x, cy: H - 3 })
        rings.append(ring)
        const drops = Array.from({ length: count }, (_, i) => {
          const side = count > 1 ? (i / (count - 1)) * 2 - 1 : 0
          const n = draw('circle', { r: 4.5 + (i % 3) * 2.2, fill: i % 2 ? '#9cd8f2' : '#e6f8ff', stroke: '#33668c', 'stroke-width': 1.5 })
          return { n, x: x + side * wide, vx: side * power * 0.35 + (Math.random() - 0.5) * 60, vy: -power * (0.65 + Math.random() * 0.5) }
        })
        return e
          .tween(620, (t) => {
            ring.setAttribute('rx', wide * (0.4 + t))
            ring.setAttribute('ry', 5 + 9 * t)
            ring.style.opacity = 1 - t
            const s = t * 0.62
            for (const d of drops) {
              d.n.setAttribute('cx', d.x + d.vx * s)
              d.n.setAttribute('cy', H + d.vy * s + 900 * s * s)
              if (t === 1) d.n.remove()
            }
            if (t === 1) ring.remove()
          })
          .catch(() => {}) // stops with the scene
      }

      const casting = e.once('cast')
      await e.until(() => {
        const a = e.hand()
        string(a.x, a.y + 14 * px(), 0) // the hook dangles from the tip until she whips it out
        return girl.name !== 'cast' || girl.i >= 6
      })
      const a = e.hand()
      // where the line goes in: in front of her, and over the window that is down there
      const x = Math.min(W - 26, home.x + home.w - 40, Math.max(home.x + 40, a.x + 70 * px()))
      await e.tween(270, (t) => string(lerp(a.x, x, t), lerp(a.y, H + 14, t * t) - 90 * Math.sin(t * Math.PI), 0))
      splash(x, 26, 5, 260)
      await casting
      e.set('bite')
      await Promise.all([e.once('bite'), e.tween(230, (t) => string(x + 5 * Math.sin(t * 16), H + 14, 0))])

      e.set('reel')
      const deep = H - home.y + 24
      el.style.transformOrigin = `${x - home.x}px 0`
      const lift = (up, turn) => {
        el.style.translate = `0 ${deep - up}px`
        el.style.rotate = turn + 'deg'
        string(x - 6, home.y + deep - up - 4, up > deep * 0.6 ? 40 : 0) // slack once it flies
      }
      lift(0, 0)
      reveal(el)
      // it fights back: up, down again, up
      const peek = Math.min(150, home.h * 0.3)
      await e.tween(680, (t) => {
        const up = t < 0.4 ? 0.62 * outCubic(t / 0.4) : t < 0.6 ? lerp(0.62, 0.34, (t - 0.4) / 0.2) : lerp(0.34, 1, outCubic((t - 0.6) / 0.4))
        lift(24 + peek * up, 2.2 * Math.sin(t * 17) * (1 - t * 0.5))
      })
      // and out it comes, a little too high, and drops into place
      splash(home.x + home.w / 2, home.w * 0.46, 17, 680)
      await e.tween(560, (t) => {
        const up = t < 0.66 ? lerp(24 + peek, deep + 34, outCubic(t / 0.66)) : deep + 34 * (1 - ((t - 0.66) / 0.34) ** 2)
        lift(up, -2.4 * Math.sin(t * Math.PI) * (1 - t))
      })
      for (const n of [line, glow, hook]) n.remove()
      landed()
      await e.act('reel>side', 'toIdle')
      clear()
      e.set('idle')
    },

    // she hangs on a cord and her weight brings the window down, like a projector screen
    async cord({ el, home, reveal, landed }) {
      const floor = girl.y
      const up = Math.min(floor * 0.36, 215 * px() + 60) // how far she jumps
      await e.act('toSide')
      const grip = e.gripAt('hang')
      const x = girl.x + grip.x - 6 * px()
      const rope = draw('path', { fill: 'none', stroke: '#e2a433', 'stroke-width': Math.max(2.5, 3.4 * px()) })
      const ring = draw('circle', { fill: 'none', stroke: '#b1761f', 'stroke-width': Math.max(2.5, 3 * px()), r: 7 * px() })
      const hangTo = (y, sway = 0) => {
        rope.setAttribute('d', `M${x} -10Q${x} ${y / 2} ${x + sway} ${y}`)
        ring.setAttribute('cx', x + sway)
        ring.setAttribute('cy', y + 7 * px())
      }
      const end = (y) => y + grip.y + 22 * px() // the cord's end, for her height y
      const top = floor - up
      const down = e.tween(230, (t) => hangTo(lerp(-20, end(top), outCubic(t))))
      await Promise.all([down, e.once('spring')])
      await e.tween(210, (t) => (girl.y = floor - up * outCubic(t)))
      girl.y = top
      e.set('hang')
      const lift = home.y + home.h + 20
      el.style.translate = `0 ${-lift}px`
      reveal(el)
      // a moment of nothing, and then it gives
      await e.tween(260, (t) => {
        girl.y = top + 9 * px() * Math.sin(t * Math.PI)
        hangTo(end(girl.y), 5 * Math.sin(t * Math.PI * 2))
      })
      await e.tween(620, (t) => {
        girl.y = lerp(top, floor, clamp(t / 0.72) ** 2)
        el.style.translate = `0 ${-lift * (1 - bounce(t))}px`
        hangTo(end(girl.y))
        if (t > 0.72 && girl.name === 'hang') e.set('cordend')
      })
      girl.y = floor
      landed()
      const from = end(floor)
      await Promise.all([e.once('cordend'), e.tween(260, (t) => hangTo(lerp(from, -60, t * t), 14 * Math.sin(t * 9)))])
      clear()
      await e.act('toIdle')
      e.set('idle')
    },

    // she rides in on its top edge. `low` is how far below its place it travels, so her head stays on the screen
    async surf({ el, home, reveal, landed, seat, low }) {
      const start = e.place.W + 60 - home.x
      const ride = (off, dip, tilt) => {
        el.style.transformOrigin = '50% 50%'
        el.style.translate = `${off}px ${low + dip}px`
        el.style.rotate = tilt + 'deg'
        girl.x = home.x + seat + off
        // the edge tilts around the window's middle, so her feet follow it
        girl.y = home.y + low + dip + Math.tan((tilt * Math.PI) / 180) * (seat - home.w / 2)
      }
      e.set('surf', true)
      ride(start, 0, 0)
      e.show(true)
      reveal(el)
      await e.tween(1050, (t) => {
        const calm = 1 - t
        ride(start * (1 - t) ** 2.1, 11 * Math.sin(t * 15) * calm, 2.4 * Math.sin(t * 13 + 1) * calm)
        if (t > 0.74 && girl.name === 'surf') e.set('brake')
      })
      ride(0, 0, 0)
      landed()
      girl.flip = false
      e.set('idle')
    },
  }
}
