import { useState } from 'react'
import { ArrowRight, ArrowUpRight, CalendarBlank, Check, Copy, EnvelopeSimple, TerminalWindow } from '@phosphor-icons/react'
import { concepts, featured, profile, projects } from './data'
import { SOCIALS } from './socials'
import { stationIndex } from './stations'

// A headline word that rises out of a mask (see .w in the stylesheet).
function Word({ i, children }) {
  return (
    <span className="w" aria-hidden="true" style={{ '--i': i }}>
      <span>{children}</span>
    </span>
  )
}

// The copy sits on the opposite side to the device (see sideOf in Scene.jsx).
function Section({ i, kind, children }) {
  const side = i % 2 === 0 ? 'left' : 'right'
  return (
    <section className={`st st--${side}${kind ? ` st--${kind}` : ''}`} data-i={i}>
      <div className="st__inner">{children}</div>
    </section>
  )
}

// The email address as a mail link, with a one-tap copy and a small confirmation.
function EmailCopy({ email }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard can be blocked; the mail link still works */
    }
  }
  return (
    <div className="mail-row">
      <a className="mail" href={`mailto:${email}`}>
        {email}
      </a>
      <button className="mail-copy" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'} data-copied={copied}>
        {copied ? <Check weight="bold" size={14} /> : <Copy weight="bold" size={14} />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}

const originOf = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

// The main action. While booking is switched off in data.js, the stand-in shows instead.
function BookOr({ children }) {
  if (!profile.booking) return children
  return (
    <a className="btn" href={profile.booking} target="_blank" rel="noreferrer">
      <CalendarBlank weight="bold" size={20} />
      Book a call
    </a>
  )
}

export default function Overlays({ concept, setConcept, prospect, onOpenProject, onOpenTerminal, onViewAll, goTo }) {
  return (
    <div className="overlays">
      <Section i={0}>
        {prospect?.business && (
          <p className="tagline enter" style={{ '--d': 0.1 }}>
            Built for {prospect.business}
          </p>
        )}
        <h1 aria-label="Products worth touching.">
          <Word i={0}>Products</Word>{' '}
          <em>
            <Word i={1}>worth</Word> <Word i={2}>touching.</Word>
          </em>
        </h1>
        <p className="lede enter" style={{ '--d': 0.62 }}>
          I&apos;m Jagrit. I build SaaS products, tools and security for AI agents, and websites you want to play with.
        </p>
        <div className="row enter" style={{ '--d': 0.78 }}>
          <BookOr>
            <button className="btn" onClick={() => goTo('work')}>
              See my work
              <ArrowRight weight="bold" size={18} />
            </button>
          </BookOr>
          <button className="btn btn--glass" onClick={(e) => onOpenProject(projects[0], null, originOf(e))}>
            Open {projects[0].name}
            <ArrowUpRight weight="bold" size={18} />
          </button>
        </div>
      </Section>

      {projects.slice(1).map((p, k) => {
        const i = k + 1
        return (
          <Section key={p.id} i={i}>
            <p className="meta">{p.type}</p>
            <h2>{p.name}</h2>
            <p className="lede">{p.blurb}</p>
            <ul className="chips">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="row">
              <button
                className="btn"
                onClick={(e) => onOpenProject(p, null, originOf(e))}
              >
                Open project
                <ArrowUpRight weight="bold" size={18} />
              </button>
            </div>
            <p className="hint">Or pull the device off the stage.</p>
          </Section>
        )
      })}

      <Section i={stationIndex('concepts')} kind="design">
        <h2>Website design.</h2>
        <div className="chips chips--pick" role="group" aria-label="Website designs">
          {featured.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={c.id === concept.id} onClick={() => setConcept(c)}>
              {c.chip}
            </button>
          ))}
        </div>
        <div className="design" aria-live="polite">
          <p className="meta">{concept.type}</p>
          <h3>{concept.name}</h3>
          <p className="lede">{concept.blurb}</p>
        </div>
        <div className="row">
          <button className="btn" onClick={(e) => onOpenProject(concept, null, originOf(e))}>
            Open the site
            <ArrowUpRight weight="bold" size={18} />
          </button>
          <a
            className="more"
            href="/designs"
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey) return // new tab, as usual
              e.preventDefault()
              onViewAll()
            }}
          >
            View all {concepts.length} designs
            <ArrowRight weight="bold" size={16} />
          </a>
        </div>
        <p className="hint">{concept.note}</p>
      </Section>

      <Section i={stationIndex('contact')}>
        <h2>Say hello.</h2>
        <p className="lede">If something here made you curious, or you are building in the same space, write to me.</p>
        <div className="row">
          <BookOr>
            <a className="btn" href={`mailto:${profile.email}`}>
              <EnvelopeSimple weight="bold" size={20} />
              Email me
            </a>
          </BookOr>
          <button className="btn btn--glass" onClick={onOpenTerminal}>
            <TerminalWindow weight="bold" size={20} />
            Use the terminal
          </button>
        </div>
        <EmailCopy email={profile.email} />
        <p className="credit">
          Designed and built by {profile.name}
          {/* the models' licences ask for this line: keep it while they are in public/models */}
          <span>
            3D models adapted from a <a href="https://sketchfab.com/3d-models/laptop-7d870e900889481395b4a575b9fa8c3e" target="_blank" rel="noreferrer">laptop by Aullwen</a>,{' '}
            <a href="https://sketchfab.com/3d-models/apple-imac-27-inch-retina-5k-late-2015-3d8da1f1492e47adb4424f4208951a15" target="_blank" rel="noreferrer">display by dub</a>,{' '}
            <a href="https://sketchfab.com/3d-models/apple-iphone-13-pro-max-4328dea00e47497dbeac73c556121bc9" target="_blank" rel="noreferrer">phone by DatSketch</a> and{' '}
            <a href="https://sketchfab.com/3d-models/apple-ipad-pro-2020-6c744f3da64247cfb2a0cbfeaf361c87" target="_blank" rel="noreferrer">tablet by ArjB</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
          </span>
        </p>
        {/* touch screens have no hover, so the socials sit here instead of the taskbar */}
        <div className="socials">
          {SOCIALS.map(({ key, label, href, Icon, color }) => (
            <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={label} data-key={key} style={{ "--c": color }}>
              <Icon weight="fill" size={20} />
            </a>
          ))}
        </div>
      </Section>
    </div>
  )
}
