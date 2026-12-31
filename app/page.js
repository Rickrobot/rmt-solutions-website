import LiftDrawingShowcase from '@/components/LiftDrawingShowcase'
import OurSoftware from '@/components/OurSoftware'
import Image from 'next/image'
import Link from 'next/link'
import { FileText, Building2, Layers, ArrowRight, Phone, Quote } from 'lucide-react'
import { getTestimonial, testimonials } from '@/lib/testimonials'
import ServiceCard from '@/components/ui/ServiceCard'
import StatCard from '@/components/ui/StatCard'
import HeroLoop from '@/components/HeroLoop'
import CaseStudyCard from '@/components/ui/CaseStudyCard'
import SectionHeader from '@/components/ui/SectionHeader'
import CredentialChips from '@/components/CredentialChips'
import LatestFilms from '@/components/LatestFilms'
import CompanyFilm from '@/components/CompanyFilm'

// JSON-LD Schema for SEO
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://www.rmtsafetysolutions.com/#business',
  name: 'RMT Solutions Ltd',
  alternateName: ['RMT Safety Solutions', 'RMT Solutions', 'RMT Lift Planning'],
  priceRange: 'From £200',
  description: 'Professional lift planning consultancy providing LOLER compliant lift plans, tower crane compliance contracts, steel erection planning, and excavator lift plans.',
  url: 'https://www.rmtsafetysolutions.com', 
  email: 'ricky@rmtsolutions.co.uk',
  telephone: '+447803808093',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Warrington',
    addressRegion: 'Cheshire',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 53.39,
    longitude: -2.597,
  },
  // Geographic service signal for Google. Order: country first, then North
  // West (the practical day-trip catchment from Warrington), then the rest
  // of the named tier-1 cities. Warrington itself appears here even though
  // it is the registered office — Google reads `areaServed` as the cities
  // we *work in*, and we want Warrington in that set for local pack ranking.
  areaServed: [
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'City', name: 'Warrington' },
    { '@type': 'City', name: 'Manchester' },
    { '@type': 'City', name: 'Liverpool' },
    { '@type': 'City', name: 'Salford' },
    { '@type': 'City', name: 'Stockport' },
    { '@type': 'City', name: 'Trafford' },
    { '@type': 'City', name: 'Bolton' },
    { '@type': 'City', name: 'Wigan' },
    { '@type': 'City', name: 'St Helens' },
    { '@type': 'City', name: 'Knowsley' },
    { '@type': 'City', name: 'Wirral' },
    { '@type': 'City', name: 'Birkenhead' },
    { '@type': 'City', name: 'Sefton' },
    { '@type': 'City', name: 'Widnes' },
    { '@type': 'City', name: 'Runcorn' },
    { '@type': 'City', name: 'Chester' },
    { '@type': 'City', name: 'Leeds' },
    { '@type': 'City', name: 'Birmingham' },
    { '@type': 'City', name: 'London' },
  ],
  legalName: 'RMT Solutions Ltd',
  // Companies House registration — Google uses this PropertyValue to
  // disambiguate the legal entity from any other "RMT Solutions" worldwide.
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Companies House',
    value: '08338653',
  },
  founder: {
    '@type': 'Person',
    name: 'Ricky Marsh',
    jobTitle: 'CPCS Appointed Person (A61)',
    // LinkedIn profile lives here (not on the Organization) because it is
    // Ricky's personal profile, not a company page. This is the correct
    // schema.org pattern for sole-consultant practices.
    sameAs: [
      'https://www.linkedin.com/in/ricky-marsh-certiosh-tier-2-cfrar-mifsm-88b72680/',
    ],
  },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'CPCS Appointed Person A61' },
    { '@type': 'EducationalOccupationalCredential', name: 'Health and Safety Diploma' },
    { '@type': 'EducationalOccupationalCredential', name: 'CertIOSH (Certified Member, Institution of Occupational Safety and Health)' },
    { '@type': 'EducationalOccupationalCredential', name: 'MIIRSM (Member, International Institute of Risk and Safety Management)' },
    { '@type': 'EducationalOccupationalCredential', name: 'TIFSM (Technician Member, Institute of Fire Safety Managers)' },
    { '@type': 'EducationalOccupationalCredential', name: 'GVC Drone Pilot (CAA)' },
  ],
  knowsAbout: ['LOLER 1998', 'Lifting Operations', 'Lift Planning', 'Tower Cranes', 'Mobile Cranes', 'Steel Erection', 'BS 7121'],
  // sameAs disambiguates the Organization to Google's Knowledge Graph.
  // Add additional profiles (LinkedIn company page, X/Twitter, Facebook
  // business page, YouTube channel etc.) here as they go live.
  // Nov 2026: the Google Business Profile is now linked by its permanent Maps
  // listing ID (cid 9570864835309642056, decoded from the profile's own
  // feature ID 0x21c79037b66c8b67:0x84d28adbede8a148) instead of a Google
  // search-results URL, which carried a name the profile no longer uses.
  sameAs: [
    'https://find-and-update.company-information.service.gov.uk/company/08338653',
    'https://maps.google.com/?cid=9570864835309642056',
  ],
}

// Homepage FAQ.
//
// Fix #2, Jul 2026 SEO review. This object previously emitted FAQPage
// structured data for three questions that appeared NOWHERE on the rendered
// page. Google's structured data policy requires FAQ markup to reflect content
// visible to the user, and markup-only FAQs are eligible for a manual action.
// The questions are now rendered in a visible section further down the page
// (search for "Homepage FAQ — visible"), generated from this same object so the
// two cannot drift apart. Expanded from 3 to 8 questions at the same time —
// fix #7 — because nobody else in this niche carries on-page FAQ blocks, and
// the pages of ours that do have them are our best performers.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a LOLER compliant lift plan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A LOLER compliant lift plan is a documented safe system of work for carrying out a lifting operation, as required by the Lifting Operations and Lifting Equipment Regulations 1998. It includes risk assessment, method statement, load calculations, equipment selection, and site layout drawings.',
      },
    },
    {
      '@type': 'Question',
      name: 'When do I need an Appointed Person for lifting operations?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Under LOLER and BS 7121, an Appointed Person should plan lifts where there is risk of equipment or load striking a person, specialist knowledge is needed, mobile cranes are used, tandem lifts are required, or lifts occur near power lines.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take to produce a lift plan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard lift plans for excavators and telehandlers can be delivered within 24-48 hours. Mobile crane lift plans requiring site visits may take 3-5 working days.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a lift plan cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Excavator, telehandler, forklift and lorry loader (HIAB) lift plans are £200 + VAT, written remotely from your information. Mobile crane and tower crane work needs a site visit, so it is quoted per job on a fixed-price basis, as are tandem and complex lifts, so there are no hourly surprises. We publish our prices, which most providers in this market do not.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need my own Appointed Person if I hire a crane on CPA terms?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Under a CPA crane hire agreement the crane company supplies the crane and operator only — planning the lifting operation, including appointing a competent Appointed Person, remains your responsibility as the hirer. Under a contract lift the crane company takes that duty on instead. If you are hiring on CPA terms and have no A61 holder available, an external Appointed Person covers the gap.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you produce a lift plan at short notice?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Often, yes. Standard plans are turned around in 24-48 hours as a matter of course, and same-day work is accommodated where the information is available and the lift is not exceptionally complex. Call 07803 808093 rather than emailing if the lift is imminent.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you check lift plans written by someone else?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Independent lift plan checking is a service in its own right — a CPCS A61 Appointed Person reviews the plan against LOLER 1998 and BS 7121, confirms the lift category, and returns written findings you can paste straight into your response to the reviewer. This is commonly used by principal contractors reviewing subcontractor submissions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work outside the North West?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — plans are produced remotely and delivered UK-wide, from Cornwall to the Scottish central belt. Site visits are same-day within about 90 minutes of Warrington, which covers Manchester, Liverpool, Leeds and the wider North West. Further afield, visits are scheduled around your critical lifts rather than offered same-day.',
      },
    },
  ],
}

export default function HomePage() {
  const services = [
    {
      title: 'Lift Plan Writing',
      description: 'LOLER compliant lift plans for all equipment. Excavator lift plans, telehandler lift plans, lorry loader lift plans, and mobile crane lift plans with fast turnaround.',
      features: ['Excavator lifting operations', 'Telehandler operations', 'Mobile crane lift plans', 'Lorry loader lift plans'],
      href: '/services/lift-plans',
      icon: FileText,
    },
    {
      title: 'Tower Crane Contracts',
      description: 'Ongoing Appointed Person contracts for tower crane compliance. 8-weekly audits, documentation management, and on-call support throughout your project.',
      features: ['8-weekly compliance audits', 'BS 7121 compliance', 'Documentation management', 'On-call AP support'],
      href: '/services/tower-crane',
      icon: Building2,
    },
    {
      title: 'Steel Erection Planning',
      description: 'Complete lift planning for structural steel erection. Fabrication drawing reviews, erection sequences, crane selection, and tandem lift coordination.',
      features: ['Fabrication drawing review', 'Erection sequence planning', 'Tandem lift coordination', 'Mobile crane selection'],
      href: '/services/steel-erection',
      icon: Layers,
    },
  ]

  // Internal-link fix (Jul 2026): added Appointed Person + Lifting
  // Operations Audit to the homepage quick-links grid. GSC shows the
  // "appointed person" query cluster at 4,464 impressions with only 2
  // clicks — the service page previously had no body link from the
  // homepage (header/footer only), so it was starved of link equity.
  // Grid below changed from md:grid-cols-4 to md:grid-cols-3 so the six
  // items sit in two even rows.
  const liftPlanTypes = [
    { name: 'Excavator Lift Plans', href: '/services/excavator-lift-plans' },
    { name: 'Telehandler Lift Plans', href: '/services/telehandler-lift-plans' },
    { name: 'Forklift Lift Plans', href: '/services/forklift-lift-plans' },
    { name: 'Mobile Crane Lift Plans', href: '/services/mobile-crane-lift-plans' },
    { name: 'Lorry Loader Lift Plans', href: '/services/lorry-loader-lift-plans' },
    { name: 'Same Day & Urgent Lift Plans', href: '/services/urgent-lift-plans' },
    { name: 'CPCS A61 Appointed Person', href: '/services/appointed-person' },
    { name: 'Lifting Operations Audits', href: '/services/lifting-operations-audit' },
    { name: 'Training Videos', href: '/services/minimum-standards-training-videos' },
  ]

  // Oct 2026: the three named, real jobs that have their own case-study
  // pages. The cards that were here ("Industrial Warehouse", "Manchester
  // Development", "Utility Pipeline") had no page behind them and the
  // pipeline card showed a photo of a precast panel.
  const caseStudies = [
    {
      title: 'Caddick Tawd Valley Junction 4, Skelmersdale',
      description: 'Lift plan reviews for every lifting activity on a 45-unit industrial scheme, with a drone survey of the site.',
      category: 'Steel Erection',
      image: '/images/caddick-tawd-valley-junction-4-hero.jpg',
      href: '/case-studies/caddick-tawd-valley-junction-4',
    },
    {
      title: 'HS2 Lorry Loader Lift Plans',
      description: 'Lift plans for a tyre-fitting specialist’s truck- and van-mounted cranes, rewritten to BS 7121-4 and ALLMI and accepted for use on HS2 sites.',
      category: 'Rail · Lorry Loader',
      image: '/images/case-studies/hs2-lorry-loader-lift-plan.webp',
      href: '/case-studies/hs2-lorry-loader-lift-plans',
    },
    {
      title: 'Chorlton Baths Balcony Lift, Manchester',
      description: 'Site verification of a mobile crane installing steel balconies on a constrained urban site, with the public segregated.',
      category: 'Mobile Crane',
      image: '/images/chorlton-baths-balcony-lift.jpg',
      href: '/case-studies/chorlton-baths-balcony-lift',
    },
  ]

  // Three named quotes for the home page, verbatim from lib/testimonials.js.
  const homeQuotes = ['saville', 'chadwick', 'achonu'].map(getTestimonial)

  // Oct 2026: replaced "40+ fatal injuries per year from lifting operations",
  // "70% of incidents result from poor planning" and two other figures that
  // had no source. The buyers here are H&S managers; an unsourced scare
  // statistic costs credibility. These are RMT's own, checkable facts.
  const stats = [
    { value: '35+', label: 'Years in construction', sublabel: 'Lifting operations on UK construction sites' },
    { value: '1,000+', label: 'Lift plans delivered', sublabel: 'Excavators to tandem crane lifts' },
    { value: String(testimonials.length), label: 'Named client reviews', sublabel: 'Caddick, Wates, Sunel and DGS site teams' },
    { value: 'From £200', label: 'Published, fixed prices', sublabel: 'Remote lift plans, plus VAT' },
  ]

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <header className="relative">
       <div className="hero-stage relative min-h-[100svh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/tawd-valley-junction-4-film-still.jpg"
            alt="Aerial drone view, filmed by RMT Solutions, of steel frames going up at Junction 4 of the M58, Skelmersdale"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <HeroLoop src="/videos/tawd-valley-junction-4-loop.mp4" />
        </div>
        <div className="hero-scrim absolute inset-0" />

        <div className="relative w-full max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-12 sm:pb-16">
            <div>
              <div className="inline-flex items-center mb-5 sm:mb-7">
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full mr-3" />
                <span className="text-white text-base sm:text-lg font-medium">
                  CPCS Appointed Person A61
                </span>
              </div>

              {/* H1 retargeted (Jul 2026 SEO review, fix #1).
                  Was "Professional Lift Planning Services UK", which was a
                  near-verbatim duplicate of the H1 on /services/lift-plans and
                  the H1 on /services. Three pages competing for one head term
                  meant Google had to pick between them, and both hub pages were
                  thinner than the child they were competing with. The head term
                  "lift planning services UK" now belongs to /services/lift-plans;
                  the homepage leads on LOLER + Appointed Person instead, which is
                  also what the <title> and meta description already targeted. */}
              <h1 className="font-display mb-8 sm:mb-10 max-w-[11ch]">
                <span className="text-white">LOLER-Compliant</span>
                <br />
                <span className="gradient-text">Lift Plans</span>
                <br />
                <span className="block mt-3 sm:mt-4 text-white/90 text-[0.36em] leading-[1.05] font-medium tracking-normal max-w-none whitespace-nowrap">
                  from a CPCS Appointed Person
                </span>
              </h1>

              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end border-t border-white/25 pt-7 sm:pt-8">
              <p className="lg:col-span-5 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-xl">
                <strong>LOLER compliant lift plans</strong> from a qualified Appointed Person with{' '}
                <strong>35 years construction industry experience</strong>. Tower crane contracts,
                steel erection planning, mobile crane and excavator lift plans.
              </p>

              {/* Price and turnaround in the first screen (Nov 2026 website
                  review, section 3.1). Remote plans only: mobile crane and tower
                  crane work needs a site visit and is quoted per job. */}
              <div className="lg:col-span-7 lg:justify-self-end">
              <ul className="flex flex-wrap gap-x-7 gap-y-2 mb-6 text-base sm:text-lg" aria-label="Prices and turnaround">
                <li className="font-semibold text-amber-400">Lift plans £200 + VAT</li>
                <li className="text-gray-200">Reviews back in 24 hours</li>
                <li className="text-gray-200">Plans in 48 hours</li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary flex items-center justify-center group">
                  Request a Lift Plan Quote
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+447803808093"
                  className="btn-secondary flex items-center justify-center gap-2"
                  aria-label="Call RMT Solutions on 07803 808093"
                >
                  <Phone className="w-5 h-5" />
                  Call 07803 808093
                </a>
              </div>
              </div>
              </div>
              <p className="mt-6 text-sm text-gray-400 max-w-3xl">
                Turnaround in working hours from full job information. Mobile and tower crane plans include a site visit and are quoted per job.
              </p>
            </div>
        </div>
       </div>

            {/* Oct 2026: a drawing from an RMT lift plan in the first screen,
                instead of four number boxes. The drawings are the clearest
                proof of the quality of the work, and they sat halfway down. */}
        <div className="bg-slate-900">
            <figure className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-24 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <Link href="/services/excavator-lift-plans#drawing-examples" className="lg:col-span-9 block bg-white shadow-[0_30px_80px_-30px_rgb(11_34_51/0.45)]" aria-label="See the excavator lift plan drawing examples">
                <Image
                  src="/images/lift-drawing-examples/excavator-elevation.webp"
                  alt="RMT excavator lift drawing showing a JCB 140X LC lifting a trench box"
                  width={2382}
                  height={1684}
                  sizes="(max-width: 1023px) 100vw, 1100px"
                  className="w-full h-auto"
                />
              </Link>
              <figcaption className="lg:col-span-3 flex flex-col gap-5 lg:pb-2">
                <div>
                  <p className="font-display text-white text-3xl sm:text-4xl font-semibold leading-[1.02]">From an RMT lift plan drawing set</p>
                  <p className="text-gray-400 text-base mt-3">JCB 140X lifting elevation — machine, load and lifting geometry to scale.</p>
                </div>
                <Link href="/services/excavator-lift-plans#drawing-examples" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-lg whitespace-nowrap">
                  More drawings <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
        </div>
      </header>

      {/* Why RMT Solutions film (24 Dec 2026), straight after the first screen, in
          place of the November company film; then the newest lift films. */}
      <CompanyFilm film="hero" path="/" background="bg-slate-950" />
      <LatestFilms background="bg-slate-900" />

      {/* What site teams say (Oct 2026). Replaced a row of client names in
          grey text. Three named quotes, verbatim from lib/testimonials.js, from
          a Caddick Senior HSE Manager, a Wates Project Manager and a Sunel
          QHSE Manager — the people who sign off lifting on site. */}
      <section className="on-ink py-24 sm:py-32 bg-slate-950" aria-labelledby="client-quotes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-3">What site teams say</p>
              <h2 id="client-quotes" className="font-display text-3xl sm:text-4xl font-bold text-white">
                Trusted by the people who sign off the lift
              </h2>
            </div>
            <Link href="/testimonials" className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold">
              Read all {testimonials.length} client reviews
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-x-10 gap-y-12 mt-6">
            {homeQuotes.map((t) => (
              <figure key={t.id} className="flex flex-col border-t border-veil/25 pt-7">
                <Quote className="w-8 h-8 text-amber-400 mb-5" aria-hidden="true" />
                <blockquote className="text-white text-xl lg:text-[1.4rem] leading-snug font-medium flex-1">&ldquo;{t.pull}&rdquo;</blockquote>
                <figcaption className="mt-7">
                  <span className="block text-amber-400 font-semibold text-lg">{t.name}</span>
                  <span className="block text-base text-gray-400">{t.role}, {t.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-16 pt-8 border-t border-veil/15 flex flex-wrap items-center gap-x-12 gap-y-4 text-gray-300">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-400">Clients include</span>
             <span className="font-display font-semibold text-2xl tracking-wide">CADDICK</span>
             <span className="font-display font-semibold text-2xl tracking-wide">WATES</span>
             <span className="font-display font-semibold text-2xl tracking-wide">SUNEL GROUP</span>
             <span className="font-display font-semibold text-2xl tracking-wide">DGS</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/constructionline-gold.png" alt="Constructionline Gold Member" width="204" height="103" className="h-10 w-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Where We Work — geographic signal section. Surfaces our North West
          catchment on the homepage so Google has a textual association
          between the business and Manchester / Liverpool / Warrington
          beyond schema-only signals. Each card links to a substantive
          location page. */}
      <section className="py-20 bg-slate-950" aria-labelledby="where-we-work">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Service Area
            </span>
            <h2 id="where-we-work" className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Lift Planning Across the North West & UK
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Based in Warrington at the junction of the M62 and M6, we attend
              construction sites across Greater Manchester, Merseyside and
              Cheshire the same day — and travel UK-wide for tower crane
              contracts and steel erection projects.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Link
              href="/locations/manchester"
              className="group bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">
                35 minutes from Warrington
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lift Plans Manchester
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                NOMA, Mayfield, MediaCityUK and the city-centre tower pipeline.
                Tower crane contracts, mobile crane lifts and steel erection.
              </p>
              <span className="inline-flex items-center text-amber-400 text-sm font-semibold">
                Manchester lift planning
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/locations/liverpool"
              className="group bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">
                40 minutes from Warrington
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lift Plans Liverpool
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Liverpool Waters, Knowledge Quarter and the Baltic Triangle.
                Mobile crane plans, lift plan checking and tower crane AP cover.
              </p>
              <span className="inline-flex items-center text-amber-400 text-sm font-semibold">
                Liverpool lift planning
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/locations"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">
                Home turf
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Warrington & North West
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Salford, Stockport, Trafford, Wirral, Bolton, Wigan, Widnes,
                Runcorn, Chester — same-day attendance across the M62 corridor.
              </p>
              <span className="inline-flex items-center text-amber-400 text-sm font-semibold">
                View all UK locations
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>
          </div>

          <p className="text-center text-gray-400 text-sm leading-relaxed max-w-4xl mx-auto">
            Also serving Leeds
            , Birmingham
            , London
            , Bristol, Glasgow and Edinburgh — UK-wide coverage for tower crane
            contracts and complex lifting operations.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-950 construction-pattern">
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeader
            align="left"
            eyebrow="Lift Planning Services"
            title="LOLER Compliant Lift Plans"
            description="Professional lift planning services from a CPCS Appointed Person. Lift plans for excavators, telehandlers, lorry loaders, mobile cranes, tower cranes, and steel erection across the UK."
          />

          <div className="grid md:grid-cols-3 gap-x-10 gap-y-14">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          {/* Lift Plan Types Grid */}
          <div className="mt-20 grid sm:grid-cols-2 md:grid-cols-3 gap-x-10">
            {liftPlanTypes.map((type) => (
              <Link
                key={type.name}
                href={type.href}
                className="flex items-center justify-between gap-4 border-t border-veil/25 py-5 transition group"
              >
                <span className="font-display text-2xl lg:text-[1.7rem] font-semibold text-white group-hover:text-amber-400 transition">
                  {type.name}
                </span>
                <ArrowRight className="w-5 h-5 flex-shrink-0 text-gray-500 group-hover:text-amber-400 group-hover:translate-x-1 transition" />
              </Link>
            ))}
          </div>

          {/* Lift Plan Checking */}
          <div className="mt-24 border-t-2 border-veil pt-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                  For Tier 1 Contractors
                </span>
                <h3 className="font-display text-4xl lg:text-5xl font-semibold leading-none text-white mb-5">
                  Lift Plan Checking Service
                </h3>
                <p className="text-gray-300 mb-6">
                  Independent Appointed Person review of lift plans submitted by subcontractors.
                  Ensure all lifting operations on your site are LOLER compliant before work begins.
                </p>
                <Link
                  href="/services/lift-plan-checking"
                  className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold"
                >
                  Learn more about our checking service
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l border-veil/25 pl-6">
                  <div className="text-5xl lg:text-6xl font-display font-semibold text-white leading-none">24hr</div>
                  <div className="text-gray-400 text-base mt-2">Turnaround</div>
                </div>
                <div className="border-l border-veil/25 pl-6">
                  <div className="text-5xl lg:text-6xl font-display font-semibold text-white leading-none">Expert</div>
                  <div className="text-gray-400 text-base mt-2">AP Review</div>
                </div>
              </div>
            </div>
          </div>

          {/* Lifting Operations Audit */}
          <div className="mt-20 border-t-2 border-veil pt-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                  Compliance Assurance
                </span>
                <h3 className="font-display text-4xl lg:text-5xl font-semibold leading-none text-white mb-5">
                  Lifting Operations Audit
                </h3>
                <p className="text-gray-300 mb-6">
                  Independent assessment of your lifting operations, procedures, and compliance. 
                  Evaluate your systems against LOLER, BS 7121, and industry best practice.
                </p>
                <Link
                  href="/services/lifting-operations-audit"
                  className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold"
                >
                  Learn more about our audit service
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l border-veil/25 pl-6">
                  <div className="text-5xl lg:text-6xl font-display font-semibold text-white leading-none">Site</div>
                  <div className="text-gray-400 text-base mt-2">& Desktop</div>
                </div>
                <div className="border-l border-veil/25 pl-6">
                  <div className="text-5xl lg:text-6xl font-display font-semibold text-white leading-none">Full</div>
                  <div className="text-gray-400 text-base mt-2">Report</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiftDrawingShowcase />
      <OurSoftware compact />

      {/* How We Work — process section (adapted from the Tailwind "Studio" template
          into RMT's dark slate/amber theme). Inline markup, no separate component. */}
      <section className="py-24 bg-slate-900 construction-pattern">
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeader
            align="left"
            eyebrow="How We Work"
            title="From Enquiry to Sign-Off"
            description="Every lift plan follows a structured process built around LOLER 1998 and BS 7121 — so the operation is signed off right, first time."
          />

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {[
              {
                step: '01',
                title: 'Enquiry & Scope',
                body: 'You tell us the load, the equipment, the site and the timescale. We confirm what level of planning the operation needs — from a generic schedule to a fully detailed written plan.',
              },
              {
                step: '02',
                title: 'Site & Load Assessment',
                body: "We work through load weights, centres of gravity, ground bearing conditions, and radius and capacity against the manufacturer's load charts, plus overhead and site-specific hazards.",
              },
              {
                step: '03',
                title: 'Lift Plan Produced',
                body: 'You receive a complete, LOLER-compliant written lift plan: method statement, risk assessment, rigging arrangement, exclusion zones and a clear sequence of operations.',
              },
              {
                step: '04',
                title: 'Independent Check & Sign-Off',
                body: "Every plan is checked against BS 7121 and LOLER by a CPCS Appointed Person and issued ready for sign-off — so it's accepted on site without delay.",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="border-t-2 border-veil pt-6"
              >
                <div className="font-display text-7xl lg:text-8xl font-semibold text-white leading-none mb-6">
                  {item.step}
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-semibold leading-tight text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Lift Planning Matters */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeader
            align="left"
            eyebrow="Why contractors use RMT"
            title="Experience You Can Check"
            description="Proper lift planning is a legal requirement under LOLER 1998. Here is what stands behind every RMT plan."
          />

          {/* Oct 2026: who the visitor will actually deal with, beside the
              facts. RMT is one person; showing him is the point. */}
          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-12 items-start">
            <figure className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="w-44 sm:w-56 lg:w-64 flex-shrink-0 overflow-hidden">
                <Image
                  src="/images/ricky-marsh.webp"
                  alt="Ricky Marsh, CPCS A61 Appointed Person and founder of RMT Solutions"
                  width={896}
                  height={1195}
                  sizes="256px"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="flex flex-col justify-center">
                <span className="block font-display text-4xl lg:text-5xl font-semibold leading-none text-white">
                  Ricky Marsh <span className="text-base font-semibold text-gray-400">CertIOSH MIIRSM</span>
                </span>
                <CredentialChips className="mt-3" />
                <p className="text-gray-300 leading-relaxed mt-4">
                  RMT Solutions is run by Ricky Marsh, with 35 years in UK construction. When you
                  ring, you speak to the Appointed Person who signs off your plan.
                </p>
                <Link href="/about" className="mt-4 inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold">
                  About Ricky
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
          <p className="mt-14">
            <Link href="/why-rmt-solutions" className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold">
              Why clients choose an independent lift planning consultant
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="on-ink py-24 sm:py-32 bg-slate-950">
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                Our Work
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                Lift Planning Case Studies
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="mt-6 md:mt-0 inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold"
            >
              View all case studies
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-14">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.title} {...study} />
            ))}
          </div>
        </div>
      </section>

      {/* Homepage FAQ — visible.
          Fix #2 / #7, Jul 2026 SEO review. Rendered from faqJsonLd so the
          structured data emitted in the <head> and the copy on the page can
          never drift apart. Before this existed the page emitted FAQPage
          markup for content that was not on the page at all. */}
      <section className="py-24 bg-slate-950 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Common Questions
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
              Lift planning FAQs
            </h2>
          </div>
          <div className="space-y-4">
            {faqJsonLd.mainEntity.map((item) => (
              <div
                key={item.name}
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 sm:p-7"
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-3">
                  {item.name}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="on-ink py-28 sm:py-36 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            Need a Lift Plan?
          </h2>
          <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
            Contact us today for a quote. LOLER compliant lift plans from a CPCS Appointed Person
            with 35 years experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Request a Quote
            </Link>
            <a
              href="tel:+447803808093"
              className="btn-secondary flex items-center justify-center gap-2"
              aria-label="Call RMT Solutions on 07803 808093"
            >
              <Phone className="w-5 h-5" />
              Call 07803 808093
            </a>
          </div>
          <p className="text-gray-400 mt-6 text-sm">
            Or email{' '}
            <a href="mailto:ricky@rmtsolutions.co.uk" className="text-amber-400 hover:text-amber-300 underline">
              ricky@rmtsolutions.co.uk
            </a>
          </p>
          <p className="text-gray-400 mt-6 text-sm">
            Based in Warrington, Cheshire • Serving clients across the UK
          </p>
        </div>
      </section>
    </>
  )
}
