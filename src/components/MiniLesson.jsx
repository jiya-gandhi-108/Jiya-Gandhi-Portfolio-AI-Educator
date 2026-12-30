import { useMemo, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { openTrack } from './Tracks'
import { questions, run, sizes } from '../lib/miniRag'
import { FadeUp, MaskHeading } from './Motion'

const chip = (on) =>
  `rounded-full border px-4 py-2.5 text-left text-[15px] font-600 leading-snug transition-colors ${on ? 'border-black bg-black text-ink' : 'border-black/25 text-black hover:border-black'}`

// A tiny lesson you can play with: how the way you cut a document decides what a chatbot can answer.
export default function MiniLesson() {
  const [qi, setQi] = useState(0)
  const [size, setSize] = useState('small')
  const r = useMemo(() => run(qi, size), [qi, size])
  const good = r.found && size !== 'big'

  const lesson = !r.found
    ? 'The search found the right topic, but the answer got cut off into another piece. The model never sees it, so it will guess.'
    : size === 'big'
      ? `The answer is in there, but the model has to read all ${r.sent} words to find it. Only about ${r.useful} of them matter. With a 200-page file, that gets slow, costly and messy.`
      : 'The heading, the rule and the answer stayed together. The model gets a few words, and they’re the right ones.'

  return (
    <section id="lesson" className="wrap py-16 sm:py-24">
      <div className="-mx-5 rounded-[28px] bg-light px-5 py-12 text-black sm:-mx-8 sm:px-8 sm:py-16 lg:-mx-10 lg:px-10">
        <MaskHeading text="Try a one-minute lesson" className="h-sec !text-black" accent={[2]} accentClass="rounded-lg bg-accent px-[0.12em] text-black" />
        <FadeUp>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-black/75">
            Before a chatbot can answer from a document, the document gets cut into pieces. The bot searches for the best piece and reads only that. Change how these library rules are cut, and watch what it finds.
          </p>
        </FadeUp>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <div>
            <fieldset>
              <legend className="font-display text-xl font-800">Ask a question</legend>
              <div className="mt-3 flex flex-col items-start gap-2">
                {questions.map((x, i) => <button key={x.q} type="button" aria-pressed={qi === i} onClick={() => setQi(i)} className={chip(qi === i)}>{x.q}</button>)}
              </div>
            </fieldset>
            <fieldset className="mt-8">
              <legend className="font-display text-xl font-800">Cut the document</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((s) => <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)} className={chip(size === s.id)}>{s.label}</button>)}
              </div>
            </fieldset>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2" aria-label="The document, in pieces">
              {r.chunks.map((c, i) => (
                <li key={`${size}-${i}`} className={`rounded-xl border px-3.5 py-2.5 text-[15px] leading-snug transition-colors duration-300 ${size === 'small' ? '' : 'w-full'} ${i === r.best ? 'border-black bg-accent font-600 text-black' : 'border-black/15 bg-white text-black/70'}`}>
                  {c}
                </li>
              ))}
            </ul>
            <div aria-live="polite" className="mt-5 rounded-2xl bg-black p-5 text-ink sm:p-6">
              <p className="flex items-center gap-3 font-display text-xl font-800 sm:text-2xl">
                <span aria-hidden className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${r.found ? 'bg-accent text-black' : 'bg-ink text-black'}`}>{r.found ? <Check size={18} strokeWidth={3} /> : <X size={18} strokeWidth={3} />}</span>
                {!r.found ? 'The answer is missing' : good ? 'The answer is right there' : 'Found, but buried'}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink/80">{lesson}</p>
              <p className="mt-3 text-[15px] text-ink/65">The model reads {r.sent} words, highlighted above.</p>
            </div>
          </div>
        </div>

        <a href="#teach" onClick={(e) => { e.preventDefault(); openTrack('rag') }} className="group mt-10 inline-flex items-center gap-2 font-display text-lg font-800 text-black">
          <span className="underline decoration-black/30 decoration-2 underline-offset-[6px] group-hover:decoration-black">See what else is in the RAG topic</span>
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  )
}
