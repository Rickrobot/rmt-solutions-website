import Link from 'next/link'
import { ArrowRight, PlayCircle } from 'lucide-react'
import YouTubeFacade from '@/components/YouTubeFacade'
import { companyFilms } from '@/components/CompanyFilm'
import { liftPlanVideos, LIFT_PLAN_VIDEOS_PATH } from '@/lib/liftPlanVideos'

// The newest RMT films, one large and two small (Dec 2026).
//
// Why: the home page led with the November company film, whose picture is the
// older, plainer 3D style. The films made since are the best proof of the work,
// and visitors had to go three clicks deep to find them.
//
// RMT-branded example films only: no client films, names or sites. To feature a
// new film, add it to lib/liftPlanVideos.js and put its slug in LEAD or SIDE.
const LEAD = 'ltm1090-steel-beam-lift-plan-film'
const SIDE = 'ltc1045-stair-through-window-lift-plan-film'

const bySlug = (slug) => liftPlanVideos.find((v) => v.slug === slug)

function SmallFilm({ youtubeId, title, thumbnail, heading, href, linkLabel }) {
  return (
    <div>
      <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
        <YouTubeFacade youtubeId={youtubeId} title={title} thumbnail={thumbnail} />
      </div>
      <h3 className="font-display text-lg font-bold text-white mt-4">{heading}</h3>
      <Link href={href} className="mt-1 inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold text-sm">
        {linkLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

export default function LatestFilms({ background = 'bg-slate-950' }) {
  const lead = bySlug(LEAD)
  const side = bySlug(SIDE)
  const training = companyFilms['loading-offloading']
  return (
    <section id="latest-films" aria-labelledby="latest-films-heading" className={`scroll-mt-28 py-16 sm:py-20 ${background}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">See the lift before it happens</p>
          <h2 id="latest-films-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-5">
            Your lift plan, as a 4K film
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Every lift plan we write comes with a 3D film of the lift: the real machine, the load, the rigging, the
            barriers and the lift team, from set-up to landing. The team watches the job before the machine arrives.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl">
              <YouTubeFacade youtubeId={lead.youtubeId} title={lead.title} thumbnail={lead.thumbnail} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-5">
              One steel beam, from the timber skids to bolted in the frame
            </h3>
            <p className="text-gray-400 leading-relaxed mt-2">
              A Liebherr LTM 1090-4.2 sets up, trial lifts at 100 mm and lands the beam between the columns. The chains
              come off only when it is bolted. Example job on a fictional site, 1 min 32 s.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              <Link href={`${LIFT_PLAN_VIDEOS_PATH}/${lead.slug}`} className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold">
                <PlayCircle className="w-5 h-5" aria-hidden="true" />Watch with the lift step by step
              </Link>
              <Link href={LIFT_PLAN_VIDEOS_PATH} className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold">
                All our lift plan videos <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-8">
            <SmallFilm
              youtubeId={side.youtubeId}
              title={side.title}
              thumbnail={side.thumbnail}
              heading="A stair, in through the window"
              href={`${LIFT_PLAN_VIDEOS_PATH}/${side.slug}`}
              linkLabel="Watch with the lift step by step"
            />
            <SmallFilm
              youtubeId={training.youtubeId}
              title={training.title}
              thumbnail={training.thumbnail}
              heading="Training films in your branding"
              href="/services/minimum-standards-training-videos"
              linkLabel="Minimum standards and training videos"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
