import Link from 'next/link'
import GatedDownload from '@/components/GatedDownload'
import { FileText, AlertTriangle, HelpCircle, BookOpen, Scale, Users, ArrowRight, Download, PlayCircle, Calculator } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import WrittenForYou from '@/components/WrittenForYou'

export const metadata = {
  // Fix #6, Jul 2026 SEO review: title and H1 were targeting different terms
  // ("free lift plan templates" vs "LOLER guidance"). Aligned, and the
  // description now mentions the permit-to-lift form as well.
  title: 'Free Lift Plan Templates (Word) UK | 8 Downloads',
  description: 'Free downloadable lift plan templates, permit to lift forms, risk assessments and UK LOLER guidance for telehandlers, excavators and lorry loaders.',
  alternates: {
    canonical: 'https://www.rmtsafetysolutions.com/resources',
  },
  openGraph: {
    title: 'Free Lift Plan Templates & UK LOLER Guidance',
    description: 'Free downloadable lift plan templates, risk assessments and UK LOLER guidance.',
    url: 'https://www.rmtsafetysolutions.com/resources',
    images: ['/images/og-lift-planning.jpg'],
    siteName: 'RMT Solutions - The Complete Lift Plan Company',
  },
}

export default function ResourcesPage() {
  const resources = [
    {
      icon: Scale,
      category: 'Costs',
      title: 'How Much Does a Lift Plan Cost?',
      description: 'UK lift plan prices explained with real numbers — £200 + VAT for remote plans, site-visit pricing for mobile and tower cranes, and what drives the price.',
      readTime: '8 min read',
      slug: 'lift-plan-cost-uk',
    },
    {
      icon: FileText,
      category: 'Guide',
      title: 'What is a Lift Plan? The Complete Guide',
      description: 'What a lift plan contains, when one is required under LOLER, who can write one, and how to get it right first time.',
      readTime: '10 min read',
      slug: 'what-is-a-lift-plan',
    },
    {
      icon: HelpCircle,
      category: 'Planning',
      title: 'When Do You Need a Lift Plan?',
      description: 'When a lift plan is legally required, what triggers LOLER compliance, and how to ensure your lifting operations are properly planned.',
      readTime: '6 min read',
      slug: 'when-do-you-need-lift-plan',
    },
    {
      icon: Users,
      category: 'Roles',
      title: 'CPCS A61 Appointed Person Guide',
      description: 'The A61 Appointed Person card for lifting operations: what red and blue mean, and how to check one before a lift.',
      readTime: '9 min read',
      slug: 'cpcs-appointed-person-guide',
    },
    {
      icon: AlertTriangle,
      category: 'Safety',
      title: 'Common Lift Planning Mistakes',
      description: 'The most common lift planning mistakes UK contractors make and how to avoid them. Expert advice on LOLER compliance and safety.',
      readTime: '10 min read',
      slug: 'common-lift-planning-mistakes',
    },
    {
      icon: Scale,
      category: 'Compliance',
      title: 'Lift Plan Checking: Why Plans Get Rejected',
      description: 'What actually gets checked during a lift plan review, common rejection reasons, and how to get your plans approved first time.',
      readTime: '12 min read',
      slug: 'lift-plan-checking-what-gets-checked-and-why-plans-get-rejected',
    },
    {
      icon: BookOpen,
      category: 'Equipment',
      title: 'Excavator Lift Plans: Complete Guide',
      description: 'Complete guide to excavator lift plans under LOLER 1998. When a plan is needed, requirements, and compliance.',
      readTime: '8 min read',
      slug: 'excavator-lift-plans-complete-guide',
    },
  ]

  // FAQ JSON-LD — emits structured data for the FAQs below, so they can
  // surface as rich results in Google. The `faqs` array is the single
  // source of truth; the schema mirrors it.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [],
  }

  const faqs = [
    {
      question: 'What is a LOLER compliant lift plan?',
      answer: 'A LOLER compliant lift plan is a documented safe system of work that meets the requirements of the Lifting Operations and Lifting Equipment Regulations 1998. It must include risk assessment, method statement, load calculations, equipment selection, and site layout drawings.',
    },
    {
      question: 'When do I need an Appointed Person?',
      answer: 'An Appointed Person is required when lifting operations involve risk of the load striking a person, specialist knowledge is needed, mobile cranes are used, tandem lifts are required, or lifts occur near power lines or other hazards.',
    },
    {
      question: 'What qualifications does an Appointed Person need?',
      answer: 'There is no specific legal qualification requirement, but the person must be competent. In practice, most clients require CPCS A61 Appointed Person certification as evidence of competence.',
    },
    {
      question: 'How long does it take to produce a lift plan?',
      answer: 'Standard lift plans for excavators, telehandlers, and lorry loaders can be delivered within 24-48 hours. Mobile crane lift plans requiring site visits typically take 3-5 working days.',
    },
    {
      question: 'Do you cover the whole of the UK?',
      answer: 'Yes. We provide lift planning services to contractors across the entire UK. Remote services are available for standard equipment, with site visits included for mobile crane operations.',
    },
  ]

  // Populate the FAQ schema from the same source of truth as the on-page
  // FAQ block, so they cannot drift apart.
  faqJsonLd.mainEntity = faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  }))

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rmtsafetysolutions.com' },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.rmtsafetysolutions.com/resources' },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <div className="absolute inset-0 construction-pattern" />
          <div className="absolute inset-0 grid-bg" />
        </div>
        <div className="hero-overlay absolute inset-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Resources
            </span>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-white mb-6">
              LOLER Guidance & <span className="gradient-text">Resources</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Free guidance on lift planning, LOLER compliance, and lifting operations in the UK.
            </p>
            {/* Oct 2026 Search Console review: this hub ranks for buying
                searches ("lifting plan" 4.4, "mobile crane lift plan" 9.2)
                but only linked the service pages from deep in the body, so
                Google sent those searches here instead of to the pages that
                take the enquiry. One line, above the fold, to every
                machine-specific service page. */}
            <p className="text-gray-300 leading-relaxed mt-6">
              Rather have it written for you? Get a{' '}
              <Link href="/services/lift-plans" className="text-amber-400 hover:text-amber-300 underline">lift plan</Link>{' '}
              from a CPCS A61 Appointed Person from £200 + VAT — for a{' '}
              <Link href="/services/telehandler-lift-plans" className="text-amber-400 hover:text-amber-300 underline">telehandler</Link>,{' '}
              <Link href="/services/forklift-lift-plans" className="text-amber-400 hover:text-amber-300 underline">forklift</Link>,{' '}
              <Link href="/services/lorry-loader-lift-plans" className="text-amber-400 hover:text-amber-300 underline">lorry loader (HIAB)</Link>,{' '}
              <Link href="/services/mobile-crane-lift-plans" className="text-amber-400 hover:text-amber-300 underline">mobile crane</Link>{' '}
              or{' '}
              <Link href="/services/excavator-lift-plans" className="text-amber-400 hover:text-amber-300 underline">excavator</Link>
              , or{' '}
              <Link href="/services/appointed-person" className="text-amber-400 hover:text-amber-300 underline">hire an Appointed Person</Link>{' '}
              for the whole job.
            </p>
          </div>
        </div>
      </section>

      {/* Free Templates — surfaces the actual template download pages
          referenced in the title and meta description. Without this block
          the resources page promises "free downloadable lift plan templates"
          but only links to blog articles, which is exactly what the SEO
          audit flagged. */}
      <section className="py-20 bg-slate-950 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Free Downloads
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Free Lift Plan Templates
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Downloadable LOLER and BS 7121 compliant lift plan templates
              (also called lifting plan templates) for the equipment we plan
              most often. Each lift plan template ships with an example
              completion, a risk-assessment skeleton and a guidance
              walkthrough from a CPCS Appointed Person.
            </p>
          </div>

          <WrittenForYou wide quote="/services/lift-plans#quote" className="max-w-6xl mx-auto mb-10" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* First card on purpose: somebody who does not yet know which
                template they need has to pick one from this grid, and this is
                the only thing on the page that answers that for them. */}
            <Link
              href="/resources/lift-plan-decision-tool"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <HelpCircle className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Do I Need a Lift Plan?
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                A free decision tool. Answer three questions and it tells you
                whether the operation is a basic, standard or complex lift under
                LOLER 1998 and BS 7121-1, and what each one requires. No
                sign-up, nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Start the tool
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/outrigger-mat-calculator"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Calculator className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Outrigger Mat Calculator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Maximum outrigger load, the minimum bearing area and the
                pressure under your mat, following the Temporary Works Forum
                method. Free, nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Open the calculator
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/sling-angle-calculator"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Calculator className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Sling Angle Calculator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Leg angle, mode factor and the minimum WLL each leg needs for
                1 to 4-leg slings, the way UK slings are rated and tagged.
                Free, nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Open the calculator
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/excavator-lift-capacity-calculator"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Calculator className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Excavator Lift Calculator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Gross load with the quick hitch and accessories, utilisation
                of the maker&apos;s chart and the heaviest load you can lift.
                Free, nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Open the calculator
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/load-weight-calculator"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Calculator className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Steel &amp; Concrete Weight Calculator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                The weight of beams, columns, hollow sections, plate and
                concrete, added up into the weight of the lift. Free,
                nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Open the calculator
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/crane-wind-speed-calculator"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Calculator className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Crane Wind Speed Calculator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                The reduced maximum wind speed for cladding panels and other
                large-area loads, from the crane&apos;s load chart. Free,
                nothing stored.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Open the calculator
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Generic Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                One LOLER 1998 and BS 7121 aligned lift plan template for any
                equipment type. Fifteen sections from lift categorisation and
                capacity verification to a signed briefing record. Editable
                Word format.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/lift-plan-drawing-examples"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lift Plan Drawing Examples
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Example elevations, exclusion zone plans, rigging drawings and
                3D views for mobile cranes, excavators, steel erection, lorry
                loaders and telehandlers, with downloadable PDF sets.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                View drawing examples
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/lift-plan-videos"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <PlayCircle className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lift Plan Videos
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Short 3D videos made from RMT lift plan drawings: a mobile
                crane lift and an excavator lowering a manhole ring, with the
                duty and utilisation for each.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Watch the videos
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/mobile-crane-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Mobile Crane Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                BS 7121-1 and -3 aligned mobile crane lift plan template with
                outrigger loading, ground bearing, duty chart verification and
                slew clearance sections. Editable Word format.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/gc14-lift-plan-template"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <FileText className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                GC14 Lift Plan Form Explained
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                What the CITB GC14 form is, section-by-section completion
                guidance from a CPCS A61 Appointed Person, and a free editable
                Word alternative with no signup.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Read the guide
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/excavator-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Excavator Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                LOLER and ISO 10567 compliant excavator lift plan template
                with worked example, capacity check and exclusion zone layout.
                Suitable for 180° and 360° machines.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/excavator-rci-guide"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Excavator RCI Requirements
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                What UK law requires for excavator lifting, the three tiers of
                device (overload warning, RCI, RCL) and what to specify for
                lifts over 1 tonne. Free reference note.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Read the reference
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/excavator-safety-devices"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Excavator Safety Devices Explained
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                A plain-English guide to every excavator safety device, from
                RCI and check valves to ROPS, FOPS and proximity systems. Free
                to download and share.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Read the guide
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/telehandler-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Telehandler Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                LOLER compliant telehandler lift plan template for suspended
                loads, work platforms and specialist attachments. Includes
                A77C-aligned competence record fields.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/forklift-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Forklift Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Free Word lift plan template for counterbalance and rough-terrain
                forklifts: capacity at the real load centre, floor and route
                checks, vehicle loading and fork-mounted jibs.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/lorry-loader-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lorry Loader Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Universal HIAB / loader crane lift plan template aligned with
                BS 7121-4, LOLER 1998 and the ALLMI Code of Practice. Scales
                from Basic to Complex, with a 5×5 risk register pre-populated.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <Link
              href="/resources/overhead-gantry-crane-lift-plan-templates"
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Overhead &amp; Gantry Crane Lift Plan Template
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                BS 7121-7, BS 7121-1 and LOLER 1998 compliant template for
                overhead travelling (EOT), gantry, bridge and jib cranes.
                Covers 11 sections from categorisation to authorisation, with
                travel route, exclusion zones and loads-over-people fields.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download template
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            {/* Printable site assets (Aug 2026 GSC review). Distinct from the
                editable Word templates above: these are finished A4 PDFs meant
                for the site cabin wall. They exist because the pages promising
                a FILE run 3-12% CTR while the pages promising an explanation
                run 0.3-0.8% — an AI Overview can answer a question but cannot
                hand anyone a printable. Surfaced here as well as in-article so
                the hub picks up the download intent directly. */}
            <a
              href="/downloads/lift-plan-decision-flowchart.pdf"
              download
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Lift Plan Decision Flowchart
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                One printable A4 page that answers &ldquo;do we need a lift plan
                for this?&rdquo; — the LOLER Reg. 8 starting point, the ten
                BS 7121-1 complex-lift triggers, and the basic / standard /
                complex outcome. Free, no sign-up.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download PDF
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </a>

            <a
              href="/downloads/appointed-person-duties-checklist.pdf"
              download
              className="group bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-8 transition"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center mb-5">
                <Download className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-400 transition mb-3">
                Appointed Person Duties Checklist
              </h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Every duty BS 7121-1:2016 places on the Appointed Person, as 27
                tick-boxes across six stages — establishing the operation,
                selecting equipment, assessing the site, appointing the team,
                issuing the plan, and the day itself.
              </p>
              <span className="inline-flex items-center text-amber-400 font-semibold">
                Download PDF
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
              </span>
            </a>
          </div>

        </div>
      </section>

      {/* Understanding lift planning — long-form guide content. Added so
          the resources page carries substantive body copy rather than
          just template cards and link tiles. Internal links point to
          service pages, location pages and the underlying blog guides,
          which is what gives this section topical authority. */}
      <section className="py-24 bg-slate-900 border-b border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-content text-gray-300 leading-relaxed space-y-6">
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase block">
              Background
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Understanding LOLER, BS 7121 and how lift plans actually get written
            </h2>

            <p>
              Every lifting operation on a UK construction site has to be planned by a <strong>competent person</strong>, supervised by a <strong>competent person</strong>, and carried out under <strong>appropriate supervision</strong>. Those three phrases come straight out of Regulation 8 of the Lifting Operations and Lifting Equipment Regulations 1998 (LOLER), and they are the legal anchor for everything we do. The lift plan itself is the document that proves the planning was carried out properly — without it, you have a lifting operation that breaches LOLER 8 even if the lift goes off without incident.
            </p>

            <p>
              In practice, BS 7121 — the British Standard for the safe use of cranes — is what most of the industry treats as the working interpretation of LOLER. Part 1 sets out the general principles. Part 2 deals with inspection and maintenance. Part 3 covers mobile cranes. Part 5 covers tower cranes. Part 4 covers lorry loaders (the kit you will see on a HIAB). If you are lifting with an excavator, you are also in the territory of ISO 10567 — the international standard for hydraulic excavator lift capacities — and that is where the 75% / 87% / 66% derating rules come from depending on whether you are lifting over the side, over the front, or with outriggers down.
            </p>

            <h3 className="font-display text-2xl font-bold text-white pt-4">
              What a competent lift plan actually contains
            </h3>

            <p>
              A LOLER-compliant lift plan is not a one-page risk assessment. The plans we produce on every <Link href="/services/lift-plans" className="text-amber-400 hover:text-amber-300 underline">lift plan writing</Link> job include load chart verification with documented capacity margin, ground bearing pressure calculations against site investigation data, exclusion zone and slew geometry drawn to scale, a method statement that anyone on site can follow, a briefing pack for the lift supervisor, and a competency record for everyone involved in the operation. If any one of those is missing, the plan will be rejected at <Link href="/services/lift-plan-checking" className="text-amber-400 hover:text-amber-300 underline">lift plan checking</Link> — and rightly so.
            </p>

            <p>
              The single most common reason plans fail an independent review is that the load chart capacity has not been verified against the actual configuration on the day. A 50t crane on full outriggers at 12m radius does not lift 50t — it lifts whatever the manufacturer's load chart says for that specific configuration, and the lift plan has to show that calculation. The second most common failure mode is ground bearing pressure being assumed rather than calculated against site SI data. The third is exclusion zones drawn around the crane base instead of around the swept volume of the load.
            </p>

            <h3 className="font-display text-2xl font-bold text-white pt-4">
              When you need a CPCS Appointed Person
            </h3>

            <p>
              Strictly speaking, LOLER does not require a CPCS qualification — it requires competence. In practice, most principal contractors and most lifting equipment hire companies will only accept a lift plan signed by a <strong>CPCS A61 Appointed Person</strong>, because the A61 card is the recognised industry evidence that the person who wrote the plan has the underpinning knowledge to do so. If you are running a multi-year project with a tower crane in the ground, you will need an Appointed Person under contract — that is what our <Link href="/services/tower-crane" className="text-amber-400 hover:text-amber-300 underline">tower crane appointed person contracts</Link> cover. For one-off lifts with a mobile crane or excavator, you can engage an Appointed Person on a per-plan basis. Either way, the AP carries the planning duty under Regulation 8.
            </p>

            <h3 className="font-display text-2xl font-bold text-white pt-4">
              Remote planning, site attendance, and how it works in practice
            </h3>

            <p>
              Most of the lift planning work itself is desk-based. Capacity verification, ground bearing pressure calculations, exclusion zone geometry, and method statement drafting can all be produced remotely from drawings, the load schedule, and site investigation data. That is why we are able to turn standard plans around in 24–48 hours and keep fees competitive. Site attendance is scheduled around the work that genuinely needs it — pre-lift surveys for tandem or complex picks, exclusion zone walkthroughs, critical-lift briefings, and 8-weekly compliance audits on long-running contracts.
            </p>

            <p>
              Travel time from our Warrington base ranges from 35 minutes to <Link href="/locations/manchester" className="text-amber-400 hover:text-amber-300 underline">Manchester</Link> to about 4 hours to Edinburgh. Same-day site attendance is practical across the North West and feasible into the Midlands; further afield we plan visits 48–72 hours ahead. The plans themselves are written to the same standard regardless of where the site is — what varies by region is local context (oversail agreements, listed building constraints, access routes, which crane hire firms operate in the area), not the compliance baseline.
            </p>

            <p>
              The guides below go deeper on individual topics — what triggers a LOLER lift plan, what gets checked during an independent review, the most common mistakes contractors make on real projects, and how planning differs between excavators, telehandlers, mobile cranes and lorry loaders. If you have a project coming up and need to talk through what the planning looks like, the fastest route is to call <a href="tel:+447803808093" className="text-amber-400 hover:text-amber-300 underline">07803 808093</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Articles & Guides"
            title="Lift Planning Resources"
            description="Practical guidance to help you understand lift planning requirements"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource) => (
              <Link
                key={resource.slug}
                href={`/blog/${resource.slug}`}
                className="group block"
              >
                <article className="h-full bg-gradient-to-b from-slate-800/50 to-slate-900/50 rounded-3xl p-8 border border-slate-700/50 card-hover">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl flex items-center justify-center">
                      <resource.icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <span className="text-gray-500 text-sm">{resource.readTime}</span>
                  </div>
                  <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase">
                    {resource.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-2 mb-3 group-hover:text-amber-400 transition">
                    {resource.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">{resource.description}</p>
                  <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold group-hover:gap-3 transition-all">
                    <span>Read article</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold transition"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Common questions about lift planning and LOLER compliance"
          />

          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50"
              >
                <h3 className="font-display text-lg font-bold text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gated asset (Jul 2026) — the free templates above stay ungated because
          they earn the rankings and links that make this page work. This gates a
          different, higher-value asset instead, so the section finally captures
          something. See components/GatedDownload.js for the reasoning. */}
      <section className="py-16 bg-slate-900 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <GatedDownload />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Need Help With Lift Planning?
          </h2>
          <p className="text-gray-400 text-xl mb-10">
            Contact us for professional lift planning support from a CPCS Appointed Person.
          </p>
          <Link href="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}
