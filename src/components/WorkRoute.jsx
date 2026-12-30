import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { onImgError } from '../lib/data'
import { openTrack } from './Tracks'

// The learning route: one lime line across a dark map, a stop for each topic, and polaroids of the
// builds used to teach it. Stops open the matching track in "What I teach", polaroids open the project.
// [label, desktop x%, y%, track id, polaroid project id | null, polaroid [x%, y%, rotation]]
const STOPS = [
  ['Prompting', 12, 34, 'prompting', '1e75e24a-a587-46d2-84dc-1a1d47b9254d', [5, 6, -5]],
  ['RAG', 32, 18, 'rag', 'whatsapp-ai-chatbot', [35, 28, 4]],
  ['Automation', 50, 40, 'automation', 'gd-website-chatbot', [53, 4, -3]],
  ['AI agents', 68, 30, 'agents', 'e40d481d-b449-408d-abb0-d905c5585b7b', [72, 2, 5]],
  ['Shipping', 88, 52, 'shipping', 'resolveai', [80, 62, -4]],
]
const LEFT_LABEL = new Set()

function pathThrough(P, W) {
  const all = [[-30, P[0][1] - 40], ...P, [W + 30, P[P.length - 1][1] - 10]]
  let d = `M${all[0][0]} ${all[0][1]}`
  for (let i = 0; i < all.length - 1; i++) {
    const p0 = all[Math.max(0, i - 1)], p1 = all[i], p2 = all[i + 1], p3 = all[Math.min(all.length - 1, i + 2)]
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}

export default function WorkRoute({ projects = [] }) {
  const secRef = useRef(null)
  const stRef = useRef(null)
  const pathRef = useRef(null)
  const [g, setG] = useState({ W: 0, H: 0, d: '', small: false, k: 1 })
  const [on, setOn] = useState(false)
  const byId = Object.fromEntries(projects.map((p) => [String(p.id), p]))

  useLayoutEffect(() => {
    const build = () => {
      const sec = secRef.current, st = stRef.current
      if (!sec || !st) return
      // small screens: lay the whole map out at 1440x900 and scale it down, so nothing collides
      const small = sec.clientWidth <= 760
      const k = small ? sec.clientWidth / 1440 : 1
      const W = small ? 1440 : st.clientWidth, H = small ? 900 : st.clientHeight
      if (!W) return
      const P = STOPS.map((s) => [(s[1] / 100) * W, (s[2] / 100) * H])
      setG({ W, H, d: pathThrough(P, W), small, k })
    }
    build()
    const ro = new ResizeObserver(build)
    if (secRef.current) ro.observe(secRef.current)
    return () => ro.disconnect()
  }, [])

  // draw the route in when the section scrolls into view
  useLayoutEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.3 })
    if (secRef.current) io.observe(secRef.current)
    return () => io.disconnect()
  }, [])
  const len = pathRef.current?.getTotalLength?.() || 4000

  return (
    <section
      ref={secRef}
      id="route"
      aria-label="The learning route"
      className={`wr relative overflow-hidden ${on ? 'is-on' : ''} ${g.small ? 'is-small' : 'h-[100svh] max-h-[980px] min-h-[640px]'}`}
      style={g.small ? { height: 900 * g.k } : undefined}
    >
      <div ref={stRef} className="wr-st relative h-full overflow-hidden" style={g.small ? { width: 1440, height: 900, transform: `scale(${g.k})`, transformOrigin: '0 0' } : undefined}>
        <svg className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible" viewBox={`0 0 ${g.W || 1} ${g.H || 1}`} aria-hidden>
          <path ref={pathRef} d={g.d} className="wr-p" style={{ strokeDasharray: len, strokeDashoffset: on ? 0 : len }} />
        </svg>

        {g.W > 0 && STOPS.map((s, i) => {
          const proj = s[4] ? byId[s[4]] : null
          const left = (s[1] / 100) * g.W, top = (s[2] / 100) * g.H
          const leftLabel = left > g.W * 0.7 || LEFT_LABEL.has(s[0])
          return (
            <div key={s[0]}>
              <a href="#teach" onClick={(e) => { e.preventDefault(); openTrack(s[3]) }} className={`wr-stop ${leftLabel ? 'l' : ''}`} style={{ left, top, transitionDelay: `${0.25 + i * 0.12}s` }}>
                <b>{s[0]}</b>
              </a>
              {proj && (
                <Link to={`/project/${proj.id}`} className="wr-pol" style={{ left: `${s[5][0]}%`, top: `${s[5][1]}%`, '--r': `${s[5][2]}deg`, transitionDelay: `${0.4 + i * 0.12}s` }}>
                  <img src={proj.image_url} onError={onImgError(proj)} alt={proj.title} loading="lazy" style={{ objectPosition: proj.image_position || 'top' }} />
                  <span>{proj.title.split(':')[0]}</span>
                </Link>
              )}
            </div>
          )
        })}

        <div className="wr-h wrap">
          <h2>One route, <em>taught</em> build by build.</h2>
          <p className="wr-s">From a first prompt to a live app. Each stop is a topic, and each photo is the project I use to teach it.</p>
        </div>
      </div>
    </section>
  )
}
