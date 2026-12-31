import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { liftDrawingExamples } from '@/lib/liftDrawingExamples'

export default function LiftDrawingShowcase() {
  return (
    <section aria-labelledby="drawing-showcase-heading" className="py-20 bg-slate-900">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">See our drawing examples</p>
        <h2 id="drawing-showcase-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-5">Lift planning, made clear</h2>
        <p className="text-gray-300 text-lg max-w-3xl mb-10">Explore RMT lift plan drawings for mobile cranes, steel erection, excavator lifting, lorry loaders and telehandlers. See how the lifting arrangement, exclusion zone and rigging are presented, or browse <Link href="/resources/lift-plan-drawing-examples" className="text-amber-400 hover:text-amber-300 underline">every lift plan drawing example</Link> on one page.</p>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">
          {liftDrawingExamples.map((example) => (
            <Link key={example.id} href={`${example.href}#${example.anchor || 'drawing-examples'}`} className="group block transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
              <div className="bg-white p-2 shadow-[0_24px_60px_-28px_rgb(11_34_51/0.45)] group-hover:shadow-[0_28px_70px_-24px_rgb(11_34_51/0.6)] transition-shadow">
                <Image src={example.drawings[0].src} alt={example.drawings[0].alt} width={2382} height={1684} sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="w-full h-auto" />
              </div>
              <div className="pt-6">
                <h3 className="font-display text-3xl font-semibold leading-tight text-white mb-3">{example.label}</h3>
                <p className="text-gray-400 leading-relaxed mb-5">{example.summary}</p>
                <span className="inline-flex items-center gap-2 text-amber-400 font-semibold">View drawing examples <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
