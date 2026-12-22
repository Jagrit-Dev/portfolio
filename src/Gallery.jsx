import { useEffect, useRef } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import { concepts } from './data'

// On a wide screen the two live sites share the first row, then three to a row.
// The last two or four cards go two to a row when needed, so the page never ends on a gap.
const LEAD = 2
const wide = (i) => {
  const rest = concepts.length - LEAD
  const last = [0, 4, 2][rest % 3]
  return i < LEAD || i >= concepts.length - last
}

// Every website design as a card, at /designs. A click opens the same window as on the slides.
export default function Gallery({ onOpen, onBack }) {
  const title = useRef(null)
  useEffect(() => title.current.focus({ preventScroll: true }), [])

  return (
    <main className="gallery">
      <div className="gallery__in">
        <button className="btn btn--sm btn--glass gallery__back" onClick={onBack}>
          <ArrowLeft weight="bold" size={16} />
          Back to the portfolio
        </button>
        <h1 ref={title} tabIndex={-1}>
          Website designs.
        </h1>
        <p className="lede">
          {concepts.length} working sites, each built around one idea. The first two are concept sites. The rest are redesign studies I started myself, with invented names. Open one and try it.
        </p>
        <ul className="gallery__grid">
          {concepts.map((c, i) => (
            <li key={c.id} data-wide={wide(i)}>
              <button
                type="button"
                className="card"
                aria-label={`Open ${c.name}, ${c.chip}`}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  onOpen(c, null, { x: r.left + r.width / 2, y: r.top + r.height / 2 })
                }}
              >
                <span className="card__pic">
                  <img src={c.shot} alt="" loading={i < 5 ? 'eager' : 'lazy'} decoding="async" />
                </span>
                <span className="card__line">
                  <strong>{c.name}</strong>
                  <span>{c.chip}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
