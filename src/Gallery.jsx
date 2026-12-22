import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Pause, Play, Shuffle } from '@phosphor-icons/react'
import { concepts } from './data'
import { sound } from './sound'

// The order on the page, by id. Anything not named here follows at the end.
const ORDER = [
  'velluto', 'odometer', 'yellow-pad',
  'forma', 'jar-test', 'the-door',
  'clear-glass', 'press', 'wallet',
  'front-porch', 'ground-truth', 'drawing-set',
]
const place = (c) => (ORDER.includes(c.id) ? ORDER.indexOf(c.id) : ORDER.length)
const cards = [...concepts].sort((a, b) => place(a) - place(b))

// Three cards to a block: one big card with two beside it, on the left, then on the right,
// then a plain row. One or two cards left over share the last row, so there is never a gap.
const BLOCKS = [
  ['big-left', 'beside', 'beside'],
  ['big-right', 'beside', 'beside'],
  ['row', 'row', 'row-end'],
]
const spot = (i) => {
  const left = cards.length % 3
  if (i >= cards.length - left) return left === 1 ? 'full' : 'half'
  return BLOCKS[Math.floor(i / 3) % BLOCKS.length][i % 3]
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// The recording that plays over a card's picture. It is only fetched the first time it plays.
function Clip({ src, run, onEnd }) {
  const video = useRef(null)
  const [wanted, setWanted] = useState(false)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (run) setWanted(true)
    else setOn(false)
  }, [run])
  useEffect(() => {
    const v = video.current
    if (!v || !run) return
    v.currentTime = 0
    v.play().catch(() => {}) // stopped again before it could start, or the browser said no
    return () => v.pause()
  }, [run, wanted])
  if (!wanted) return null
  return <video ref={video} src={src} data-on={on} muted playsInline preload="auto" tabIndex={-1} aria-hidden="true" onPlaying={() => setOn(true)} onEnded={onEnd} onError={onEnd} />
}

// Every website design, at /designs. One card at a time shows what its site does; pointing at a
// card makes it that one's turn. A click opens the same window as on the slides.
export default function Gallery({ onOpen, onBack, quiet }) {
  const title = useRef(null)
  const items = useRef({})
  const [still] = useState(calm)
  const [paused, setPaused] = useState(() => still || !!navigator.connection?.saveData)
  const [seen, setSeen] = useState([]) // cards well inside the screen, in page order
  const [turn, setTurn] = useState({ id: null, n: 0 }) // whose turn it is when nobody is pointing
  const [hover, setHover] = useState(null)
  const [roll, setRoll] = useState(null) // the card lit up while a surprise is being picked
  const rolling = useRef(false)
  const alive = useRef(true)

  useEffect(() => title.current.focus({ preventScroll: true }), [])
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])

  useEffect(() => {
    const inside = new Set()
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.intersectionRatio >= 0.7 ? inside.add(e.target.dataset.id) : inside.delete(e.target.dataset.id)))
        setSeen(cards.filter((c) => inside.has(c.id)).map((c) => c.id))
      },
      { threshold: [0, 0.7] },
    )
    Object.values(items.current).forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  // when the card whose turn it was scrolls away, the first one in view takes over
  useEffect(() => {
    if (!seen.length || seen.includes(turn.id)) return
    const t = setTimeout(() => setTurn((x) => ({ id: seen[0], n: x.n + 1 })), 500)
    return () => clearTimeout(t)
  }, [seen, turn.id])
  const pass = useRef(null)
  const next = () => {
    clearTimeout(pass.current)
    pass.current = setTimeout(() => setTurn((x) => ({ id: seen[(seen.indexOf(x.id) + 1) % seen.length] ?? null, n: x.n + 1 })), 700)
  }
  useEffect(() => () => clearTimeout(pass.current), [])

  const playing = quiet || roll || still ? null : (hover ?? (paused || !seen.includes(turn.id) ? null : turn.id))

  // clips run about 7 seconds; if one stalls on a slow computer or connection, move on anyway
  const move = useRef(next)
  move.current = next
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => move.current(), 13000)
    return () => clearTimeout(t)
  }, [playing, turn.n])

  const open = useCallback(
    (c) => {
      const r = items.current[c.id].getBoundingClientRect()
      onOpen(c, null, { x: r.left + r.width / 2, y: r.top + r.height / 2 })
    },
    [onOpen],
  )

  // picks a card: the light hops around the cards in view, slows down, and that one opens
  const last = useRef(null)
  const surprise = useCallback(async () => {
    if (rolling.current) return
    rolling.current = true
    try {
      const pool = cards.filter((c) => c.id !== last.current)
      const pick = pool[Math.floor(Math.random() * pool.length)]
      last.current = pick.id
      items.current[pick.id].scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })
      if (!still) {
        setRoll('none')
        await wait(650)
        const near = cards.filter((c) => {
          const r = items.current[c.id]?.getBoundingClientRect()
          return r && c !== pick && r.bottom > 80 && r.top < window.innerHeight - 80
        })
        for (let i = 0; near.length && i < 7 && alive.current; i++) {
          setRoll(near[(i * 2 + (near.length % 2 ? 0 : Math.floor(i / near.length))) % near.length].id)
          sound.expand()
          await wait(80 + i * 26)
        }
        if (!alive.current) return
        setRoll(pick.id)
        await wait(620)
      }
      if (alive.current) open(pick)
    } finally {
      rolling.current = false
      if (alive.current) setRoll(null)
    }
  }, [open, still])
  // Mika has a button for it too
  useEffect(() => {
    window.addEventListener('designs:surprise', surprise)
    return () => window.removeEventListener('designs:surprise', surprise)
  }, [surprise])

  return (
    <main className="gallery" data-rolling={!!roll}>
      <div className="gallery__in">
        <button className="btn btn--sm btn--glass gallery__back" onClick={onBack}>
          <ArrowLeft weight="bold" size={16} />
          Back to the portfolio
        </button>
        <div className="gallery__head">
          <div>
            <h1 ref={title} tabIndex={-1}>
              Website designs.
            </h1>
            <p className="lede">
              {cards.length} working sites, each built around one idea. Velluto and FORMA are concept sites. The rest are redesign studies I started myself, with invented names. Open one and try it.
            </p>
          </div>
          <div className="gallery__tools">
            <button type="button" className="btn" onClick={surprise}>
              <Shuffle weight="bold" size={17} />
              Surprise me
            </button>
            {!still && (
              <button type="button" className="btn btn--glass" onClick={() => setPaused((p) => !p)}>
                {paused ? <Play weight="fill" size={15} /> : <Pause weight="fill" size={15} />}
                {paused ? 'Play previews' : 'Pause previews'}
              </button>
            )}
          </div>
        </div>
        <ul className="gallery__grid">
          {cards.map((c, i) => (
            <li
              key={c.id}
              ref={(el) => void (items.current[c.id] = el)}
              data-id={c.id}
              data-spot={spot(i)}
              data-playing={playing === c.id}
              data-lit={roll === c.id}
            >
              <button
                type="button"
                className="card"
                aria-label={`Open ${c.name}, ${c.chip}. ${c.trick}`}
                onClick={() => open(c)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(c.id)}
                onPointerLeave={() => setHover(null)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHover(c.id)}
                onBlur={() => setHover(null)}
              >
                <span className="card__pic">
                  <img src={c.shot} alt="" loading={i < 5 ? 'eager' : 'lazy'} decoding="async" />
                  <Clip src={c.clip} run={playing === c.id ? turn.n + 1 : 0} onEnd={next} />
                </span>
                <span className="card__line">
                  <strong>{c.name}</strong>
                  <span>{c.chip}</span>
                </span>
                <span className="card__trick">{c.trick}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
