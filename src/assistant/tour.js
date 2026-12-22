import { galleryLayout, layoutFor } from './layout'

// What she says on each slide. Edit the lines here.
// Keep each line short: the slide already carries the details.
const LINES = {
  invite: "Hi! I'm Mika, Jagrit's assistant. Want me to show you around?",
  yes: 'Yay! Follow me!',
  bye: 'Okay! Click me if you need me.',
  lost: "Sorry, I can't find my notes. Please look around without me!",
  home: ['This is ClientGate. It scores every inquiry an agency gets.', 'Only the good fits reach the inbox. Neat, right?'],
  fall: ['...I meant to do that.', 'That was a gravity test. It passed.'],
  fullstroke: ['Fullstroke takes one line and runs the whole job.', 'Jagrit still approves the steps that matter!'],
  guard: 'Stop! Any hidden instructions in there?',
  mwf: ['MWF checks every step an AI agent takes before it can spend money.', 'Built with Rajdeep at a PayPal hackathon.'],
  bookmydeals: ['You chat about your idea, and it quotes from the price sheet.', 'And nothing gets built until Jagrit says yes.'],
  // bringing a window in
  fetch: 'You have to see this. Wait here!',
  coming: 'Coming right up!',
  heavy: 'So... heavy...',
  here: ['Ta-da! Take a look.', 'Phew. Here it is!', 'There! Have a look around.'],
  about: { velluto: 'A coffee film! Scroll inside it, and it pours.', forma: 'Scroll inside it. The numbers come alive!' },
  back: 'Ready for the next one?',
  designs: 'Jagrit designs websites too. Watch!',
  forma: 'FORMA scans your whole body. Look, muscles!',
  studies: 'And redesigns, made for practice.',
  designsEnd: 'Pick one, or press View all for the rest!',
  gallery: "All of Jagrit's designs! Pick one and I'll drag it over.",
  galleryBack: 'Want another one?',
  demo: ['Watch this! I just type a name...'],
  demoDone: 'See? It rebuilt itself!',
  demoTurn: 'Your turn! Type any name you like.',
  contact: ['That was the tour!', 'If you liked something... would you say hello to Jagrit?'],
}
const DEMO = { niche: 'cafe', business: 'Moonlight Cafe' }
const ignore = () => {} // for side actions that stop together with their scene

export function createTour({ engine: e, ui, api }) {
  let mode = 'off' // off | invite | tour | tucked
  let at = 0 // slide she is on
  let spot = null
  let tourReady = null
  // the window she brought in, while it is open: { id, mine, el }. mine = her idea, not the visitor's
  let held = null
  let mine = false // the next window to open is her idea
  let pulls = 0
  let heaved = false
  const met = new Set() // windows already handled, by their slot number
  let demoBefore = null
  const seen = new Set()
  const girl = e.girl

  const setMode = (m) => {
    mode = m
    // the bottom social icons rise exactly where she stands, so they rest while she is out
    if (m === 'tour' || m === 'invite') document.documentElement.dataset.pa = 'on'
    else delete document.documentElement.dataset.pa
    ui.setMode(m)
  }
  const relayout = (i = at) => {
    spot = api.gallery() ? galleryLayout() : layoutFor(i)
    ui.setBox(spot.box)
    ui.setButton(spot.button)
    return spot
  }
  // wait for the camera to arrive
  const settled = async () => {
    for (let n = 0; n < 40 && Math.abs(api.scroll.offset - api.scroll.target) > 0.004; n++) await e.wait(50)
  }
  const lines = async (all) => {
    for (const l of all) await e.say(l)
  }

  // ---- buttons ----
  const next = { label: 'Next', main: true, run: () => api.goTo(at + 1) }
  const stop = { label: 'Stop', run: () => leave() }
  const openIt = (id) => ({ label: 'Open it', run: () => api.openProject(id) })
  const buttonsFor = (key) => {
    if (key === 'home') return [next, openIt('clientgate'), stop]
    if (key === 'contact')
      return [{ label: 'Email Jagrit', main: true, href: `mailto:${api.email}` }, { label: 'Again', run: again }, { label: 'Bye!', run: () => leave() }]
    if (key === 'demo') return [next, stop]
    if (key === 'concepts') return [next, { label: 'Open it', run: () => api.openProject(api.concept().id) }, stop]
    return [next, openIt(key), stop]
  }
  const galleryButtons = () => [stop]
  const homeButtons = () => (api.gallery() ? galleryButtons() : buttonsFor(api.stations[at].key))
  function again() {
    seen.clear()
    api.goTo(0)
  }

  // ---- the slides. Each one starts with her standing still at her spot ----
  const point = async (all) => {
    await e.act('idle>present', 'present')
    await lines(all)
  }
  // the end of a project slide: she fetches the real thing. On small screens a window hides
  // the whole slide, so there she waits to be asked.
  const showOff = async (id, first) => {
    if (!first || e.calm || spot.W < 1000 || api.windows().length) return
    await e.wait(500)
    mine = true
    api.openProject(id) // the rest happens in onWindows
  }
  const slides = {
    async home({ first }) {
      await point(LINES.home)
      await e.act('present>proud', 'proud')
      await showOff('clientgate', first)
    },
    async fullstroke({ first, fell }) {
      if (fell) {
        await e.act('idle>shy', 'shy')
        await e.say(LINES.fall[1])
        await e.act('shy>idle')
      }
      await e.act('idle>proud', 'proud')
      await lines(LINES.fullstroke)
      await showOff('fullstroke', first)
    },
    async mwf({ first }) {
      await e.act('idle>guard', 'guard')
      await e.say(LINES.guard)
      await e.act('guard>present', 'present')
      await lines(LINES.mwf)
      await showOff('mwf', first)
    },
    async bookmydeals({ first }) {
      await point(LINES.bookmydeals)
      await showOff('bookmydeals', first)
    },
    // Flips through the designs, flexes at FORMA, then drags the Velluto site in.
    async concepts({ first }) {
      const [velluto, forma, ...studies] = api.concepts
      let shown = api.concept()
      // shows a design, unless the visitor has picked one: then it is theirs
      const flip = (c) => {
        if (api.concept() !== shown) return false
        api.setConcept(c)
        shown = c
        return true
      }
      const tourIt = async () => {
        await e.act('idle>swipe', 'swipe')
        await e.say(LINES.designs, 500)
        if (!flip(forma)) return false
        await e.act('swipe>idle', 'idle>flex', 'flex')
        await e.say(LINES.forma, 900)
        await e.act('flex>shy', 'shy>idle', 'idle>swipe', 'swipe')
        const talk = e.say(LINES.studies)
        talk.catch(ignore)
        for (const c of [...studies, velluto]) {
          if (!flip(c)) return false
          await e.wait(1050)
        }
        await talk
        await e.act('swipe>idle')
        e.set('idle')
        return api.concept() === shown
      }
      if (first && !e.calm && (await tourIt()) && spot.W >= 1000) return showOff('velluto', first)
      if (girl.name !== 'idle') e.set('idle')
      await point([LINES.designsEnd])
    },
    async demo({ first }) {
      if (first && !e.calm && !api.demo().business && !api.demoTouched()) {
        await e.act('idle>type', 'type')
        await lines(LINES.demo)
        demoBefore = api.demo()
        for (let n = 1; n <= DEMO.business.length; n++) {
          api.setDemo({ ...demoBefore, niche: n > 9 ? DEMO.niche : demoBefore.niche, business: DEMO.business.slice(0, n) })
          await e.wait(95)
        }
        await e.act('type>hop', 'hop')
        await e.say(LINES.demoDone)
        restoreDemo()
        await e.act('hop>idle')
      }
      e.set('chat')
      await e.say(LINES.demoTurn)
      await e.act('idle')
    },
    async contact() {
      e.set('chat')
      await e.say(LINES.contact[0])
      await e.act('idle>shy', 'shy')
      await e.say(LINES.contact[1])
    },
  }

  // ---- windows ----
  // Every window that opens while she is out comes in this way: she runs off, then drags it in by its edge.
  function bring(win) {
    dropWindow()
    restoreDemo()
    met.add(win.slot)
    const hers = mine
    mine = false
    held = { id: win.id, mine: hers, el: null }
    const wide = spot.W >= 1000
    ui.setFront(true)
    e.runScene(async () => {
      e.setPlace(relayout())
      e.show(true)
      const el = await e.guard(api.windowEl(win.id))
      if (!el) throw new Error(`Assistant: the window ${win.id} did not open`)
      held.el = el
      el.style.pointerEvents = 'none'
      const controls = api.gallery()
        ? [{ label: 'Put it back', main: true, run: () => api.closeWindow(win.id) }, stop]
        : [next, stop]
      ui.setControls(controls)
      girl.flip = false
      if (hers) {
        e.set('chat')
        await e.say(LINES.fetch, 350)
        await e.act('toSide', 'start', 'run')
      } else {
        // they asked for it, so she hurries
        e.set('run')
        e.hush()
        const line = e.say(LINES.coming, 0)
        line.catch(ignore)
      }
      await e.glide(spot.W + 120, (spot.W + 120 - girl.x) / (hers ? 0.95 : 1.6), (t) => t)
      e.hush()
      e.show(false)

      const side = 276 // free column on the left for her and her speech box
      if (wide) {
        const w = Math.min(920, spot.W - side - 70)
        Object.assign(el.style, { width: w + 'px', left: Math.max(side, (spot.W - w) / 2) + 'px' })
        el.style.top = Math.max(76, (spot.H - el.offsetHeight) / 2) + 'px'
      }
      const home = el.offsetLeft
      const grip = () => {
        el.style.translate = `${Math.round(e.handX() - 8 * e.scale - home)}px 0`
      }
      girl.x = spot.W + 40
      e.set('pull')
      e.show(true)
      grip()
      reveal(el)
      const reach = e.handX() - girl.x - 8 * e.scale
      // she heaves, it slides, she heaves again. The first one on the tour is the hardest.
      const heavy = hers && !heaved
      if (hers) heaved = true
      const heaves = heavy ? 6 : 3
      const k = heaves * 2 * Math.PI
      const pulling = e.glide(home - reach, heaves * (hers ? 600 : 460), (t) => t - Math.sin(t * k) / k)
      const slide = girl.move
      girl.move = (dt) => {
        slide(dt)
        grip()
      }
      if (heavy && wide) {
        ui.setBox({ left: Math.max(20, home - 200), width: 170, bottom: spot.tall + 30, side: 'none' })
        await e.wait(1700)
        const moan = e.say(LINES.heavy, 700)
        moan.catch(ignore)
        await pulling
        land()
        await moan
      } else {
        await pulling
        land()
      }
      e.hush()
      if (!wide) {
        // no room beside the window: she leaves it to the visitor, and is back when it closes
        e.set('run', true)
        await e.glide(-spot.tall, 500, (t) => t)
        return e.show(false)
      }
      await e.act('letgo', 'toIdle', 'idle')
      await e.act('idle>hop', 'hop')
      await e.glide(Math.min(home - 20, side) / 2 + 6, 380)
      await e.act('hop>idle', 'idle')
      ui.setBox({ left: 20, width: Math.min(home, 300) - 36, bottom: spot.tall + 34, side: 'none' })
      await point([LINES.about[win.ref] || LINES.here[pulls++ % LINES.here.length]])
    }).catch((err) => {
      land() // whatever went wrong with her, the visitor still gets the window
      throw err
    })
  }
  function reveal(el) {
    el.style.visibility = 'visible'
    document.body.dataset.windows = 'true' // the stage recedes, as behind any window
  }
  // the window is where it belongs, and it is the visitor's from here on
  function land() {
    const el = held?.el ?? (held && document.querySelector(`.win[data-id="${CSS.escape(held.id)}"]`))
    if (!el) return
    Object.assign(el.style, { translate: '', pointerEvents: '' })
    reveal(el)
    if (held.id === 'terminal') el.querySelector('input')?.focus({ preventScroll: true })
  }
  function dropWindow(close = true) {
    if (!held) return
    const { id } = held
    if (api.windows().some((w) => w.id === id)) land()
    held = null
    ui.setFront(false)
    if (close) api.closeWindow(id)
  }
  function restoreDemo() {
    if (demoBefore) api.setDemo(demoBefore)
    demoBefore = null
  }

  // ---- getting from slide to slide ----
  function arrive(i, from) {
    const key = api.stations[i].key
    const first = !seen.has(key)
    seen.add(key)
    dropWindow()
    restoreDemo()
    at = i
    e.runScene(async () => {
      e.hush()
      ui.setControls([])
      const p = relayout(i)
      e.setPlace(p)
      e.show(true)
      const walks = i !== from && !e.calm
      const forward = i >= from
      const fell = walks && key === 'fullstroke' && first && forward
      if (!walks) girl.x = p.x
      else {
        e.set('run', !forward)
        await e.glide(fell ? p.x - p.tall * 0.85 : p.x, 1050)
      }
      if (fell) {
        // she keeps sliding, then friction wins
        let v = p.tall * 1.6
        girl.move = (dt) => {
          girl.x += v * dt
          v *= Math.exp(-dt * 4.5)
        }
        await e.once('trip')
        girl.move = null
        e.set('down')
        await e.wait(500)
        if (!p.phone) ui.setBox({ ...p.box, side: 'left', left: girl.x + p.tall * 0.75 })
        await e.say(LINES.fall[0], 700)
        e.hush()
        await e.act('getup')
        ui.setBox(p.box)
        e.glide(p.x, 400).catch(ignore)
      } else if (walks) await settled()
      girl.flip = p.face
      if (walks) await e.act('toIdle')
      e.set('idle')
      ui.setControls(buttonsFor(key))
      await slides[key]({ first, fell })
    })
  }

  // ---- the page with every design ----
  function enterGallery() {
    dropWindow()
    restoreDemo()
    e.runScene(async () => {
      e.hush()
      ui.setControls([])
      const p = relayout()
      e.setPlace(p)
      e.show(true)
      if (e.calm) girl.x = p.x
      else {
        girl.x = p.W + p.tall
        e.set('run', true)
        await e.glide(p.x, 500)
        girl.flip = false
        await e.act('toIdle')
      }
      e.set('idle', p.face)
      ui.setControls(galleryButtons())
      await point([LINES.gallery])
      await rest()
    })
  }
  // on a phone her speech box would sit on the cards, so it goes once it is read
  const rest = async () => {
    if (!api.gallery() || spot.W >= 768) return
    await e.wait(1500)
    e.hush()
  }
  const enter = () => (api.gallery() ? enterGallery() : arrive(at, at))

  // ---- greeting, leaving, coming back ----
  // On a computer she rises from the bottom edge; on a phone she fades, because her floor is the text card.
  function rise() {
    if (e.calm) return
    if (e.place.phone) return ui.fade(true)
    const from = e.place.tall + 30
    let t = 0
    girl.lift = from
    girl.move = (dt) => {
      t = Math.min(1, t + dt / 0.52)
      girl.lift = from * (1 - t) ** 3
      if (t === 1) girl.move = null
    }
  }
  async function sink() {
    if (e.calm) return
    if (e.place.phone) {
      ui.fade(false)
      return e.wait(200)
    }
    let t = 0
    girl.move = (dt) => {
      t += dt * 3
      girl.lift = (e.place.tall + 30) * t * t
    }
    await e.wait(340)
  }
  function stand() {
    const p = relayout()
    e.setPlace(p)
    girl.x = p.x
    return p
  }
  function invite() {
    setMode('invite')
    at = api.station()
    stand()
    e.start()
    e.runScene(async () => {
      e.show(true)
      e.set(e.calm ? 'idle' : 'wave', false)
      rise()
      await e.wait(500)
      ui.setControls([
        { label: 'Yes, show me', main: true, run: begin },
        { label: 'Not now', run: () => leave(true) },
      ])
      await e.say(LINES.invite)
      if (!e.calm) await e.act('wave>idle', 'idle')
    })
  }
  // resolves to false if her pictures could not be fetched, so a later click can try again
  const loadTour = () =>
    (tourReady ??= e.load('tour').then(
      () => true,
      (err) => {
        console.error(err)
        tourReady = null
        return false
      },
    ))
  // starts from wherever the visitor is
  function begin() {
    const hidden = mode === 'tucked'
    setMode('tour')
    at = api.station()
    const loaded = loadTour()
    ui.setControls([])
    e.start()
    e.runScene(async () => {
      stand()
      e.show(true)
      e.set(e.calm ? 'idle' : 'hop', false)
      if (hidden) rise()
      await e.say(LINES.yes, 300)
      if (!(await e.guard(loaded))) {
        await e.say(LINES.lost)
        return tuck()
      }
      e.hush()
      if (!e.calm) await e.act('hop>idle')
      e.set('idle')
      enter()
    })
  }
  function leave(forGood) {
    if (forGood) api.remember('no')
    if (held && !held.mine) {
      dropWindow(false) // they asked for this window, so it stays; she slips away behind it
      return tuck()
    }
    dropWindow()
    restoreDemo()
    ui.setControls([])
    e.runScene(async () => {
      stand()
      e.show(true)
      e.set(e.calm ? 'idle' : 'wave', false)
      await e.say(LINES.bye, 700)
      e.hush()
      await sink()
      tuck()
    })
  }
  function tuck() {
    e.cancel()
    e.hush()
    dropWindow()
    restoreDemo()
    e.show(false)
    e.stop()
    ui.setControls([])
    at = api.station()
    relayout()
    setMode('tucked')
  }

  return {
    invite,
    begin,
    tuck,
    // will she bring in a window that is about to open?
    carries: () => mode === 'tour' && !e.calm && api.windows().every((w) => w.id === held?.id),
    onGallery() {
      if (mode === 'tour') enter()
      else if (mode === 'invite') tuck()
      else if (mode === 'tucked') relayout()
    },
    onStation(i) {
      if (mode === 'tour') {
        if (i !== at) arrive(i, at)
      } else if (mode === 'invite') {
        if (i !== at) tuck() // they are exploring: get out of the way
      } else if (mode === 'tucked') {
        at = i
        relayout()
      }
    },
    onWindows() {
      const open = api.windows()
      const fresh = open.find((w) => w.carry && !met.has(w.slot))
      if (fresh) return bring(fresh)
      // the visitor closed the window she brought in: back to her normal spot
      if (!held || open.some((w) => w.id === held.id)) return
      dropWindow(false)
      e.runScene(async () => {
        const p = stand()
        e.show(true)
        e.set('idle', p.face)
        ui.setControls(homeButtons())
        const key = api.stations[at].key
        await point([api.gallery() ? LINES.galleryBack : key === 'concepts' ? LINES.designsEnd : key === 'contact' ? LINES.contact[1] : key === 'demo' ? LINES.demoTurn : LINES.back])
        await rest()
      })
    },
    // the visitor started using the demo: hands off, it is theirs
    onDemoTouch() {
      if (!demoBefore) return
      restoreDemo()
      e.runScene(async () => {
        e.set('chat')
        await e.say(LINES.demoTurn)
        await e.act('idle')
      })
    },
    onResize() {
      if (mode === 'off' || held) return
      const p = relayout()
      e.setPlace(p)
      if (!girl.move) girl.x = p.x
    },
  }
}
