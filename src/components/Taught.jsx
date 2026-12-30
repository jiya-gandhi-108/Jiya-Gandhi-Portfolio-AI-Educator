import { taught } from '../data/teaching'
import { profile } from '../lib/data'
import { FadeUp, MaskHeading } from './Motion'

// "Who I've taught": the student count, then one row per group.
export default function Taught() {
  return (
    <section id="taught" className="wrap pb-16 sm:pb-24">
      <MaskHeading text="Who I've taught" accent={[2]} />
      <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <FadeUp className="flex flex-col justify-between rounded-[22px] bg-accent p-7 text-black sm:p-9">
          <p className="font-display text-[clamp(5.5rem,13vw,11rem)] font-900 leading-[0.8] tracking-[-0.06em]">{profile.students}</p>
          <p className="mt-8 font-display text-2xl font-800 leading-tight sm:text-3xl">students taught, mainly how to use AI tools well</p>
        </FadeUp>
        <ul className="border-t border-line">
          {taught.map((t) => (
            <FadeUp as="li" key={t.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <h3 className="font-display text-xl font-800 leading-tight text-accent">{t.title}</h3>
              <p className="text-[17px] leading-relaxed text-ink/80">{t.desc}</p>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  )
}
