import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram } from 'lucide-react'
import { guide } from '../data/teaching'
import { FadeUp, MaskHeading } from './Motion'

// "Learn for free": the written guide, three ways into it, and Instagram.
export default function Guides({ profile }) {
  return (
    <section id="learn" className="wrap py-16 sm:py-24">
      <MaskHeading text="Learn for free" accent={[2]} />
      <FadeUp><p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">No sign-up. Open it, read it, build something today.</p></FadeUp>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Link to={guide.to} className="card group grid overflow-hidden transition-colors hover:border-accent/60 sm:grid-cols-[1fr_1.15fr]">
          <img src={guide.image} alt="Cover: Things I learned building AI projects that tutorials never taught me" width="1080" height="1350" loading="lazy" className="aspect-[4/5] h-full w-full bg-[#F8F0E9] object-contain" />
          <div className="flex flex-col p-6 sm:p-8">
            <h3 className="h-card text-[clamp(1.6rem,2.6vw,2.3rem)] transition-colors group-hover:text-accent">{guide.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink/75">{guide.desc}</p>
            <span className="btn-primary mt-7 self-start sm:mt-auto">Read the guide <ArrowUpRight size={16} /></span>
          </div>
        </Link>

        <div className="flex flex-col gap-3">
          {guide.parts.map((p) => (
            <Link key={p.hash} to={guide.to + p.hash} className="card group flex flex-1 items-center justify-between gap-4 p-5 transition-colors hover:border-accent/60 sm:p-6">
              <div>
                <h3 className="font-display text-xl font-700 leading-tight text-ink transition-colors group-hover:text-accent">{p.title}</h3>
                <p className="mt-1.5 text-[15px] text-ink/70">{p.desc}</p>
              </div>
              <ArrowUpRight size={22} className="shrink-0 text-accent" />
            </Link>
          ))}
          <a href={profile.instagram_url} target="_blank" rel="noreferrer" className="group flex flex-1 items-center justify-between gap-4 rounded-2xl bg-accent p-5 text-black sm:p-6">
            <div>
              <h3 className="font-display text-xl font-800 leading-tight">@jiya.codes on Instagram</h3>
              <p className="mt-1.5 text-[15px] font-500 text-black/75">Short AI lessons, plus my own learning in public.</p>
            </div>
            <Instagram size={24} className="shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
