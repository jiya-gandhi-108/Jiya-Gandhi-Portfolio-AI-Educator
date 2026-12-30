import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { courses } from '../data/teaching'
import { profile } from '../lib/data'
import { FadeUp, MaskHeading } from './Motion'

// Full course outlines: pick a course, see every week.
export default function Courses() {
  const [id, setId] = useState(courses[0].id)
  const c = courses.find((x) => x.id === id)
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Course: ${c.title}`)}`
  return (
    <section id="courses" className="wrap py-16 sm:py-24">
      <MaskHeading text="Course outlines" accent={[0]} />
      <FadeUp><p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">Every week, laid out. Pick a course to see what you’d cover and what you’d finish with. I adjust the pace to the group.</p></FadeUp>

      <div role="group" aria-label="Choose a course" className="mt-9 flex flex-wrap gap-2.5">
        {courses.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
            className={`rounded-full border px-5 py-3 text-left font-display text-base font-700 leading-tight transition-colors ${x.id === id ? 'border-accent bg-accent text-black' : 'border-ink/25 text-ink hover:border-accent hover:text-accent'}`}>{x.title}</button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.7fr]" aria-live="polite">
        <div className="flex flex-col rounded-[22px] bg-accent p-6 text-black sm:p-8">
          <h3 className="font-display text-3xl font-900 leading-[0.98] tracking-[-0.03em] sm:text-4xl">{c.title}</h3>
          <dl className="mb-8 mt-6 space-y-5 text-base leading-relaxed">
            <div><dt className="font-display text-lg font-800">Length</dt><dd>{c.length}</dd></div>
            <div><dt className="font-display text-lg font-800">Who it’s for</dt><dd>{c.who}</dd></div>
            <div><dt className="font-display text-lg font-800">You finish with</dt><dd>{c.project}</dd></div>
          </dl>
          <a href={mail} className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-black px-5 py-3 font-display text-sm font-700 text-ink">Ask about this course <ArrowUpRight size={16} /></a>
        </div>
        <ol className="border-t border-line">
          {c.weeks.map(([t, d], i) => (
            <li key={c.id + t} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[5rem_1fr]">
              <span className="pt-0.5 text-base font-600 text-accent">Week {i + 1}</span>
              <div>
                <h4 className="font-display text-xl font-700 leading-tight text-ink">{t}</h4>
                <p className="mt-1.5 text-base leading-relaxed text-ink/75">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
