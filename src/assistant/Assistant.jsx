import { useEffect, useRef, useState } from 'react'
import { createEngine } from './engine'
import { createTour } from './tour'
import { STATIONS } from '../stations'
import { featured, profile } from '../data'
import './assistant.css'

const KEY = 'jm-assistant'
const remembered = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null // storage can be blocked; she simply asks again next time
  }
}
const remember = (v) => {
  try {
    localStorage.setItem(KEY, v)
  } catch {
    /* same as above */
  }
}

// Mika, Jagrit's assistant: asks once whether the visitor wants a tour, then presents the slides.
// Switch her off completely with `assistant: false` in data.js.
export default function Assistant(props) {
  const latest = useRef(props)
  latest.current = props
  const { station, wins, scrollerRef, quiet, gallery, carrier } = props
  const root = useRef(null)
  const canvas = useRef(null)
  const bubble = useRef(null)
  const text = useRef(null)
  const live = useRef(null)
  const button = useRef(null)
  const face = useRef(null)
  const tour = useRef(null)
  const touched = useRef(false)
  const [mode, setMode] = useState('off')
  const [controls, setControls] = useState([])

  useEffect(() => {
    let gone = false
    const engine = createEngine({ canvas: canvas.current, bubble: bubble.current, text: text.current, live: live.current })
    const now = () => latest.current
    const t = createTour({
      engine,
      ui: {
        setMode,
        setControls,
        setFront: (on) => (root.current.dataset.front = String(on)),
        setBox: ({ left, width, bottom, side }) => {
          Object.assign(bubble.current.style, { left: left + 'px', width: width + 'px', bottom: bottom + 'px' })
          bubble.current.dataset.side = side
        },
        setButton: (b) => Object.assign(button.current.style, { right: b.right + 'px', bottom: b.bottom + 'px' }),
        fade: (on) => canvas.current.animate({ opacity: on ? [0, 1] : [1, 0] }, { duration: 220 }),
      },
      api: {
        stations: STATIONS,
        concepts: featured,
        email: profile.email,
        scroll: props.scroll,
        remember,
        station: () => now().station,
        goTo: (i) => now().goTo(i),
        openProject: (id) => now().openProject(id),
        closeWindow: (id) => now().closeWindow(id),
        windows: () => now().wins.filter((w) => !w.closing),
        gallery: () => now().gallery,
        // the window's element, once React has put it on the page
        windowEl: async (id) => {
          for (let n = 0; n < 60; n++) {
            const el = document.querySelector(`.win[data-id="${CSS.escape(id)}"]`)
            if (el) return el
            await new Promise((r) => setTimeout(r, 16))
          }
          return null
        },
        concept: () => now().concept,
        setConcept: (c) => now().setConcept(c),
        demo: () => now().demo,
        setDemo: (d) => now().setDemo(d),
        demoTouched: () => touched.current,
      },
    })
    tour.current = t
    carrier.current = t.carries

    const touch = (e) => {
      if (!e.target.closest?.('.st--demo .st__inner')) return
      touched.current = true
      t.onDemoTouch()
    }
    document.addEventListener('pointerdown', touch)
    document.addEventListener('focusin', touch)
    window.addEventListener('resize', t.onResize)

    // The greeting: after the social icons have had their moment, and only for someone still on the first slide.
    let timer
    engine
      .load('intro')
      .then(() => {
        if (gone) return
        const [sx, sy, w] = engine.clips.idle.f[0]
        const g = face.current.getContext('2d')
        g.imageSmoothingQuality = 'high'
        g.drawImage(engine.clips.idle.img, sx + w / 2 - 66, sy + 2, 132, 132, 0, 0, face.current.width, face.current.height)
        const ask = !quiet && remembered() !== 'no'
        const wait = ask ? Math.max(0, 5200 - (performance.now() - props.readyAt)) : 0
        timer = setTimeout(() => {
          const n = now()
          if (ask && n.station === 0 && !n.wins.length && !n.gallery) t.invite()
          else t.tuck()
        }, wait)
      })
      .catch((err) => console.error(err)) // no pictures, no assistant: the site works without her

    return () => {
      gone = true
      carrier.current = null
      clearTimeout(timer)
      document.removeEventListener('pointerdown', touch)
      document.removeEventListener('focusin', touch)
      window.removeEventListener('resize', t.onResize)
      delete document.documentElement.dataset.pa
      engine.destroy()
    }
    // set up once; the callbacks read the newest props through `latest`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // a jump across several slides passes over the ones in between, so wait a moment before following
  useEffect(() => {
    const id = setTimeout(() => tour.current?.onStation(station), 160)
    return () => clearTimeout(id)
  }, [station])
  useEffect(() => tour.current?.onWindows(), [wins])
  const wasGallery = useRef(gallery)
  useEffect(() => {
    if (wasGallery.current === gallery) return
    wasGallery.current = gallery
    tour.current?.onGallery()
  }, [gallery])

  // she must never get in the way of scrolling
  const pass = (e) => {
    if (gallery) return document.querySelector('.gallery')?.scrollBy({ top: e.deltaY })
    scrollerRef.current?.dispatchEvent(new WheelEvent('wheel', { deltaY: e.deltaY, deltaX: e.deltaX, ctrlKey: e.ctrlKey, cancelable: true }))
  }

  return (
    <>
      <div className="pa" ref={root} data-mode={mode} data-front="false" onWheel={pass}>
        <canvas className="pa__girl" ref={canvas} aria-hidden="true" />
        <section className="pa__box" ref={bubble} data-on="false" aria-label="Mika, Jagrit's assistant">
          <p ref={text} aria-hidden="true" />
          {controls.length > 0 && (
            <div className="pa__row">
              {controls.map((c) =>
                c.href ? (
                  <a key={c.label} className="pa__btn" data-main={!!c.main} href={c.href}>
                    {c.label}
                  </a>
                ) : (
                  <button key={c.label} type="button" className="pa__btn" data-main={!!c.main} onClick={() => c.run()}>
                    {c.label}
                  </button>
                ),
              )}
            </div>
          )}
        </section>
        <p className="pa__live" ref={live} aria-live="polite" />
      </div>
      <button type="button" className="pa-face" ref={button} data-on={mode === 'tucked'} onWheel={pass} onClick={() => tour.current.begin()} aria-label="Mika: show me around">
        <canvas ref={face} width="104" height="104" aria-hidden="true" />
        <span>Show me around</span>
      </button>
    </>
  )
}
