import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { caseStudy as c } from '../data/teaching'
import { getProjectById, onImgError } from '../lib/data'
import { ClipReveal, FadeUp, MaskHeading } from './Motion'

const H = ({ children }) => <h3 className="font-display text-2xl font-800 leading-tight tracking-[-0.02em] sm:text-3xl">{children}</h3>

export default function CaseStudy() {
  const p = getProjectById(c.project)
  return (
    <section id="case-study" className="wrap py-16 sm:py-24">
      <div className="-mx-5 rounded-[28px] bg-light px-5 py-12 text-black sm:-mx-8 sm:px-8 sm:py-16 lg:-mx-10 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <MaskHeading text={c.title} className="h-sec !text-[clamp(2.3rem,5vw,4.6rem)] !text-black" accent={[6]} accentClass="rounded-lg bg-accent px-[0.12em]" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/80">{c.intro}</p>
          </div>
          <ClipReveal className="aspect-[4/3] overflow-hidden rounded-2xl bg-black">
            <img src={p.image_url} onError={onImgError(p)} alt="The AI calling agent’s screen during a screening call" loading="lazy" className="h-full w-full object-cover" />
          </ClipReveal>
        </div>

        <div className="mt-14">
          <H>Why it was hard</H>
          <ul className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {c.hard.map(([t, d]) => (
              <li key={t} className="border-t-2 border-black pt-4">
                <h4 className="font-display text-xl font-700 leading-tight">{t}</h4>
                <p className="mt-2 text-base leading-relaxed text-black/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <FadeUp className="rounded-[22px] border border-black/20 bg-white p-6 sm:p-8">
            <H>Before: all by hand</H>
            <ol className="mt-5 space-y-2.5">
              {c.before.map((s) => (
                <li key={s} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 text-base leading-snug">
                  <span className="rounded-full border border-black/40 px-3 py-1 text-center text-sm font-600">Recruiter</span>{s}
                </li>
              ))}
            </ol>
          </FadeUp>
          <FadeUp delay={0.08} className="rounded-[22px] bg-black p-6 text-ink sm:p-8">
            <H>After: people do the deciding</H>
            <ol className="mt-5 space-y-2.5">
              {c.after.map(([w, s]) => (
                <li key={s} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 text-base leading-snug">
                  <span className={`rounded-full px-3 py-1 text-center text-sm font-600 ${w === 'AI' ? 'bg-accent text-black' : 'border border-ink/50'}`}>{w}</span>{s}
                </li>
              ))}
            </ol>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
          <div><H>What changed</H><p className="mt-3 text-lg leading-relaxed text-black/80">{c.result}</p></div>
          <div><H>What I teach from it</H><p className="mt-3 text-lg leading-relaxed text-black/80">{c.lesson}</p></div>
        </div>
        <Link to={`/project/${c.project}`} className="group mt-10 inline-flex items-center gap-2 font-display text-lg font-800">
          <span className="underline decoration-black/30 decoration-2 underline-offset-[6px] group-hover:decoration-black">See how it was built</span>
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
