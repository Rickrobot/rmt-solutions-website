import Image from 'next/image'
import Link from 'next/link'
import { Clock, ShieldCheck, FileCheck, PhoneCall, CheckCircle2, X, AlertTriangle, RefreshCw, ArrowRight } from 'lucide-react'
import InlineQuoteForm from '@/components/InlineQuoteForm'
import { TRADES, TRADE_SLUGS } from './trades'

export const metadata = {
  // Oct 2026: "lifting method statement" (a priority search, slipped from 5.5
  // to 8.5) was going to /blog/lifting-method-statements-rams-guide. The title
  // now opens with the phrase and the page has a section answering it; the
  // description was 213 characters and is now inside Google's ~155.
  title: { absolute: 'Lifting Method Statements & RAMS Writing UK | 24–48hr' },
  description:
    'Lifting method statements and RAMS for every trade, written to pass principal contractor review by a Health and Safety Diploma, CertIOSH consultant. 24–48hr.',
  keywords:
    'method statement writing service, RAMS writing service, risk assessment method statement, RAMS rejected, why RAMS get rejected, bespoke method statement UK, construction RAMS, method statement rewrite, RAMS resubmission, principal contractor RAMS approval, site specific RAMS, CDM 2015 method statement',
  alternates: {
    canonical: 'https://www.rmtsafetysolutions.com/services/method-statements-rams',
  },
  openGraph: {
    title: 'Lifting Method Statements & RAMS Writing UK | 24–48hr',
    description:
      'Bespoke method statements and risk assessments written to pass principal contractor review. Rejection recovery a speciality. 24-48hr turnaround.',
    url: 'https://www.rmtsafetysolutions.com/services/method-statements-rams',
    images: ['/images/og-lift-planning.jpg'],
    siteName: 'RMT Solutions - The Complete Lift Plan Company',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Method Statement & Risk Assessment (RAMS) Writing',
  provider: {
    '@type': 'LocalBusiness',
    name: 'RMT Solutions',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Warrington',
      addressRegion: 'Cheshire',
      addressCountry: 'UK',
    },
    telephone: '+447803808093',
    url: 'https://www.rmtsafetysolutions.com',
  },
  description:
    'Bespoke construction method statements and risk assessments written to pass principal contractor review. Specialist in rejection recovery — rewriting RAMS that have been returned by the main contractor. Every document quality assured against an 18-point compliance standard by a Health and Safety Diploma, CertIOSH consultant with 35 years in UK construction.',
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  serviceType: 'Method Statement and Risk Assessment Writing',
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceCurrency: 'GBP',
    description:
      'Rejection review with written findings, full bespoke rewrite, or new RAMS written from scratch. Resubmission support included until accepted.',
  },
  // Machine-readable statement of trade breadth. Without this the only signal
  // that the service is not lifting-only is the visible copy — and the rest of
  // the domain points hard at lifting.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Method statement and risk assessment writing by trade',
    itemListElement: TRADE_SLUGS.map((slug) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${TRADES[slug].name} Method Statement & Risk Assessment Writing`,
        url: `https://www.rmtsafetysolutions.com/services/method-statements-rams/${slug}`,
      },
    })),
  },
}

// Single source of truth for this page's FAQs — rendered on the page AND
// used to build the FAQPage JSON-LD below. Add questions here only.
// (See the note on app/services/lift-plan-checking/page.js — visible FAQs and
// JSON-LD must not drift apart, so the schema is derived from this array.)
const PAGE_FAQS = [
  {
    q: 'Why do RAMS get rejected by principal contractors?',
    a: 'The most common reason by far is that the document is generic — written for the trade rather than for the site. Principal contractors reject RAMS for: no site-specific hazards (the actual access, services, neighbours and interfaces on that job), a method statement whose sequence does not match how the work will really be done, risk assessments with generic controls and no residual risk rating, missing or out-of-date competencies and training records, no COSHH assessment where substances are used, no reference to the principal contractor’s own site rules or construction phase plan, missing emergency and rescue arrangements, and unsigned or undated documents with no revision control. A document can look professional and still fail every one of those tests.',
  },
  {
    q: 'My RAMS has been rejected twice — can you fix it?',
    a: 'Yes, that is the core of this service. Send the document you submitted and the rejection comments you were given. We identify why it failed, rewrite it properly against the site information, and issue a version built to be accepted. If the principal contractor comes back with further comments, we address them at no extra charge until the document is accepted.',
  },
  {
    q: 'How quickly can you turn a rejected RAMS around?',
    a: 'Standard turnaround is 24 to 48 working hours from receipt of the document, the rejection comments and the site information. Where work is already stood down and labour is waiting, call 07803 808093 rather than emailing — same-day turnaround is often possible where the information is available.',
  },
  {
    q: 'What is the difference between a risk assessment and a method statement?',
    a: 'A risk assessment identifies the hazards in an activity, who might be harmed, and the control measures that reduce the risk to an acceptable level. A method statement sets out, step by step, how the work will actually be carried out safely — sequence, plant, personnel, supervision and emergency arrangements. Together they are usually called RAMS. A principal contractor expects the two to be consistent: controls identified in the risk assessment must appear in the method, and the method must not introduce activities the risk assessment never considered.',
  },
  {
    q: 'How is this different from a RAMS template or an AI RAMS generator?',
    a: 'Templates and AI tools produce a generic document quickly, which is exactly what principal contractors are rejecting in growing numbers. They cannot see your site, your access constraints, your interfaces with other trades, or the main contractor’s own standing rules. This service produces a site-specific document written from your actual job information, then quality assured against the same 18-point compliance standard used when reviewing submissions on behalf of tier 1 contractors.',
  },
  {
    q: 'What information do you need to write a RAMS?',
    a: 'The scope of works, the site address and programme dates, the plant and equipment being used, the substances involved if any, the number and competency of operatives, any drawings or site layout information you hold, and the principal contractor’s site rules or construction phase plan if you have been issued with them. If a document has already been rejected, also send the rejection comments. Where information is missing we will tell you what we need rather than making an assumption and hoping it passes.',
  },
  {
    q: 'Do you write RAMS for trades other than lifting?',
    a: 'Yes. Method statements and risk assessments are written across construction trades and activities — groundworks, demolition and soft strip, steelwork and cladding, roofing, concrete works, mechanical and electrical installation, temporary works, plant operations, working at height, confined spaces and site logistics. Lifting operations are a specialism, not a limit.',
  },
  {
    q: 'Who writes the documents?',
    a: 'Ricky Marsh — Health and Safety Diploma, CertIOSH, MIIRSM, CPCS A61 Appointed Person, with 35 years in UK construction including time as a contracts manager. That reviewing-side experience is the point: these documents are written by someone who has spent years on the other side of the desk deciding whether submissions were good enough.',
  },
  {
    q: 'Will you deal with the principal contractor directly?',
    a: 'If you want us to, yes. Where a document has bounced more than once it is often quicker for us to speak to the reviewer directly, establish exactly what they need to see, and close it out. Many subcontractors prefer this — it removes the back-and-forth and gets the job moving.',
  },
  {
    q: 'Can you review our RAMS before we submit it?',
    a: 'Yes, and it is usually the cheapest option. A pre-submission review returns written findings against the 18-point standard so you can correct problems in private rather than having the document bounced back through the site team. It protects your standing with the main contractor, which matters on the next job as much as this one.',
  },
  {
    q: 'How much does a bespoke RAMS cost?',
    a: 'It depends on the complexity of the activity and how much information already exists. A pre-submission review with written findings is the lowest cost option; a full bespoke rewrite of a rejected document sits above that; a complete RAMS written from scratch for a complex or high-risk activity is quoted individually. Every quote is fixed-price and agreed before work starts — no hourly surprises. Call 07803 808093 or send the scope for a same-day quote.',
  },
  {
    q: 'Do you provide RAMS review for principal contractors as well?',
    a: 'Yes. The same 18-point standard is applied on the reviewing side for main contractors receiving subcontractor submissions — the direct equivalent of our lift plan checking service, applied to the wider RAMS package. To avoid any conflict, we do not write documents for subcontractors on projects where we hold the reviewing role.',
  },
  {
    q: 'Is a method statement a legal requirement?',
    a: 'The Management of Health and Safety at Work Regulations 1999 require a suitable and sufficient risk assessment, and CDM 2015 requires contractors to plan, manage and monitor their work so it is carried out without risks to health and safety. A written method statement is the normal way of demonstrating that for construction work, and principal contractors require one as a condition of access under their CDM duties. In practice, no accepted RAMS means no start on site.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PAGE_FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rmtsafetysolutions.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.rmtsafetysolutions.com/services' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Method Statements & Risk Assessments',
      item: 'https://www.rmtsafetysolutions.com/services/method-statements-rams',
    },
  ],
}

export default function MethodStatementsRamsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/services/lift-planning-site-desk-review-uk.webp"
            alt="Construction safety consultant reviewing method statement and risk assessment documentation on site"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <p className="text-amber-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Health and Safety Diploma · CertIOSH · 35 Years UK Construction
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Method Statements &amp; Risk Assessments That Get Accepted
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mb-8">
            Bespoke RAMS written for your site, not pulled from a template. If the principal
            contractor has already rejected yours, send it over with their comments — rewriting
            rejected documents and getting them through is what this service is built for.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full border border-white/20">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-sm">24&ndash;48hr turnaround</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full border border-white/20">
              <RefreshCw className="w-4 h-4 text-amber-400" />
              <span className="text-sm">Resubmission included until accepted</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full border border-white/20">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className="text-sm">18-point compliance standard</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Send Us Your Rejected RAMS
            </Link>
            <a
              href="tel:+447803808093"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              07803 808093
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-slate-900 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-white">35+</div>
              <div className="text-sm text-gray-400">Years of construction experience</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">Diploma</div>
              <div className="text-sm text-gray-400">Health and Safety · CertIOSH · MIIRSM</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">Tier 1</div>
              <div className="text-sm text-gray-400">Trusted to review submissions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">UK-wide</div>
              <div className="text-sm text-gray-400">Documents produced remotely</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why RAMS get rejected — primary search target */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            Why RAMS get rejected by principal contractors
          </h2>
          <div className="prose prose-lg max-w-none text-gray-400 mb-8">
            <p>
              Almost every rejected RAMS fails for the same underlying reason: the document
              describes the <em>trade</em>, not the <em>job</em>. It could have been submitted on
              any site in the country, and the reviewer can tell within a page.
            </p>
            <p>
              That problem is getting worse, not better. Template packs and AI RAMS generators
              produce documents quickly and cheaply, and they read plausibly — but they cannot see
              your access constraints, your interfaces with other trades, the services in the
              ground, or the principal contractor&apos;s own standing rules. Site teams are
              receiving more of these every month, and rejecting more of them.
            </p>
            <p>These are the findings that come up again and again on the reviewing side:</p>
          </div>

          <div className="bg-rose-500/10 border border-rose-500/30 p-8 rounded-xl mb-8">
            <h3 className="text-xl font-semibold text-rose-200 mb-4">Common reasons for rejection</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Generic content with no site-specific hazards identified',
                'Method sequence does not reflect how the work will actually be done',
                'Controls in the risk assessment missing from the method statement',
                'No residual risk rating after controls applied',
                'Competencies, cards and training records missing or expired',
                'No COSHH assessment where substances are used',
                'Emergency and rescue arrangements absent or generic',
                "No reference to the principal contractor's site rules or phase plan",
                'Plant and equipment listed without inspection or certification evidence',
                'Unsigned, undated, or no revision control on the document',
                'Interfaces with other trades and site logistics not addressed',
                'Named supervisor and lines of responsibility unclear',
              ].map((problem) => (
                <div key={problem} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span className="text-rose-200">{problem}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/10 border-l-4 border-amber-400 p-6 rounded-r-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-gray-100">
                <strong>The cost of a rejection is rarely the document.</strong> It is the labour
                standing down, the programme slipping, and the main contractor forming a view about
                whether you are worth engaging next time. Getting it right at the second attempt
                matters more than the fee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lifting method statements (Oct 2026). "lifting method statement" is a
          priority search for this page; it had slipped from 5.5 to 8.5 with
          Google showing the blog guide instead. This answers it directly and
          ties the method statement to the lift plan, which is the point a
          principal contractor's reviewer checks first. */}
      <section className="py-16 bg-slate-900 border-b border-slate-800" aria-labelledby="lifting-method-statements">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 id="lifting-method-statements" className="text-3xl font-bold text-white mb-6">
              Lifting method statements
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                A lifting method statement sets out, step by step, how a lift will be carried out
                safely on your site: the sequence, the machine and lifting accessories, who does
                what, and what happens if the lift has to stop. LOLER 1998 requires every lifting
                operation to be properly planned by a competent person, and the method statement
                is how that plan is briefed to the people doing the lift.
              </p>
              <p>
                One of the commonest reasons lifting RAMS come back is a method statement that does
                not match the lift plan drawing. Because RMT Solutions is run by a CPCS A61 Appointed
                Person, the <Link href="/services/lift-plans" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">lift plan</Link>{' '}
                and the lifting method statement are written together, so they agree.
              </p>
              <p className="text-base text-gray-400">
                For the background, see our{' '}
                <Link href="/blog/lifting-method-statements-rams-guide" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
                  guide to lifting method statements and RAMS
                </Link>.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8">
            <h3 className="text-xl font-semibold text-white mb-4">What a lifting method statement covers</h3>
            <ul className="space-y-3">
              {[
                'The sequence of the lift, from setting up to making safe',
                'The machine, its configuration and the lifting accessories, with their WLLs',
                'Roles and competence: Appointed Person, lift supervisor, operator, slinger/signaller',
                'Exclusion zones and how the public and other trades are kept clear',
                'How the team communicates during the lift',
                'Weather and wind limits, and when the lift stops',
                'Emergency and rescue arrangements',
                'Cross-references to the lift plan drawing and ground bearing assessment',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The 18-point standard */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Written to the standard used to review them
          </h2>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl">
            Every document produced here is quality assured against the same 18-point compliance
            standard applied when reviewing submissions on behalf of principal contractors. That is
            the difference between a document that reads well and a document that clears review —
            it is written by someone who has spent years deciding whether submissions were good
            enough.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Site specificity',
                items: [
                  'Actual site address, programme dates and working hours',
                  'Access, egress and delivery routes as they exist on that job',
                  'Buried and overhead services identified and addressed',
                  'Interfaces with other trades and site logistics',
                  'Neighbouring occupiers, boundaries and public interface',
                ],
              },
              {
                title: 'Regulatory compliance',
                items: [
                  'CDM 2015 contractor duties addressed',
                  'MHSWR 1999 suitable and sufficient risk assessment',
                  'Activity-specific regulations applied (LOLER, WAH, COSHH, PUWER)',
                  'Principal contractor site rules and phase plan referenced',
                  'Statutory inspection and certification evidence cited',
                ],
              },
              {
                title: 'Risk assessment quality',
                items: [
                  'All foreseeable hazards identified for the actual activity',
                  'Controls proportionate, workable and specific',
                  'Initial and residual risk ratings shown',
                  'Vulnerable persons and third parties considered',
                  'Stop-work triggers and weather limits stated',
                ],
              },
              {
                title: 'Method workability',
                items: [
                  'Step-by-step sequence that matches how work is really done',
                  'Every control from the risk assessment carried into the method',
                  'Plant, equipment and materials specified with certification',
                  'Named supervision and clear lines of responsibility',
                  'Emergency, rescue and first aid arrangements',
                  'Signed, dated and under revision control',
                ],
              },
            ].map((section) => (
              <div key={section.title} className="bg-slate-800/40 p-8 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold text-white mb-4">{section.title}</h3>
                <ul className="space-y-3 text-gray-400">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three ways in */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Three ways to use this service</h2>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl">
            Every engagement is fixed-price and agreed before work starts. Send the scope and you
            will have a quote the same day.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-2 border-amber-400 p-8 rounded-xl relative bg-amber-50/40">
              <div className="absolute -top-3 left-6 bg-amber-500 text-slate-900 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                Most urgent
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 mt-2">Rejection recovery</h3>
              <p className="text-gray-400 mb-4">
                Your RAMS has been returned by the principal contractor and work cannot start. Send
                the document and their comments — we diagnose why it failed and rewrite it to be
                accepted.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Written diagnosis of every rejection point</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Full rewrite against your site information</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Resubmission support until accepted</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />We can deal with the reviewer directly</li>
              </ul>
            </div>

            <div className="border border-slate-700/50 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">Pre-submission review</h3>
              <p className="text-gray-400 mb-4">
                You have a document but you are not confident it will pass. We review it against the
                18-point standard and return written findings so you can fix it in private.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Lowest-cost option</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Findings you can action yourself</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Protects your standing with the main contractor</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Upgrade to a full rewrite if needed</li>
              </ul>
            </div>

            <div className="border border-slate-700/50 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">Written from scratch</h3>
              <p className="text-gray-400 mb-4">
                No document yet, or the activity is complex, high-risk or unfamiliar. We write the
                full RAMS package from your scope and site information.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Risk assessment and method statement as one package</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />COSHH assessments where substances are used</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Issued in your branding, under revision control</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Lifting operations planned by a CPCS A61 AP</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">How it works — and how fast</h2>
          <p className="text-lg text-slate-300 mb-12 max-w-3xl">
            From a rejected document to an accepted one, typically inside 48 working hours.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Send it over',
                desc: 'Email the rejected document, the reviewer’s comments and whatever site information you hold. If you have nothing yet, send the scope of works.',
                badge: '5-min job',
              },
              {
                step: '2',
                title: 'Diagnosis',
                desc: 'We establish exactly why it failed and what the principal contractor needs to see. If anything is missing we tell you before we start writing.',
                badge: 'Same day',
              },
              {
                step: '3',
                title: 'Written & QA’d',
                desc: 'The document is written site-specific, then run through the full 18-point compliance standard before it leaves us. You receive it ready to submit.',
                badge: '24–48 hrs',
              },
              {
                step: '4',
                title: 'Until accepted',
                desc: 'If further comments come back, we address them. Resubmission support is included in the fee — we are not finished until the document is accepted.',
                badge: 'No extra charge',
              },
            ].map((item) => (
              <div key={item.step} className="relative bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <div className="absolute -top-3 left-6 bg-amber-500 text-slate-900 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
                  Step {item.step}
                </div>
                <h3 className="font-semibold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-slate-300 text-sm mb-4">{item.desc}</p>
                <div className="inline-flex items-center gap-1 text-xs text-amber-400 font-semibold">
                  <Clock className="w-3 h-3" />
                  {item.badge}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-slate-300 italic">
            Work already stood down? Call{' '}
            <a href="tel:+447803808093" className="text-amber-400 hover:text-amber-300 underline">
              07803 808093
            </a>{' '}
            rather than emailing — same-day turnaround is often possible.
          </p>
        </div>
      </section>

      {/* Trades covered */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Trades and activities covered</h2>
          <p className="text-lg text-gray-400 mb-10 max-w-3xl">
            Lifting operations are a specialism, not a limit. Each trade below has its own page
            setting out the activities covered, the hazards the assessment must address, the
            regulations that apply, and the reasons documents in that trade get rejected. If your
            trade is not listed, it is still covered — call and ask.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRADE_SLUGS.map((slug) => {
              const t = TRADES[slug]
              return (
                <Link
                  key={slug}
                  href={`/services/method-statements-rams/${slug}`}
                  className="group block bg-slate-800/40 hover:bg-amber-500/10 border border-slate-700/50 hover:border-amber-400 rounded-xl p-5 transition"
                >
                  <h3 className="font-semibold text-white group-hover:text-amber-700 mb-1">
                    {t.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {t.activities.slice(0, 3).join(' · ')}
                  </p>
                  <span className="inline-flex items-center text-amber-400 font-semibold text-sm">
                    Method statements &amp; RAMS
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              )
            })}
          </div>
          <p className="mt-8 text-gray-300">
            Lifting operations RAMS are produced by a CPCS A61 Appointed Person and can be paired
            with a full{' '}
            <Link href="/services/lift-plans" className="text-amber-400 hover:text-amber-300 underline">
              LOLER compliant lift plan
            </Link>
            . For background see our guide to{' '}
            <Link
              href="/blog/lifting-method-statements-rams-guide"
              className="text-amber-400 hover:text-amber-300 underline"
            >
              lifting method statements and RAMS
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Who uses this */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12">Who uses this service?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-slate-700/50 bg-slate-800/40 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-4">Subcontractors</h3>
              <p className="text-gray-400 mb-4">
                You are good at the work but the paperwork keeps bouncing, and every rejection costs
                you days you cannot recover.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Documents that clear review first time</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Labour on site instead of standing down</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Reputation protected with the main contractor</li>
              </ul>
            </div>

            <div className="border border-slate-700/50 bg-slate-800/40 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-4">Small and growing contractors</h3>
              <p className="text-gray-400 mb-4">
                No in-house health and safety resource, but tier 1 clients expect tier 1 paperwork
                from day one.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Competent-person capability without a salary</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Documents issued in your own branding</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Credibility on PQQs and prequalification</li>
              </ul>
            </div>

            <div className="border border-slate-700/50 bg-slate-800/40 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-4">Principal contractors</h3>
              <p className="text-gray-400 mb-4">
                Drowning in subcontractor submissions of wildly varying quality, and needing a
                consistent, defensible standard applied to all of them.
              </p>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Independent review against a fixed standard</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Documented due diligence under CDM 2015</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />Retained arrangements available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you receive */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">What you receive</h2>
          <p className="text-lg text-gray-400 mb-10 max-w-3xl">
            A complete, submission-ready package in editable and PDF format, issued in your own
            branding where you want it.
          </p>

          <div className="bg-slate-800/40 p-8 rounded-xl">
            <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
              {[
                'Site-specific risk assessment with initial and residual risk ratings',
                'Step-by-step method statement matching the actual sequence of work',
                'COSHH assessments where substances are used',
                'Plant, equipment and lifting accessory schedules with certification references',
                'Named personnel, competencies and supervision arrangements',
                'Emergency, rescue and first aid arrangements',
                'Revision control, signature blocks and issue record',
                'Author and reviewer identified separately on the face of the document',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12">
            Method statement &amp; RAMS FAQs
          </h2>

          <div className="space-y-6 max-w-4xl">
            {PAGE_FAQS.map((faq) => (
              <div key={faq.q} className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline quick-quote form */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Deliberately NOT the Kevin Duffy quote used on the lifting pages.
              It is a genuine testimonial about lift plan appraisal, which makes
              it the wrong proof on a page arguing that we cover every trade —
              it would quietly undercut the whole argument. Replaced with a
              factual credentials panel until a client gives us a testimonial
              about non-lifting RAMS work. Do not substitute an invented quote. */}
          <div className="mb-8 bg-slate-800/40 border-l-4 border-amber-400 rounded-r-2xl p-6">
            <p className="text-white font-semibold mb-4">What stands behind the document</p>
            <ul className="grid sm:grid-cols-2 gap-3 text-gray-300 text-sm">
              {[
                'Health and Safety Diploma',
                'CertIOSH — IOSH chartered-track grade',
                'MIIRSM — International Institute of Risk & Safety Management',
                '35 years in UK construction, including as a contracts manager',
                'CPCS A61 Appointed Person for the lifting element',
                'Constructionline Gold member',
              ].map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-400 text-sm mt-4">
              Documents are reviewed on behalf of tier 1 contractors as well as written for
              subcontractors — the standard applied is the same in both directions.{' '}
              <a href="/testimonials" className="text-amber-400 hover:text-amber-300">
                Client testimonials →
              </a>
            </p>
          </div>
          <InlineQuoteForm
            serviceName="Method Statements & RAMS"
            heading="Send us your RAMS for a same-day quote"
          />
        </div>
      </section>

      {/* Deliberately NOT the shared <RelatedServices> block here. On every other
          service page that component links to neighbouring lifting services, which
          is correct — but on this page it would put four lifting links directly
          under a service whose whole job is to demonstrate that we cover every
          trade. The trade links below do that work instead; the lifting services
          are still reachable from the header, footer and the lifting-interface
          section on each trade page. */}
      <section className="py-16 bg-slate-900/50 border-t border-slate-800 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white mb-3">Browse by trade</h2>
          <p className="text-gray-400 mb-10 max-w-2xl">
            Every trade page covers the activities, hazards, applicable regulations and the specific
            reasons documents in that trade get returned by principal contractors.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {TRADE_SLUGS.map((slug) => (
              <Link
                key={slug}
                href={`/services/method-statements-rams/${slug}`}
                className="group block bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 hover:border-amber-500/40 rounded-2xl p-6 transition"
              >
                <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition">
                  {TRADES[slug].name}
                </h3>
                <span className="inline-flex items-center text-amber-400 font-semibold text-sm">
                  View
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Rejected RAMS holding up the job?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Send the document and the reviewer&apos;s comments. You will have a fixed-price quote
            the same day and a rewritten document inside 48 working hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Request a Quote
            </Link>
            <a
              href="tel:+447803808093"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              07803 808093
            </a>
          </div>
        </div>
      </section>

      {/* Available across the UK */}
      <section className="py-16 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Available across the UK
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Method statements and risk assessments are produced remotely from Warrington and
              delivered UK-wide. Site visits are arranged where the activity requires it. Pick your
              nearest city or call{' '}
              <a href="tel:+447803808093" className="text-amber-400 hover:text-amber-300 underline">
                07803 808093
              </a>{' '}
              to discuss your project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              ['warrington', 'Warrington'],
              ['manchester', 'Manchester'],
              ['liverpool', 'Liverpool'],
            ].map(([slug, label]) => (
              <Link
                key={slug}
                href={`/locations/${slug}`}
                className="bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 hover:border-amber-500/40 rounded-xl px-4 py-3 text-gray-200 hover:text-amber-400 font-medium text-sm transition"
              >
                {label} →
              </Link>
            ))}
            <Link
              href="/locations"
              className="bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 hover:border-amber-500/40 rounded-xl px-4 py-3 text-gray-200 hover:text-amber-400 font-medium text-sm transition"
            >
              All areas we cover →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
