import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight, Box, CheckCircle, ClipboardCheck, Database, FileCheck, Film, Layers, MapPin, Ruler, ShieldCheck, Users,
} from 'lucide-react'
import InlineQuoteForm from '@/components/InlineQuoteForm'
import LatestFilms from '@/components/LatestFilms'
import LiftPlanVideo from '@/components/LiftPlanVideo'
import { IMAGE_RIGHTS } from '@/lib/imageRights'

// "Our technology" (Dec 2026).
//
// Why: the films and software moved on a long way in November and December and
// the site did not show it. This page is the one place that does. It is also
// the page for "lift planning software", "crane lift plan software" and "3d
// lift planning", which the site was only answering with blog posts since the
// software pages came down in October.
//
// Rules: the software is RMT's own and is NOT for sale; no client names, sites
// or client films; every number must be true of the live system on the day
// (16.3 million duty points, 887 cranes, 500+ library models: 23 Dec 2026).

const PAGE_PATH = '/lift-planning-technology'
const SITE = 'https://www.rmtsafetysolutions.com'
const PAGE_URL = `${SITE}${PAGE_PATH}`
const TITLE = 'Lift Planning Software & 3D Lift Films'
const DESCRIPTION =
  'The in-house software behind every RMT lift plan: 16.3 million crane duty points, drawings to scale, 500+ 3D plant models and 4K films of the lift.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'The technology behind every RMT lift plan',
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'RMT Solutions - The Complete Lift Plan Company',
    type: 'website',
    images: [{ url: '/images/og-lift-planning-technology.jpg', width: 1200, height: 630, alt: '3D model of a rotating telehandler on its stabilisers, from the RMT plant library' }],
  },
}

const MODELS = [
  { src: '/images/our-software/mobile-crane-ltm1090-model.webp', label: 'Mobile crane', machine: 'Liebherr LTM 1090-4.2' },
  { src: '/images/our-software/lorry-loader-hiab-cabin-model.webp', label: 'Lorry loader', machine: 'HIAB X-HiPro 858 EP-6, stacking site cabins' },
  { src: '/images/our-software/telehandler-jcb-540-140-model.webp', label: 'Telehandler', machine: 'JCB 540-140' },
  { src: '/images/our-software/excavator-volvo-ecr145el-model.webp', label: 'Excavator', machine: 'Volvo ECR145EL, bucket off, chains on the lifting eye' },
]

const STATS = [
  { v: '16.3 million', l: 'Published crane duty points, never interpolated' },
  { v: '887', l: 'UK-sold cranes in the database' },
  { v: '500+', l: '3D models of plant, attachments and site equipment' },
  { v: '4K', l: 'Film of the lift with every plan we write' },
]

const STEPS = [
  { icon: MapPin, title: 'The site', text: 'We check what is around the lift: overhead lines, railways, aerodromes, schools, water and old mine shafts, measured against the machine’s reach. Planning conditions are checked too.' },
  { icon: Database, title: 'The machine', text: 'The duty is read from the manufacturer’s published chart for the exact set-up, with its table reference. If there is no published figure, we do not make one up.' },
  { icon: Ruler, title: 'The drawings', text: 'Elevation, plan, rigging and 3D sheets are drawn to the maker’s dimensions, with the real rigging gear and straight barrier runs.' },
  { icon: ShieldCheck, title: 'The Appointed Person', text: 'A CPCS A61 Appointed Person decides how the lift is done, checks every figure and signs the plan. Software never makes that decision.' },
  { icon: Film, title: 'The film', text: 'The same machine, positions and rigging become a 4K film with a voice-over, so the film and the paperwork show the same lift.' },
  { icon: Users, title: 'The lift team', text: 'The operator, slinger and supervisor see the job, the barriers and the stop rules before the machine arrives on site.' },
]

const NEW_NOW = [
  {
    icon: Box,
    title: 'The real machine in the film',
    text: 'Our films now use machines from our own library of more than 500 models: cranes, excavators, telehandlers, lorry loaders, attachments and site equipment. They slew, telescope and set their outriggers down like the real thing.',
  },
  {
    icon: Film,
    title: 'Full briefing films with a sign-on sheet',
    text: 'Our newest format takes the team through the whole job in 11 parts: who does what, checks, the lift step by step, hazards, when to stop and what to do in an emergency. It ends with questions and a sheet to sign. The supervisor and operator still work from the signed plan.',
  },
  {
    icon: ClipboardCheck,
    title: 'Picture-led toolbox talks',
    text: 'Toolbox talk cards built from the plan’s own drawings: the machine, the barriers, the PPE and the stop rules, with a question for the team on each card.',
  },
  {
    icon: Layers,
    title: 'Steel lifts from the fabricator’s model',
    text: 'We can read a fabricator’s IFC model for the position of the steel, set the erection sequence and plan each lift from it. Weights and duties still come from verified sources.',
  },
  {
    icon: Database,
    title: 'Liebherr cranes checked in LICCON',
    text: 'For Liebherr mobile cranes we can run the lift in LICCON, the manufacturer’s own planning software, for the capacity and outrigger loads at each position.',
  },
  {
    icon: FileCheck,
    title: 'Document control you can audit',
    text: 'Every plan and review has a document number and a tracked revision, so the site always knows which version is current.',
  },
]

const TOOLS = [
  { name: 'Lift Planner AP', text: 'Our main planning application for mobile cranes, lorry loaders, telehandlers and excavators.' },
  { name: 'LiftDraft', text: 'Our 2D and 3D CAD system for lift drawings.' },
  { name: 'SteelCAD', text: 'Models steel frames and sets the erection sequence for steelwork lift plans.' },
  { name: 'Plant Studio', text: 'Builds and holds our library of 3D plant models for the drawings and films.' },
  { name: '19-point review', text: 'Checks every plan the same way, against BS 7121, LOLER 1998 and the maker’s data.' },
]

const PAGE_FAQS = [
  {
    q: 'Can I buy or license your lift planning software?',
    a: 'No. We built it for our own lift plans and reviews and it is not for sale. You get the benefit of it in the plan, drawings and film we send you.',
  },
  {
    q: 'Does software write the lift plan?',
    a: 'No. The software looks up the published duties, does the arithmetic and makes the drawings. A CPCS A61 Appointed Person with 35 years in lifting operations plans the lift, checks every figure and signs the plan.',
  },
  {
    q: 'Does the 3D film cost extra?',
    a: 'No. Every lift plan we write comes with the drawing set and a 3D film of the lift. Excavator, telehandler, forklift and lorry loader plans are £200 + VAT. Mobile and tower crane plans need a site visit, so they are quoted per job.',
  },
  {
    q: 'Can the film replace reading the lift plan?',
    a: 'It is a briefing, not a replacement. It helps the whole team understand the lift, but the lift supervisor and operator still work from the signed plan, and anyone can ask to read it.',
  },
  {
    q: 'Where do the crane capacities come from?',
    a: 'From UK and European manufacturers’ published load charts: 16.3 million duty points across 887 cranes sold in the UK. We never estimate between two published figures, and each one carries the maker’s table reference.',
  },
  {
    q: 'Can you make training films as well?',
    a: 'Yes. We make minimum standards, induction and toolbox talk films in your branding, quoted per job.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'The technology behind every RMT lift plan',
      description: DESCRIPTION,
      inLanguage: 'en-GB',
      isPartOf: { '@type': 'WebSite', url: SITE },
      about: { '@id': `${SITE}/#business` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Our technology', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: PAGE_FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    ...MODELS.map((m) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE}${m.src}`,
      name: `${m.machine}: 3D model`,
      caption: `3D model of a ${m.machine} from the RMT Solutions plant library`,
      width: 1600,
      height: 900,
      ...IMAGE_RIGHTS,
    })),
  ],
}

export default function LiftPlanningTechnologyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      {/* Hero */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-amber-400">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-slate-200" aria-current="page">Our technology</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-12">
          <div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            The technology behind every RMT lift plan
          </h1>
          <p className="text-xl text-slate-200 max-w-2xl mb-8 leading-relaxed">
            We built our own lift planning software. It gives you duties you can trace, drawings to scale and a 4K film of
            your lift, checked and signed by a CPCS A61 Appointed Person.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">Get a fixed-price quote</Link>
            <a href="#latest-films" className="btn-secondary">Watch the films</a>
          </div>
          </div>
          <figure className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-900">
            <Image src="/images/our-software/rotating-telehandler-mrt2660-model.webp" alt="3D model of a Manitou MRT 2660 rotating telehandler on its stabilisers with the winch hook down, from the RMT plant library" width={1600} height={900} sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto" priority />
            <figcaption className="px-5 py-3 text-sm text-gray-400">Manitou MRT 2660 from our own 3D plant library</figcaption>
          </figure>
          </div>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/15 pt-8">
            {STATS.map((s) => (
              <div key={s.l} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-slate-300 mt-1">{s.l}</dt>
                <dd className="font-display text-3xl sm:text-4xl font-bold text-amber-400">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <LatestFilms background="bg-slate-900" />

      {/* Plant library */}
      <section aria-labelledby="library-heading" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="library-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-5">
            The machine on your site, not a stand-in
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mb-10">
            These are models from our own plant library, not photographs. When your plan names a machine, we look for that
            make and model first, so the team recognises what turns up.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {MODELS.map((m) => (
              <figure key={m.src} className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
                <Image src={m.src} alt={`3D model of a ${m.machine} from the RMT plant library`} width={1600} height={900} sizes="(max-width: 639px) 100vw, 50vw" className="w-full h-auto" />
                <figcaption className="px-5 py-3 text-sm text-gray-400">
                  <span className="text-white font-semibold">{m.label}</span>: {m.machine}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* New */}
      <section aria-labelledby="new-heading" className="py-20 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="new-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-10">
            What we have added this winter
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {NEW_NOW.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="w-7 h-7 text-amber-400 mb-4" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How a plan is made */}
      <section aria-labelledby="steps-heading" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="steps-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-10">
            How your lift goes from enquiry to briefing
          </h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-2xl bg-slate-900 border border-slate-700/60 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-2xl font-bold text-amber-400">{i + 1}</span>
                  <Icon className="w-6 h-6 text-amber-400" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LiftPlanVideo slug="steelcad-steel-erection-lift-plan-3d" background="bg-slate-900" />

      {/* Tools */}
      <section aria-labelledby="tools-heading" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 id="tools-heading" className="font-display text-3xl sm:text-4xl font-bold text-white mb-8">
              Built by RMT, used only by RMT
            </h2>
            <dl className="space-y-5">
              {TOOLS.map((t) => (
                <div key={t.name} className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-white font-semibold text-lg">{t.name}</dt>
                    <dd className="text-gray-400 leading-relaxed">{t.text}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <Link href="/blog/rmt-lift-planning-software-development" className="mt-8 inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold">
              How we built our lift planning software <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
          <figure className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
            <Image src="/images/our-software/liftdraft-3d-cad.webp" alt="Screenshot of LiftDraft, RMT Solutions’ own CAD software, with a mobile crane lift modelled in 3D" width={1226} height={853} sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto" />
            <figcaption className="px-5 py-3 text-sm text-gray-400">LiftDraft, our own CAD system, on a mobile crane lift</figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="faq-heading" className="font-display text-3xl font-bold text-white mb-10">Questions about our software and films</h2>
          <div className="space-y-6">
            {PAGE_FAQS.map((f) => (
              <div key={f.q} className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-3">{f.q}</h3>
                <p className="text-gray-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ['/services/lift-plans', 'Lift plan writing'],
              ['/services/mobile-crane-lift-plans', 'Mobile crane lift plans'],
              ['/services/steel-erection', 'Steel erection lift plans'],
              ['/services/lift-plan-checking', 'Lift plan checking'],
              ['/services/lift-plan-drawings-3d-videos', 'Drawings and 3D videos'],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold">
                {label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <InlineQuoteForm serviceName="Lift Planning Technology" heading="Get a quote for a lift plan with drawings and film" />
        </div>
      </section>
    </>
  )
}
