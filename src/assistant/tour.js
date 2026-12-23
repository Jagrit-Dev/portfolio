import { galleryLayout, layoutFor } from './layout'
import { createEntrances } from './entrances'

// What she says on each slide. Edit the lines here.
// Her voice: a clumsy little genius. She calls herself Mika, gets carried away by science, and is shy about it after.
// Keep each line short, and keep the facts right: the joke is always about her, never about the work.
const LINES = {
  invite: "H-hi! I'm Mika, Jagrit's genius assistant! May Mika show you around?",
  yes: 'Yay! This way! ...Um, no. This way!',
  bye: ['Okay! Mika will wait right here. Not lonely at all...', 'Bye-bye! Click Mika if you miss her!'],
  lost: "Waah, Mika lost her notes! S-sorry! Click her again in a moment?",
  home: ['This is ClientGate! It scores every inquiry an agency gets.', 'Only the good fits reach the inbox. So clever! Mika got goosebumps!'],
  // the rare trip
  excited: 'Ooh, ooh! Mika loves this next o-',
  fall: ['...Mika meant to do that.', '...ow. The floor started it.', '...you saw nothing.'],
  fallen: 'That was a gravity experiment. Gravity won.',
  fullstroke: ['Fullstroke is a Claude Code plugin. One line in, and it runs the whole job!', 'It asks before it sends, spends or deletes. Mika just... does things.'],
  guard: 'Halt! Any hidden instructions in there? ...Was Mika scary?',
  mwf: ['MWF is a firewall for AI agents. It checks every step before money moves!', 'Jagrit built it with Rajdeep for a PayPal hackathon. Mika cheered!'],
  bookmydeals: ["BookMyDeals runs Jagrit's web studio. You chat, and it quotes from the price sheet!", 'Nothing gets built until Jagrit says yes. Mika asked. Twice.'],
  // bringing a window in. In a list like this one, she picks a line at random
  fetch: ['Mika will go get it! Carefully! ...Probably.', 'You have to see this! Stay there, okay?'],
  coming: ['Coming! Coming!', 'Mika is on it!'],
  heavy: 'So... heavy... Mika is a thinker...',
  here: ['Ta-da! And nothing broke this time!', 'Phew... here it is! Mika did it!', 'There! You may praise Mika. ...Or just look around!'],
  about: {
    velluto: 'Scroll inside it, and the coffee pours! Mika already spilled hers...',
    forma: 'Scroll down, move a slider, and the body changes! Mika is 80% snacks.',
    'front-porch': 'Move the slider! They grow up so fast... Mika is not crying!',
    odometer: 'Roll the numbers! It tells you what is due. Click, click, click!',
    'yellow-pad': 'Write your problem on it, and it tells you who to ask for. Mika has... a few.',
    'jar-test': 'Science! Put oil in it, then treat it! Mika is calm. Very calm!',
    'the-door': 'Type a company name, and it goes on the door! Mika wants a door too...',
    'ground-truth': 'All those contour lines? Drawn in code! Every one! So pretty...',
    'clear-glass': "So foggy... oh, that was Mika's glasses. Pick what you need, or wipe it clear!",
    wallet: "Tell it who the cover is for, and it fills up! Mika's is empty...",
    press: 'Add inks and watch the label print! Mika is banned. There was... an incident.',
    'drawing-set': "Every project, drawn to one scale! So tidy... unlike Mika's desk.",
  },
  back: ['Ready for the next one? Mika is! Mika is!', 'Next one? Mika tied her shoes this time!'],
  designs: 'Jagrit designs websites too! Watch, watch!',
  forma: 'A gym with body scans! You can scan Mika if you want! For science!',
  studies: 'And redesigns, made for practice!',
  designsEnd: 'Pick one, or press View all for the rest! Mika can carry them. Maybe.',
  gallery: "All of Jagrit's designs! Pick one, and Mika will bring it. In one piece!",
  picking: 'Eeny, meeny... um...',
  galleryBack: ['Another one? Mika is not tired! ...Phew.', 'Which one next? Ooh, pick a hard one!'],
  contact: ['That was the tour! Mika broke nothing!', 'If you liked something... would you say hello to Jagrit? P-please?'],
}
// How often she does things, from 0 (never) to 1 (every time). Change these to taste.
const ODDS = {
  trip: 0.06, // on the way to a new slide, at most once per visit: about one tour in four
  sit: 0.45, // on top of a window she brought in, instead of standing beside it
  hop: 0.3, // a little hop when she arrives on a slide
}
// How a window can arrive. She goes through a whole list before anything repeats; take a word out to drop that entrance.
// pull: the big struggle. tug, tow: easy drags. The other five are in entrances.js.
const WAYS = {
  project: ['pocket', 'cord', 'plane', 'fish', 'surf', 'pull', 'tug'],
  design: ['pocket', 'cord', 'plane', 'fish', 'surf', 'tug', 'tow'],
}
const DRAGS = ['pull', 'tug', 'tow']
// while developing, ?mika=surf in the address always plays that one
const ONLY = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('mika') : null
const roll = (p) => Math.random() < p
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const oneOf = (line) => (Array.isArray(line) ? pick(line) : line)
// how far her head and her feet are from the edge she sits on, in drawing pixels
const SITTING = { head: 176, feet: 62 }
const ignore = () => {} // for side actions that stop together with their scene

export function createTour({ engine: e, ui, api, svg }) {
  const PROJECTS = new Set(api.projects)
  let mode = 'off' // off | invite | tour | tucked
  let at = 0 // slide she is on
  let spot = null
  let tourReady = null
  // the window she brought in, while it is open: { id, mine, el }. mine = her idea, not the visitor's
  let held = null
  let mine = false // the next window to open is her idea
  let pulls = 0
  let heaved = false
  let tripped = false
  let perch = null // how high she is while she sits on a window, in screen pixels
  let lastFidget = ''
  let streak = 0 // sits in a row, or below zero: stands in a row
  const met = new Set() // windows already handled, by their slot number
  const seen = new Set()
  const girl = e.girl
  const entrances = createEntrances({ e, svg })
  let used = [] // entrances already shown, oldest first
  let entering = null // the window that is on its way in right now
  const nextWay = (kind) => {
    const list = WAYS[kind]
    if (list.includes(ONLY)) return ONLY
    let left = list.filter((w) => !used.includes(w))
    if (!left.length) {
      used = used.slice(-1)
      left = list.filter((w) => !used.includes(w))
    }
    const way = pick(left)
    used.push(way)
    return way
  }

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
    if (key === 'concepts') return [next, { label: 'Open it', run: () => api.openProject(api.concept().id) }, stop]
    return [next, openIt(key), stop]
  }
  const surprise = {
    label: 'Surprise me',
    main: true,
    run: () => {
      ui.setControls([stop])
      api.surprise() // the page picks a card and opens it; bring() takes over from there
      e.runScene(async () => {
        e.set('chat')
        await e.say(LINES.picking, 0)
      })
    },
  }
  const galleryButtons = () => [surprise, stop]
  const homeButtons = () => (api.gallery() ? galleryButtons() : buttonsFor(api.stations[at].key))
  function again() {
    seen.clear()
    api.goTo(0)
  }

  // ---- the slides. Each one starts with her standing still at her spot ----
  // from whatever she is doing into another pose, by the drawn in-betweens
  const pose = async (name) => {
    if (girl.name === name) return
    const has = (n) => (e.clips[n] ? [n] : [])
    const direct = has(`${girl.name}>${name}`)
    const via = direct.length ? direct : [...has(`${girl.name}>idle`), ...has(`idle>${name}`)]
    await e.act(...via, name)
  }
  const point = async (all, poses = ['present', 'present', 'chat']) => {
    await pose(pick(poses))
    await lines(all)
  }
  // Nothing left to say: every few seconds she does some little thing, never the same one twice in a row.
  const FIDGETS = { stand: ['hop', 'proud', 'wave', 'shy', 'type', 'chat'], sit: ['sithum', 'sitchat', 'sithum'] }
  async function linger() {
    if (e.calm) return
    const sitting = perch !== null
    for (;;) {
      await e.wait(2500 + Math.random() * 2500)
      await pose(sitting ? 'sit' : 'idle')
      await e.wait(2500 + Math.random() * 4500)
      const next = pick((sitting ? FIDGETS.sit : FIDGETS.stand).filter((f) => sitting || f !== lastFidget))
      lastFidget = next
      await pose(next)
    }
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
      await pose(pick(['proud', 'proud', 'hop']))
      await showOff('clientgate', first)
    },
    async fullstroke({ first }) {
      await point(LINES.fullstroke, ['proud', 'type'])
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
      await point(LINES.bookmydeals, ['present', 'chat', 'type'])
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
    async contact() {
      e.set('chat')
      await e.say(LINES.contact[0])
      await e.act('idle>shy', 'shy')
      await e.say(LINES.contact[1])
    },
  }

  // ---- windows ----
  // Every window that opens while she is out comes in with her, in one of the WAYS.
  function bring(win) {
    dropWindow()
    met.add(win.slot)
    const hers = mine
    mine = false
    held = { id: win.id, mine: hers, el: null }
    const wide = spot.W >= 1000
    ui.setFront(true)
    e.runScene(async () => {
      const spot = relayout()
      await comeDown(spot)
      e.show(true)
      const el = await e.guard(api.windowEl(win.id))
      if (!el) throw new Error(`Assistant: the window ${win.id} did not open`)
      held.el = el
      el.style.pointerEvents = 'none'
      el.dataset.moving = 'true'
      ui.setControls(
        api.gallery()
          ? [{ label: 'Put it back', main: true, run: () => api.closeWindow(win.id) }, stop]
          : [{ ...next, run: () => (entering ? skip() : next.run()) }, stop],
      )
      girl.flip = false

      const how = nextWay(PROJECTS.has(win.ref) ? 'project' : 'design')
      const sits = how === 'surf' || (Math.abs(streak) > 1 ? streak < 0 : roll(ODDS.sit)) // never the same more than twice in a row
      streak = sits ? Math.max(0, streak) + 1 : Math.min(0, streak) - 1

      // where the window will be
      if (wide) {
        const w = Math.min(920, spot.W - SIDE - 70)
        Object.assign(el.style, { width: w + 'px', left: Math.max(SIDE, (spot.W - w) / 2) + 'px' })
        // room above it for her head, if she is going to sit there
        const top = sits ? Math.max(128, SITTING.head * e.scale + 14) : 76
        el.style.height = Math.min(el.offsetHeight, spot.H - top - 20) + 'px'
        el.style.top = Math.max(top, (spot.H - el.offsetHeight) / 2) + 'px'
      }
      if (DRAGS.includes(how)) {
        // a short window comes in lower, so there is an edge where her hands are
        const low = e.gripY(how) + 44 * e.scale - el.offsetHeight
        if (el.offsetTop < low) el.style.top = Math.round(low) + 'px'
      }
      const home = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }
      // There already, but too faint to see: the browser draws it now, not in the middle of its big moment.
      el.style.opacity = '0.004'
      el.style.visibility = 'visible'
      entering = { win, el, home, wide }
      listen(true)

      if (DRAGS.includes(how) || how === 'surf') await runOff(hers)
      else await toColumn(home, wide)
      if (DRAGS.includes(how)) await drag(how, { el, home, wide, hers })
      else {
        const seat = seatOn(el, wide).x
        const low = how === 'surf' ? Math.max(0, e.place.tall * 1.04 + 8 - home.y) : 0
        await entrances[how]({ el, home, reveal, landed: arrived, seat, low })
        if (how === 'surf') return sitOn(el, win, low)
      }
      e.hush()
      if (sits) return sitOn(el, win)
      await beside(win, home, wide)
    }).catch((err) => {
      entrances.clear()
      arrived() // whatever went wrong with her, the visitor still gets the window
      throw err
    })
  }
  const SIDE = 276 // free column on the left for her and her speech box
  const columnX = (home) => Math.min(home.x - 20, SIDE) / 2 + 6
  const arrived = () => {
    entering = null
    listen(false)
    land()
  }
  // she runs off to fetch it
  async function runOff(hers) {
    if (hers) {
      e.set('chat')
      await e.say(oneOf(LINES.fetch), 350)
      await e.act('toSide', 'start', 'run')
    } else {
      // they asked for it, so she hurries
      e.set('run')
      e.hush()
      e.say(oneOf(LINES.coming), 0).catch(ignore)
    }
    await e.glide(spot.W + 120, (spot.W + 120 - girl.x) / (hers ? 0.95 : 1.6), (t) => t)
    e.hush()
    e.show(false)
  }
  // she stays in sight and only makes room for it
  async function toColumn(home, wide) {
    e.hush()
    const x = wide ? columnX(home) : spot.x
    if (Math.abs(girl.x - x) > 12) {
      e.set('run', x < girl.x)
      await e.glide(x, Math.min(650, 160 + Math.abs(girl.x - x) / 1.5))
    }
    girl.flip = false
    e.set('idle')
  }
  async function drag(how, { el, home, wide, hers }) {
    const grip = () => {
      el.style.translate = `${Math.round(e.handX() - 8 * e.scale - home.x)}px 0`
    }
    girl.x = spot.W + 40
    e.set(how, how === 'tow')
    e.show(true)
    grip()
    reveal(el)
    const reach = e.handX() - girl.x - 8 * e.scale
    let pulling
    const longest = how === 'pull' && hers && !heaved // the first one on the tour is the hardest
    if (how === 'pull') {
      // One heave is one round of the animation, and the window only gives way while she leans back.
      if (hers) heaved = true
      const heaves = longest ? 4 : hers ? 3 : 2
      const { f, fps } = e.clips.pull
      const heave = (u) => {
        const q = Math.min(1, Math.max(0, (u - 0.1) / 0.75))
        return q * q * (3 - 2 * q)
      }
      const yank = (t) => (t === 1 ? 1 : (Math.floor(t * heaves) + heave((t * heaves) % 1)) / heaves)
      pulling = e.glide(home.x - reach, (heaves * f.length * 1000) / fps, yank)
    } else {
      // light: it comes along at a walk, and slows down at the end
      pulling = e.glide(home.x - reach, wide ? 1500 : 900, (t) => 1 - (1 - t) ** 1.7)
    }
    const slide = girl.move
    girl.move = (dt) => {
      slide(dt)
      grip()
    }
    if (longest && wide) {
      ui.setBox({ left: Math.max(20, home.x - 200), width: 170, bottom: spot.tall + 30, side: 'none' })
      await e.wait(1500)
      e.say(LINES.heavy, 700).catch(ignore)
    }
    await pulling
    arrived()
    await letGo(how)
  }
  // the window is in: she stands next to it and says what it is
  async function beside(win, home, wide) {
    if (!wide) {
      // no room beside the window: she leaves it to the visitor, and is back when it closes
      e.set('run', true)
      await e.glide(-spot.tall, 500, (t) => t)
      return e.show(false)
    }
    if (Math.abs(girl.x - columnX(home)) > 12) {
      await e.act('idle>hop', 'hop')
      await e.glide(columnX(home), 380)
      await e.act('hop>idle', 'idle')
    }
    ui.setBox({ left: 20, width: Math.min(home.x, 300) - 36, bottom: spot.tall + 34, side: 'none' })
    await point([about(win)], ['present', 'present', 'proud', 'chat'])
    await linger()
  }
  // ---- too slow for somebody? A click, or Enter, and the window is simply there ----
  const onSkip = (ev) => {
    if (ev.type === 'keydown' ? !['Enter', ' '].includes(ev.key) : false) return
    if (ev.target.closest?.('button, a, input')) return // that button does its own job
    ev.preventDefault()
    ev.stopPropagation()
    if (ev.type !== 'pointerdown') return skip()
    // the click that belongs to this press must not open something behind the window
    const swallow = (c) => {
      c.preventDefault()
      c.stopPropagation()
    }
    window.addEventListener('click', swallow, { capture: true, once: true })
    setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 600)
    skip()
  }
  function listen(on) {
    const f = on ? window.addEventListener : window.removeEventListener
    for (const type of ['pointerdown', 'keydown']) f.call(window, type, onSkip, { capture: true })
  }
  function skip() {
    const { win, home, wide } = entering
    entrances.clear()
    arrived()
    e.runScene(async () => {
      e.hush()
      girl.x = wide ? columnX(home) : spot.x
      girl.y = spot.floor
      e.set('idle', false)
      e.show(true)
      await beside(win, home, wide)
    })
  }
  const about = (win) => LINES.about[win.ref] || LINES.here[pulls++ % LINES.here.length]
  async function letGo(how) {
    await e.act(how === 'pull' ? 'letgo' : `${how}>side`, 'toIdle')
    e.set('idle', false)
  }

  // ---- sitting on a window ----
  // She jumps onto its top edge, between the title and the buttons, and stays with it if the visitor moves it.
  // where on that edge, from the window's left side
  function seatOn(el, wide) {
    const bar = el.querySelector('.win__bar')
    const left = (n) => n.getBoundingClientRect().left - el.getBoundingClientRect().left
    const label = [...bar.children].at(-2)
    const from = left(label) + label.offsetWidth
    const to = left(bar.lastElementChild)
    const gap = 26 * e.scale
    // on a phone there is only a sliver of room: her feet may cover the small label, never a button
    const x = wide ? Math.min(to - gap, Math.max(from + gap, from + (to - from) * (0.25 + Math.random() * 0.5))) : to - gap * 1.8
    return { x, gap }
  }
  // low: she is standing on it already, and it still has to rise this far
  async function sitOn(el, win, low = 0) {
    const wide = spot.W >= 1000
    const box = { left: el.offsetLeft, top: el.offsetTop }
    const { x: free, gap } = seatOn(el, wide)
    const riding = girl.y !== spot.floor
    const seat = riding ? girl.x - box.left : free
    if (low) el.style.translate = `0 ${low}px`
    await e.once('crouch')
    e.set('leap')
    girl.y -= SITTING.feet * e.scale // the jump is drawn from the seat, not from her feet
    if (low) e.tween(300, (t) => (el.style.translate = t === 1 ? '' : `0 ${low * (1 - t) ** 2}px`)).catch(ignore)
    await e.leap(box.left + seat, box.top, riding ? 380 : wide ? 720 : 600, riding ? 26 : 46)
    perch = box.top
    const stay = () => {
      const r = el.getBoundingClientRect()
      girl.x = Math.min(r.left + seat, r.right - gap)
      perch = girl.y = r.top
      if (!wide) return
      // her speech box goes beside her, above the window, on the side with more room
      const reach = 110 * e.scale
      const width = Math.min(360, Math.max(girl.x, spot.W - girl.x) - reach - 24)
      const right = spot.W - girl.x > girl.x
      ui.setBox({ left: right ? girl.x + reach : girl.x - reach - width, width, bottom: window.innerHeight - r.top + 10, side: right ? 'left' : 'right' })
    }
    girl.move = stay
    await e.once('plop')
    e.set('sit')
    if (wide) {
      await pose('sitchat')
      await e.say(about(win))
      await pose('sit')
    }
    await linger()
  }
  // Back to the floor of slide spot p, at x. Does nothing but place her if she was not sitting.
  async function comeDown(p, x = girl.x) {
    const y = perch
    perch = null
    e.setPlace(p)
    if (y === null || e.calm) return
    e.show(true)
    girl.y = y
    e.set('drop', false)
    await e.leap(x, p.floor - SITTING.feet * e.scale, 560, 40)
    girl.y = p.floor
    e.set('idle')
    await e.once('crouch')
    e.set('idle')
  }
  function reveal(el) {
    el.style.visibility = 'visible'
    el.style.opacity = ''
  }
  // the window is where it belongs, and it is the visitor's from here on
  function land() {
    const el = held?.el ?? (held && document.querySelector(`.win[data-id="${CSS.escape(held.id)}"]`))
    if (!el) return
    Object.assign(el.style, { translate: '', scale: '', rotate: '', transformOrigin: '', pointerEvents: '' })
    delete el.dataset.moving
    reveal(el)
    document.body.dataset.windows = 'true' // only now does the stage recede: blurring it while a window moves is slow
    if (held.id === 'terminal') el.querySelector('input')?.focus({ preventScroll: true })
  }
  function dropWindow(close = true) {
    entering = null
    listen(false)
    entrances.clear()
    if (!held) return
    const { id } = held
    // one she has not brought into view yet just goes, without a flash
    const unseen = close && (held.el?.style.visibility !== 'visible' || held.el.style.opacity !== '')
    if (!unseen && api.windows().some((w) => w.id === id)) land()
    held = null
    ui.setFront(false)
    if (close) api.closeWindow(id)
  }
  // ---- getting from slide to slide ----
  function arrive(i, from) {
    const key = api.stations[i].key
    const first = !seen.has(key)
    seen.add(key)
    dropWindow()
    at = i
    e.runScene(async () => {
      e.hush()
      ui.setControls([])
      const p = relayout(i)
      await comeDown(p)
      e.show(true)
      const walks = i !== from && !e.calm
      const forward = i >= from
      // once in a while she is so excited about the next slide that she trips on the way
      const fell = walks && forward && first && !tripped && roll(ODDS.trip)
      if (!walks) girl.x = p.x
      else {
        e.set('run', !forward)
        if (fell) {
          tripped = true
          e.say(LINES.excited, 0).catch(ignore)
        }
        await e.glide(fell ? p.x - p.tall * 0.85 : p.x, 1050)
      }
      if (fell) {
        // she keeps sliding, then friction wins
        e.hush()
        let v = p.tall * 1.6
        girl.move = (dt) => {
          girl.x += v * dt
          v *= Math.exp(-dt * 4.5)
        }
        await e.once('trip')
        girl.move = null
        e.set('down')
        await e.wait(500)
        if (!p.phone) {
          const left = Math.min(girl.x + p.tall * 0.75, p.W - 264)
          ui.setBox({ ...p.box, side: 'left', left, width: Math.min(240, p.box.width) })
        }
        await e.say(pick(LINES.fall), 700)
        e.hush()
        await e.act('getup')
        ui.setBox(p.box)
        e.glide(p.x, 400).catch(ignore)
      } else if (walks) await settled()
      girl.flip = p.face
      if (walks) await e.act('toIdle')
      e.set('idle')
      ui.setControls(buttonsFor(key))
      if (fell) {
        await pose('shy')
        await e.say(LINES.fallen)
        await pose('idle')
      } else if (walks && roll(ODDS.hop)) {
        await pose('hop')
        await e.wait(500)
        await pose('idle')
      }
      await slides[key]({ first })
      await linger()
    })
  }

  // ---- the page with every design ----
  function enterGallery() {
    dropWindow()
    e.runScene(async () => {
      e.hush()
      ui.setControls([])
      const p = relayout()
      await comeDown(p)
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
      await linger()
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
    perch = null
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
  // Tries twice, for a connection that drops for a moment. Resolves to false if her pictures
  // still could not be fetched, so a later click can try again.
  const loadTour = () =>
    (tourReady ??= e
      .load('tour')
      .catch(async (err) => {
        console.warn(err)
        await new Promise((r) => setTimeout(r, 1500))
        return e.load('tour')
      })
      .then(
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
    ui.setControls([])
    e.runScene(async () => {
      const p = relayout()
      await comeDown(p, p.x)
      girl.x = p.x
      e.show(true)
      e.set(e.calm ? 'idle' : 'wave', false)
      await e.say(oneOf(LINES.bye), 700)
      e.hush()
      await sink()
      tuck()
    })
  }
  function tuck() {
    e.cancel()
    perch = null
    e.hush()
    dropWindow()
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
        e.hush()
        const p = relayout()
        await comeDown(p, p.x)
        girl.x = p.x
        e.show(true)
        e.set('idle', p.face)
        ui.setControls(homeButtons())
        const key = api.stations[at].key
        await point([oneOf(api.gallery() ? LINES.galleryBack : key === 'concepts' ? LINES.designsEnd : key === 'contact' ? LINES.contact[1] : LINES.back)])
        await rest()
        await linger()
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
