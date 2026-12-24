/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove the "X-Powered-By: Next.js" header (SEO/security audit, Jun 2026).
  poweredByHeader: false,

  // Prefer modern image formats — smaller transfers on supported browsers.
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Security response headers (SEO/security audit, Jun 2026). Applied to every
  // route. Deliberately NOT a Content-Security-Policy: a CSP must allow-list the
  // GA4, Clarity and Web3Forms origins and be tested in report-only mode first,
  // so it is intentionally left for a separate, carefully-scoped change.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ]
  },

  // Surface the custom sitemap route at the canonical /sitemap.xml URL.
  // The handler itself lives at app/sitemap-feed/route.js because Next.js
  // reserves `sitemap.{xml,js,ts}` as a metadata filename — having
  // `app/sitemap.xml/` as a route directory breaks the build with
  // "two parallel pages that resolve to the same path".
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/sitemap-feed',
      },
    ]
  },
  async redirects() {
    return [
      // ============================================
      // VERCEL ALIAS -> CANONICAL DOMAIN (Oct 2026)
      // ============================================
      // rmt-solutions-website.vercel.app is a public production alias that
      // served a full second copy of the site (HTTP 200). The canonical tags
      // already point at www, but a 308 closes the duplicate outright so
      // Google only ever crawls one host.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rmt-solutions-website.vercel.app' }],
        destination: 'https://www.rmtsafetysolutions.com/:path*',
        permanent: true,
      },

      // A61 guide rewritten as red card vs blue card (24 Dec 2026): CPCS has no
      // "Basic" or "Advanced" level for A61, so the old address moves with it.
      {
        source: '/blog/cpcs-a61-basic-vs-advanced',
        destination: '/blog/cpcs-a61-red-vs-blue-card',
        permanent: true,
      },

      // ============================================
      // SOFTWARE PAGES REMOVED (Oct 2026)
      // ============================================
      // LiftPlan Studio and the rigging calculator are no longer sold from
      // this site. Both URLs were indexed and in the sitemap, so they 301 to
      // the closest page rather than 404: /lift-plan-software goes to the
      // technology page (Dec 2026; it was the lorry loader page), and rigging is planned as part of
      // every lift plan we write.
      {
        source: '/lift-plan-software',
        destination: '/lift-planning-technology',
        permanent: true,
      },
      {
        source: '/rigging-software',
        destination: '/services/lift-plans',
        permanent: true,
      },

      // ============================================
      // RETIRED CITY PAGES -> LOCATIONS HUB (Oct 2026)
      // ============================================
      // Thirteen near-identical city pages became three (Warrington,
      // Manchester, Liverpool). The other ten are described on the hub.
      {
        source: '/locations/salford',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/stockport',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/trafford',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/wirral',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/leeds',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/birmingham',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/london',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/bristol',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/glasgow',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/edinburgh',
        destination: '/locations',
        permanent: true,
      },

      // ============================================
      // EXISTING REDIRECTS (preserved)
      // ============================================
      
      // Old lift plan pages
      {
        source: '/telehandler-lift-plan',
        destination: '/services/telehandler-lift-plans',
        permanent: true,
      },
      {
        source: '/telehandler-lift-plan/',
        destination: '/services/telehandler-lift-plans',
        permanent: true,
      },
      {
        source: '/excavator-lift-plan',
        destination: '/services/excavator-lift-plans',
        permanent: true,
      },
      {
        source: '/excavator-lift-plan/',
        destination: '/services/excavator-lift-plans',
        permanent: true,
      },
      {
        source: '/hiab-lift-plan-2',
        destination: '/services/lorry-loader-lift-plans',
        permanent: true,
      },
      {
        source: '/hiab-lift-plan-2/',
        destination: '/services/lorry-loader-lift-plans',
        permanent: true,
      },
      // Tower crane pages
      {
        source: '/tower-crane-lift-plans',
        destination: '/services/tower-crane',
        permanent: true,
      },
      {
        source: '/tower-crane-lift-plans/',
        destination: '/services/tower-crane',
        permanent: true,
      },
      // Old blog posts (WordPress date-based URLs)
      {
        source: '/2023/12/24/lift-plan-in-constructionconsultant-manchester',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/2023/12/24/lift-plan-in-constructionconsultant-manchester/',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/2024/01/04/safety-notice',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/04/safety-notice/',
        destination: '/resources',
        permanent: true,
      },
      // Health and safety page
      {
        source: '/health-and-safety',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/health-and-safety/',
        destination: '/resources',
        permanent: true,
      },

      // ============================================
      // NEW REDIRECTS - SERVICE PAGES (from 404 list)
      // ============================================
      
      // Hiab lift plan (old URL without -2)
      {
        source: '/hiab-lift-plan',
        destination: '/services/lorry-loader-lift-plans',
        permanent: true,
      },
      
      // Lift plan audit
      {
        source: '/lift-plan-audit',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      {
        source: '/lift-plan-audit/',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      
      // Lift plan consultancy
      {
        source: '/lift-plan-consultancy',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/lift-plan-consultancy/',
        destination: '/services/lift-plans',
        permanent: true,
      },
      
      // Old contact page
      {
        source: '/rmt-solutions-contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/rmt-solutions-contact-us/',
        destination: '/contact',
        permanent: true,
      },
      
      // Drone inspection (service discontinued)
      {
        source: '/drone-inspection-service',
        destination: '/',
        permanent: true,
      },
      {
        source: '/drone-inspection-service/',
        destination: '/',
        permanent: true,
      },
      
      // Fire risk assessment
      {
        source: '/fire-risk-assessment',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/fire-risk-assessment/',
        destination: '/resources',
        permanent: true,
      },
      
      // Health and safety audit
      {
        source: '/health-and-safety-audit',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/health-and-safety-audit/',
        destination: '/resources',
        permanent: true,
      },
      
      // Health and safety consultancy
      {
        source: '/health-and-safety-consultancy-2',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/health-and-safety-consultancy-2/',
        destination: '/resources',
        permanent: true,
      },

      // ============================================
      // NEW REDIRECTS - WORDPRESS BLOG POSTS
      // ============================================
      
      // Fire-related posts
      {
        source: '/2024/07/12/why-your-business-needs-a-fire-risk-assessment',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/07/15/fire-regulations',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/07/15/fire-regulations/',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/03/04/fire-safety-compliance',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/03/04/fire-safety-compliance/',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/18/fire-risk-bussiness',
        destination: '/resources',
        permanent: true,
      },
      
      // Drone services post
      {
        source: '/2024/08/04/the-skys-the-limit-benefits-of-drone-services-in-construction',
        destination: '/',
        permanent: true,
      },
      
      // Lifting operations posts
      {
        source: '/2024/02/15/lifting-operations-audit-2',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      {
        source: '/2024/02/15/lifting-operations-audit-2/',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      {
        source: '/2024/01/23/lifting-operations-audit',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      {
        source: '/2024/01/19/lift-plan-safety-audit',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      
      // LOLER post
      {
        source: '/2024/02/20/loler',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/02/20/loler/',
        destination: '/resources',
        permanent: true,
      },
      
      // Appointed person post
      {
        source: '/2024/01/20/appointed-person',
        destination: '/resources',
        permanent: true,
      },
      
      // Health and safety consultant post
      {
        source: '/2024/01/21/health-and-safety-consultants',
        destination: '/resources',
        permanent: true,
      },
      
      // Musculoskeletal disorders
      {
        source: '/2024/01/23/musculoskeletal-disorders',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/23/musculoskeletal-disorders/',
        destination: '/resources',
        permanent: true,
      },
      
      // MEWP post
      {
        source: '/2024/01/24/mewp',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/2024/01/24/mewp/',
        destination: '/services/lift-plans',
        permanent: true,
      },
      
      // Welding fumes
      {
        source: '/2024/01/24/mild-steel-welding-fumes',
        destination: '/resources',
        permanent: true,
      },
      
      // Tower crane posts
      {
        source: '/2024/01/16/tower-crane-lift-operations',
        destination: '/services/tower-crane',
        permanent: true,
      },
      {
        source: '/2024/01/17/tower-crane-accidents',
        destination: '/services/tower-crane',
        permanent: true,
      },
      
      // Workplace safety
      {
        source: '/2024/01/05/safety-in-the-workplace',
        destination: '/resources',
        permanent: true,
      },
      
      // Lift plan CAD/software posts
      {
        source: '/2024/01/07/lift-plan-drawing-2d-cad',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/2024/01/11/lift-planning-software',
        destination: '/services/lift-plans',
        permanent: true,
      },
      {
        source: '/2024/01/02/lift-plan-software',
        destination: '/services/lift-plans',
        permanent: true,
      },
      
      // Lift plan in construction
      {
        source: '/2023/12/24/lift-plan-in-construction',
        destination: '/services/lift-plans',
        permanent: true,
      },
      
      // Health and safety audits
      {
        source: '/2023/12/27/health-and-safety-audits',
        destination: '/resources',
        permanent: true,
      },
      
      // Crane ground loadings
      {
        source: '/2023/12/30/crane-ground-loadings',
        destination: '/services/lift-plans',
        permanent: true,
      },

      // ============================================
      // BLOG POSTS — RENAMED SLUGS (GSC 404 fix Jun 2026)
      // Old slugs Google had indexed; mapped to current
      // equivalents so backlink authority is preserved
      // and search-result clicks land on the live page.
      // ============================================

      {
        source: '/blog/cpcs-appointed-person-lifting-operations',
        destination: '/blog/cpcs-appointed-person-guide',
        permanent: true,
      },
      {
        source: '/blog/cpcs-appointed-person-lifting-operations/',
        destination: '/blog/cpcs-appointed-person-guide',
        permanent: true,
      },
      {
        source: '/blog/telehandler-lift-plans',
        destination: '/blog/telehandler-lift-plans-complete-guide',
        permanent: true,
      },
      {
        source: '/blog/telehandler-lift-plans/',
        destination: '/blog/telehandler-lift-plans-complete-guide',
        permanent: true,
      },
      {
        source: '/blog/excavator-as-crane-uk-guide',
        destination: '/blog/excavator-lift-plans-complete-guide',
        permanent: true,
      },
      {
        source: '/blog/excavator-as-crane-uk-guide/',
        destination: '/blog/excavator-lift-plans-complete-guide',
        permanent: true,
      },

      // ============================================
      // WORDPRESS DATE ARCHIVE REDIRECTS
      // ============================================

      {
        source: '/2024/01',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/02',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/04',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/05',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/07',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/11',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/16',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/17',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/18',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/19',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/20',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/23',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/24',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/02',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2023/12',
        destination: '/resources',
        permanent: true,
      },

      // ============================================
      // WORDPRESS CATEGORY/FEED REDIRECTS
      // ============================================
      
      {
        source: '/category/posts',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/01/25/health-and-safety-news/feed',
        destination: '/resources',
        permanent: true,
      },

      // ============================================
      // TECHNICAL/ASSET REDIRECTS
      // ============================================
      
      {
        source: '/apple-app-site-association',
        destination: '/',
        permanent: false,
      },
      {
        source: '/apple-app-site-association/',
        destination: '/',
        permanent: false,
      },
      {
        source: '/.well-known/apple-app-site-association',
        destination: '/',
        permanent: false,
      },

      // ============================================
      // PAGE MERGES (Jul 2026 SEO review)
      // /services/lift-plan-review and /services/lift-plan-checking described
      // the same service and were splitting each other's authority — both were
      // outranked by blog posts on the same topic. Merged into the checking
      // page, which was the stronger of the two.
      // Likewise the two lift-plan-checking blog posts were the same article
      // twice; the shorter now points at the longer.
      // ============================================

      {
        source: '/services/lift-plan-review',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      {
        source: '/services/lift-plan-review/',
        destination: '/services/lift-plan-checking',
        permanent: true,
      },
      // Fix #3 (Jul 2026 SEO review): the lifting-operations-audit blog post
      // ran to 3,017 words against the service page's 996 on the identical
      // term, so the informational page was outranking the page that actually
      // sells the service. Its substance has been merged into the service page.
      {
        source: '/blog/lifting-operations-audit-what-to-expect',
        destination: '/services/lifting-operations-audit',
        permanent: true,
      },
      {
        source: '/blog/lifting-operations-audit-what-to-expect/',
        destination: '/services/lifting-operations-audit',
        permanent: true,
      },
      // FOUND DURING THE JUL 2026 REVIEW, not one of the nine fixes:
      // /blog/what-is-loler-complete-guide is linked from 8 pages and was
      // listed in the sitemap, but the post does not exist in blogPosts — so
      // every one of those links returned a 404 and Google was being fed a dead
      // URL. Redirected to the closest live LOLER page as a holding fix and
      // removed from the sitemap. RICKY: "what is LOLER" is a high-volume term
      // and this post appears to have been deleted by accident — rewriting it
      // and removing this redirect is the better long-term answer.
      {
        source: '/blog/what-is-loler-complete-guide',
        destination: '/blog/loler-acop-l113-explained',
        permanent: true,
      },
      {
        source: '/blog/what-is-loler-complete-guide/',
        destination: '/blog/loler-acop-l113-explained',
        permanent: true,
      },
      {
        source: '/blog/what-does-a-lift-plan-checking-service-involve',
        destination: '/blog/lift-plan-checking-what-gets-checked-and-why-plans-get-rejected',
        permanent: true,
      },
      {
        source: '/blog/what-does-a-lift-plan-checking-service-involve/',
        destination: '/blog/lift-plan-checking-what-gets-checked-and-why-plans-get-rejected',
        permanent: true,
      },

      // ============================================
      // WILDCARD CATCH-ALLS (must be last)
      // ============================================
      
      // Catch any remaining WordPress date-based URLs
      {
        source: '/2024/:month/:day/:slug',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2023/:month/:day/:slug',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2024/:month/:day/:slug/',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/2023/:month/:day/:slug/',
        destination: '/resources',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
