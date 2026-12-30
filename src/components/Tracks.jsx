import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { tracks } from '../data/teaching'
import { getProjectById, onImgError } from '../lib/data'
import { FadeUp, MaskHeading } from './Motion'

// Other sections can open a track: openTrack('rag')
export const openTrack = (id) => window.dispatchEvent(new CustomEvent('open-track', { detail: id }))

function Build({ t, big = false, className = '' }) {
  return (
    <div className={`rounded-2xl bg-accent text-black ${big ? 'p-6 sm:p-8' : 'p-5'} ${className}`}>
      <h4 className="font-display text-lg font-800">You’ll build</h4>
      <p className={big ? 'mt-2 font-display text-2xl font-700 leading-tight' : 'mt-1 text-base font-500 leading-relaxed'}>{t.build}</p>
    </div>
  )
}

function Panel({ t }) {
  const p = getProjectById(t.project)
  return (
    <div className="grid gap-8 pb-10 pt-1 md:grid-cols-[1.15fr_1fr] md:gap-12">
      <div>
        <h4 className="font-display text-lg font-700 text-ink">You’ll learn</h4>
        <ul className="mt-4 space-y-3">
          {t.learn.map((l) => (
            <li key={l} className="flex gap-3 text-base leading-relaxed text-ink/80">
              <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-accent" />{l}
            </li>
          ))}
        </ul>
        {p && <Build t={t} className="mt-7" />}
      </div>
      {!p ? <Build t={t} big className="self-start" /> : (
        <Link to={`/project/${p.id}`} className="group block self-start overflow-hidden rounded-2xl border border-line bg-graphite transition-colors hover:border-accent/60">
          <img src={p.image_url} onError={onImgError(p)} alt="" loading="lazy" style={{ objectPosition: p.image_position || 'top' }} className="aspect-[16/10] w-full object-cover" />
          <div className="flex items-start justify-between gap-4 p-5">
            <div>
              <p className="text-sm text-ink/65">The real build we take apart</p>
              <p className="mt-1 font-display text-lg font-700 leading-tight text-ink transition-colors group-hover:text-accent">{p.title}</p>
            </div>
            <ArrowUpRight size={22} className="shrink-0 text-accent" />
          </div>
        </Link>
      )}
    </div>
  )
}

// "What I teach": one row per track, one open at a time.
export default function Tracks() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(tracks[0].id)
  useEffect(() => {
    let timer = 0
    const on = (e) => {
      setOpen(e.detail)
      // wait for the panels to finish resizing: a height change above the page cancels a smooth scroll
      clearTimeout(timer)
      timer = setTimeout(() => {
        document.getElementById(`track-${e.detail}`)?.scrollIntoView({ block: 'start' })
        document.getElementById(`track-${e.detail}`)?.focus({ preventScroll: true })
      }, 480)
    }
    window.addEventListener('open-track', on)
    return () => { clearTimeout(timer); window.removeEventListener('open-track', on) }
  }, [])

  return (
    <section id="teach" className="wrap py-16 sm:py-24">
      <MaskHeading text="What I teach" accent={[2]} />
      <FadeUp>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">Eight topics, from everyday AI tools to an app that’s live. Start wherever you are.</p>
      </FadeUp>
      <div className="mt-10 border-t border-line">
        {tracks.map((t) => {
          const on = open === t.id
          return (
            <div key={t.id} className="border-b border-line">
              <h3>
                <button type="button" id={`track-${t.id}`} aria-expanded={on} aria-controls={`panel-${t.id}`} onClick={() => setOpen(on ? null : t.id)}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 text-left lg:grid-cols-[1.15fr_1fr_auto] lg:gap-x-12 sm:py-7">
                  <span className={`font-display text-[clamp(1.6rem,3.6vw,3rem)] font-800 uppercase leading-[0.95] tracking-[-0.03em] transition-colors ${on ? 'text-accent' : 'text-ink group-hover:text-accent'}`}>{t.title}</span>
                  <span className="order-3 col-span-2 max-w-xl text-base font-400 leading-relaxed text-ink/70 lg:order-none lg:col-span-1">{t.line}</span>
                  <span aria-hidden className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 ${on ? 'rotate-45 border-accent bg-accent text-black' : 'border-ink/25 text-ink group-hover:border-accent group-hover:text-accent'}`}><Plus size={20} /></span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div key="p" id={`panel-${t.id}`} role="region" aria-labelledby={`track-${t.id}`} className="overflow-hidden"
                    initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.7, 0.1, 1] }}>
                    <Panel t={t} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
