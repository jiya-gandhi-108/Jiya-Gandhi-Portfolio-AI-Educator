import { problemQuestions } from '../data/teaching'
import { FadeUp, MaskHeading } from './Motion'

export default function FindProblem() {
  return (
    <section id="find" className="wrap py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <MaskHeading text="How I find the problem" accent={[4]} className="h-sec !text-[clamp(2.5rem,5.6vw,5rem)]" />
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink/70">Before any tool or any code, I ask these five questions. I teach students and teams to ask them too.</p>
        </div>
        <ul className="border-t border-line">
          {problemQuestions.map((p) => (
            <FadeUp as="li" key={p.q} className="border-b border-line py-6 sm:py-7">
              <h3 className="font-display text-2xl font-800 leading-tight tracking-[-0.02em] text-ink sm:text-3xl">{p.q}</h3>
              <p className="mt-2.5 max-w-xl text-[17px] leading-relaxed text-ink/75">{p.why}</p>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  )
}
