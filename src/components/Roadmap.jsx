import { useState } from 'react'
import { Check } from 'lucide-react'
import { careers, myPath } from '../data/teaching'
import { FadeUp, MaskHeading } from './Motion'

// Career roadmap: choose a goal, get five stages with proof for each.
export default function Roadmap() {
  const [id, setId] = useState(careers[0].id)
  const c = careers.find((x) => x.id === id)
  return (
    <section id="roadmap" className="wrap py-16 sm:py-24">
      <MaskHeading text="Your career roadmap" accent={[1]} />
      <FadeUp><p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/70">Where do you want to end up? Pick one. Each stage has a check, so you know when to move on. No course can promise you a job, but proof of what you can do gets you much closer.</p></FadeUp>

      <div role="group" aria-label="Choose a goal" className="mt-9 grid gap-3 md:grid-cols-3">
        {careers.map((x) => {
          const on = x.id === id
          return (
            <button key={x.id} type="button" aria-pressed={on} onClick={() => setId(x.id)}
              className={`rounded-2xl border p-5 text-left transition-colors ${on ? 'border-accent bg-accent text-black' : 'border-line bg-graphite text-ink hover:border-accent/60'}`}>
              <span className="block font-display text-2xl font-800 leading-tight tracking-[-0.02em]">{x.goal}</span>
              <span className={`mt-2 block text-base leading-snug ${on ? 'text-black/80' : 'text-ink/70'}`}>{x.line}</span>
            </button>
          )
        })}
      </div>

      <div aria-live="polite">
        <ol className="relative mt-10">
          <span aria-hidden className="absolute bottom-8 left-[19px] top-6 w-[2px] bg-accent" />
          {c.stages.map(([t, d, proof], i) => (
            <li key={c.id + t} className="relative grid gap-x-10 gap-y-3 py-5 pl-16 md:grid-cols-[1.2fr_1fr]">
              <span aria-hidden className="absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full bg-accent font-display text-lg font-900 text-black">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-800 leading-tight tracking-[-0.02em] text-ink">{t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-ink/75">{d}</p>
              </div>
              <p className="flex items-start gap-3 self-start rounded-xl border border-line bg-graphite p-4 text-base leading-snug text-ink">
                <Check aria-hidden size={19} strokeWidth={3} className="shrink-0 text-accent" /><span><span className="sr-only">You’re ready when: </span>{proof}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-4 pl-16 text-[17px] leading-relaxed text-ink/75"><span className="font-700 text-ink">Roles to look for:</span> {c.roles}.</p>
      </div>

      <div className="mt-16">
        <h3 className="h-card text-2xl sm:text-3xl">My own path</h3>
        <ol className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {myPath.map(([y, t]) => (
            <li key={y} className="border-t-2 border-accent pt-3">
              <p className="font-display text-2xl font-900 text-ink">{y}</p>
              <p className="mt-1.5 text-base leading-snug text-ink/75">{t}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
