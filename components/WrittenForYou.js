import Link from 'next/link'
import { ArrowRight, Check, Phone } from 'lucide-react'

// "Rather have it written for you?" offer beside a free template (24 Dec 2026).
//
// Why: the template pages are the most visited pages from Google, and the paid
// service was mentioned near the top or the bottom but not next to the download
// button, which is where people decide whether to fill it in themselves.
// The download stays free, first and ungated; this sits beside it.
//
// quote   where "Get a fixed quote" goes: '#quote' when the page has its own
//         InlineQuoteForm, otherwise the service page's form.
// priced  false where the service page quotes per job (mobile, tower and
//         overhead cranes), so the from-price is not shown.
// siteVisit  true for mobile and tower cranes only.
export default function WrittenForYou({ machine = '', quote = '#quote', priced = true, siteVisit = false, wide = false, className = '' }) {
  const plan = `${machine ? machine + ' ' : ''}lift plan`
  const points = [
    'Written by a CPCS A61 Appointed Person, blue card',
    'Drawings to scale and a 4K film of the lift',
    siteVisit ? 'Site visit included in the price' : 'Normally back within 24–48 working hours of full job details',
  ]
  return (
    <aside aria-label={`Have your ${plan} written for you`} className={`bg-slate-950 border border-amber-500/50 rounded-2xl p-6 ${wide ? 'md:flex md:items-center md:justify-between md:gap-10' : ''} ${className}`}>
      <div>
        <p className="font-display text-xl font-bold text-white mb-1">Rather have it written for you?</p>
        <p className="text-amber-400 font-semibold mb-4">
          {priced ? 'From £200 + VAT, fixed price' : 'Fixed price, quoted per job'}
        </p>
        <ul className="space-y-2 text-slate-300 text-sm">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />{p}
            </li>
          ))}
        </ul>
      </div>
      <div className={wide ? 'mt-6 md:mt-0 md:w-64 shrink-0' : 'mt-6'}>
        <Link href={quote} data-track-offer={plan} className="btn-primary w-full inline-flex items-center justify-center gap-2">
          Get a fixed quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a href="tel:07803808093" data-track-location="template_offer" className="mt-3 w-full inline-flex items-center justify-center gap-2 text-amber-400 hover:text-amber-300 font-semibold">
          <Phone className="w-4 h-4" aria-hidden="true" />07803 808093
        </a>
        <p className="text-slate-400 text-xs text-center mt-2">Reply within 4 working hours</p>
      </div>
    </aside>
  )
}
