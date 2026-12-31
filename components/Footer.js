import Link from 'next/link'

export default function Footer() {
  const services = [
    { name: 'Appointed Person', href: '/services/appointed-person' },
    { name: 'Lift Plan Writing', href: '/services/lift-plans' },
    { name: 'Same Day & Urgent Lift Plans', href: '/services/urgent-lift-plans' },
    { name: 'Excavator Lift Plans', href: '/services/excavator-lift-plans' },
    { name: 'Telehandler Lift Plans', href: '/services/telehandler-lift-plans' },
    { name: 'Forklift Lift Plans', href: '/services/forklift-lift-plans' },
    { name: 'Lorry Loader Lift Plans', href: '/services/lorry-loader-lift-plans' },
    { name: 'Mobile Crane Lift Plans', href: '/services/mobile-crane-lift-plans' },
    { name: 'Overhead & Gantry Crane Lift Plans', href: '/services/overhead-gantry-crane-lift-plans' },
    { name: 'Tower Crane Contracts', href: '/services/tower-crane' },
    { name: 'Tandem & Multi-Crane Lift Plans', href: '/services/tandem-lift-plans' },
    { name: 'Lift Plan Drawings & 3D Videos', href: '/services/lift-plan-drawings-3d-videos' },
    { name: 'Minimum Standards & Training Videos', href: '/services/minimum-standards-training-videos' },
    { name: 'Our Lift Planning Technology', href: '/lift-planning-technology' },
    { name: 'Steel Erection Planning', href: '/services/steel-erection' },
    { name: 'Lift Plan Checking', href: '/services/lift-plan-checking' },
    { name: 'Lifting Operations Audit', href: '/services/lifting-operations-audit' },
    { name: 'Aerial Site Surveys', href: '/services/aerial-site-surveys' },
  ]

  // Second service silo (Aug 2026). Kept as a separate labelled column rather
  // than a fourteenth entry in the lifting list — as one line among thirteen
  // crane services it read as "lifting company that also does a bit of
  // paperwork", which is the opposite of what the RAMS service needs to
  // convey. Two labelled columns make the two silos visible at a glance.
  const documentationServices = [
    { name: 'Method Statements & RAMS', href: '/services/method-statements-rams' },
    { name: 'Groundworks & Excavation', href: '/services/method-statements-rams/groundworks' },
    { name: 'Demolition & Soft Strip', href: '/services/method-statements-rams/demolition' },
    { name: 'Roofing & Work at Height', href: '/services/method-statements-rams/roofing-work-at-height' },
    { name: 'Mechanical & Electrical', href: '/services/method-statements-rams/mechanical-electrical' },
    { name: 'Concrete & Temporary Works', href: '/services/method-statements-rams/concrete-works' },
    { name: 'Cladding & Facades', href: '/services/method-statements-rams/cladding-facades' },
    { name: 'Confined Spaces', href: '/services/method-statements-rams/confined-spaces' },
    { name: 'Scaffolding', href: '/services/method-statements-rams/scaffolding' },
    { name: 'Site Logistics', href: '/services/method-statements-rams/site-logistics' },
    { name: 'Fit-Out & Finishes', href: '/services/method-statements-rams/fit-out-finishes' },
    { name: 'Plant Operations', href: '/services/method-statements-rams/plant-operations' },
  ]

  // Locations linked from the footer. Order: regional flagships first (the
  // pages we most want to rank), then geographic logic. This matches the
  // /locations hub's CITIES order exactly so internal anchor text stays
  // consistent across the site.
  //
  // Anchor text uses "Crane Lift Plan [city]" rather than "Lift Plans [city]"
  // because Google interprets "lift plans Manchester" as elevator services.
  // Crane-prefixed anchors give the location pages a much better chance of
  // ranking for actual crane/LOLER lift planning intent.
  const locations = [
    { name: 'Crane Lift Plan Warrington', href: '/locations/warrington' },
    { name: 'Crane Lift Plan Manchester', href: '/locations/manchester' },
    { name: 'Crane Lift Plan Liverpool',  href: '/locations/liverpool' },
    { name: 'All areas we cover',         href: '/locations' },
  ]

  const qualifications = [
    'CPCS Appointed Person A61',
    'Health and Safety Diploma',
    'CertIOSH',
    'MIIRSM',
    'TIFSM',
    '35+ Years Experience',
  ]

  return (
    <footer className="on-ink bg-slate-900 border-t-4 border-amber-500 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5 columns since the services list split into two silos (Aug 2026) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div>
            {/* The approved logo on a white plate, as in the header. */}
            <div className="inline-flex bg-white rounded-xl px-3 py-2 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rmt-logo.svg"
                alt="RMT Solutions — The Complete Lift Plan Company"
                width={402}
                height={144}
                loading="lazy"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lift planning and construction safety documentation from a CPCS Appointed Person with a Health and Safety Diploma. LOLER compliant lift plans, method statements and risk assessments for contractors across the UK — based in Warrington, working across Manchester, Liverpool and the North West.
            </p>
          </div>

          {/* Services — two labelled silos */}
          <div>
            <p className="text-white font-display font-semibold mb-6">Lift Planning</p>
            <ul className="space-y-3 text-gray-400 text-sm">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="hover:text-amber-400 transition">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-display font-semibold mb-6">Safety Documentation</p>
            <ul className="space-y-3 text-gray-400 text-sm">
              {documentationServices.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="hover:text-amber-400 transition">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <p className="text-white font-display font-semibold mb-6">Locations Served</p>
            <ul className="space-y-3 text-gray-400 text-sm">
              {locations.map((location) => (
                <li key={location.name}>
                  <Link href={location.href} className="hover:text-amber-400 transition">
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Qualifications + Contact */}
          <div>
            <p className="text-white font-display font-semibold mb-6">Qualifications</p>
            <ul className="space-y-3 text-gray-400 text-sm">
              {qualifications.map((qual) => (
                <li key={qual}>{qual}</li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-3">Accreditations</p>
              <img
                src="/images/constructionline-gold.png"
                alt="Constructionline Gold Member"
                width={120}
                height={61}
                className="opacity-70 hover:opacity-100 transition"
              />
            </div>

            <p className="text-white font-display font-semibold mt-8 mb-6">Contact</p>
            <address className="not-italic space-y-3 text-gray-400 text-sm">
              <p>RMT Solutions Ltd<br />Warrington, Cheshire, UK</p>
              <p>
                <a href="mailto:ricky@rmtsolutions.co.uk" className="hover:text-amber-400 transition">
                  ricky@rmtsolutions.co.uk
                </a>
              </p>
              <p>
                <a href="tel:+447803808093" className="hover:text-amber-400 transition">
                  07803 808093
                </a>
              </p>
              <p>
                Registered in England &amp; Wales<br />
                Co. No. 08338653<br />
                Registered office: 6 Carr Green, Lowton, Warrington, WA3 1EQ
              </p>
              <p>Working hours: Monday to Friday, 08:00 to 17:00</p>
              <p>Professional indemnity: details on request</p>
            </address>
          </div>
        </div>

        {/* Service-area band — sitewide geographic signal that surfaces on
            every page. Plain prose is preferred over a tag-cloud because
            Google reads sentence context as more authoritative than lists. */}
        <div className="border-t border-slate-800 pt-8 pb-2">
          <p className="text-gray-400 text-sm leading-relaxed text-center max-w-4xl mx-auto">
            Serving construction sites across Manchester, Liverpool, Warrington, Salford,
            Stockport, Trafford, Bolton, Wigan, St Helens, Knowsley, Wirral, Birkenhead,
            Sefton, Widnes, Runcorn, Chester and the wider North West — with same-day site
            attendance practical across the M62 and M6 corridors.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 mt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} RMT Solutions Ltd. LOLER Compliant Lift Planning Services UK.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 md:mt-0">
            <Link href="/locations" className="text-gray-400 hover:text-amber-400 transition text-sm">
              Locations
            </Link>
            <Link href="/privacy" className="text-gray-400 hover:text-amber-400 transition text-sm">
              Privacy &amp; Cookies
            </Link>
            <Link href="/image-licence" className="text-gray-400 hover:text-amber-400 transition text-sm">
              Image Licence
            </Link>
            <Link href="/sitemap.xml" className="text-gray-400 hover:text-amber-400 transition text-sm">
              Sitemap
            </Link>
            <a
              href="https://www.linkedin.com/in/ricky-marsh-certiosh-tier-2-cfrar-mifsm-88b72680/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-400 transition text-sm"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
