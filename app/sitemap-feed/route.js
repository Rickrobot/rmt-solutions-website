import { liftDrawingExamples, LIFT_DRAWINGS_PUBLISHED } from '@/lib/liftDrawingExamples';
import { ourSoftwareImageUrls } from '@/lib/ourSoftwareImages';
import { blogPosts } from '@/lib/blogPosts';
import { blogLeadImageSet } from '@/lib/blogLeadImages';
import { liftPlanVideos, LIFT_PLAN_VIDEOS_PATH } from '@/lib/liftPlanVideos';
import { companyFilms } from '@/components/CompanyFilm';

// Every image a blog post shows, read from the post itself (Nov 2026 image
// SEO round): the lead image, its 16:9 / 4:3 / 1:1 versions (or the post's
// own schemaImages) and every <img> in the article body. New posts and new
// in-article images are picked up automatically.
function blogPostImages(slug) {
  const post = blogPosts[slug];
  if (!post) return undefined;
  const inline = [...(post.content || '').matchAll(/<img[^>]*\ssrc="(\/images\/[^"]+)"/g)].map((m) => m[1]);
  const all = [post.image, ...(post.schemaImages || blogLeadImageSet(slug)), ...inline].filter(Boolean);
  return [...new Set(all)].map((src) => `${BASE_URL}${src}`);
}

// Custom sitemap.xml route handler.
//
// Why a route handler instead of `app/sitemap.js`?
//   Next.js's `MetadataRoute.Sitemap` helper added support for the
//   `images` field in 14.3 — on 14.2.x it silently drops the field at
//   build time, producing a sitemap with no `<image:image>` entries.
//   This file emits the XML directly so we keep full control over the
//   image sitemap extension while staying on Next 14.2.
//
// Why /sitemap-feed and not /sitemap.xml?
//   Next.js reserves `sitemap.{xml,js,ts}` as metadata filenames. Having
//   `app/sitemap.xml/` as a route directory conflicts with that
//   convention and breaks the build with "two parallel pages that
//   resolve to the same path". The route lives at `/sitemap-feed` and
//   is exposed at the canonical `/sitemap.xml` URL via a rewrite in
//   next.config.js.
//
// Conventions (mirrors the previous sitemap.js):
//   - SITE_LAST_UPDATED: bump when meaningful site-wide content changes.
//     Avoid `new Date()` here — that resets lastmod on every build and
//     trains crawlers to ignore the freshness signal.
//   - Blog posts carry their own dates.
//   - Every route listed here MUST exist in the app.

const BASE_URL = 'https://www.rmtsafetysolutions.com';
const SITE_LAST_UPDATED = '2026-10-07';

// Canonical images surfaced via the image sitemap extension. These give
// crawlers the image URLs associated with each page. Search appearance
// and indexing remain decisions for the search engine.
const OG_IMAGE = `${BASE_URL}/images/og-lift-planning.jpg`;
const HERO_IMAGE = `${BASE_URL}/images/mobile-crane-steel-erection.webp`;

const STATIC_ROUTES = [
  { path: '',              changefreq: 'weekly',  priority: '1.0', images: [HERO_IMAGE, OG_IMAGE, ...liftDrawingExamples.map(example => `${BASE_URL}${example.drawings[0].src}`), `${BASE_URL}/images/our-software/liftdraft-3d-cad.webp`] },
  { path: '/about',        changefreq: 'monthly', priority: '0.8', images: [OG_IMAGE] },
  // Services hub — parent of every /services/{slug} leaf. Priority is
  // set high (0.9) because every service leaf's BreadcrumbList JSON-LD
  // points here, and Google needs to crawl it to validate that schema.
  { path: '/services',     changefreq: 'monthly', priority: '0.9', images: [OG_IMAGE] },
  { path: '/case-studies', changefreq: 'weekly',  priority: '0.8', images: [HERO_IMAGE] },
  { path: '/testimonials', changefreq: 'monthly', priority: '0.85', images: [OG_IMAGE] },
  // Our technology (Dec 2026): "lift planning software", "3d lift planning".
  { path: '/lift-planning-technology', changefreq: 'monthly', priority: '0.9', lastmod: '2026-12-24', images: ourSoftwareImageUrls() },
  // Why choose RMT (Nov 2026): targets "independent lift planning consultant".
  { path: '/why-rmt-solutions', changefreq: 'monthly', priority: '0.85', lastmod: '2026-12-24', images: [`${BASE_URL}/images/services/appointed-person-reviewing-lift-plan-uk.webp`, `${BASE_URL}/images/our-software/liftdraft-3d-cad.webp`, `${BASE_URL}/images/ricky-marsh.webp`] },
  { path: '/contact',      changefreq: 'monthly', priority: '0.7', images: [OG_IMAGE] },
  // Low priority and rarely changed, but it must be crawlable: it is linked
  // from every form on the site and from the cookie banner, and a privacy
  // notice Google cannot reach is one a regulator would call hard to find.
  { path: '/privacy',      changefreq: 'yearly',  priority: '0.3' },
  // The target of every ImageObject `license` / `acquireLicensePage` link
  // (lib/imageRights.js). Google follows those links when it validates image
  // metadata, so the page must be crawlable.
  { path: '/image-licence', changefreq: 'yearly', priority: '0.3' },
];

const OUR_SOFTWARE_PAGES = ['lift-plans', 'lift-plan-checking'];
// Date the "How RMT plans and reviews lifts" section went live.
const OUR_SOFTWARE_PUBLISHED = '2026-12-24';

const SERVICE_SLUGS = [
  'appointed-person',
  'excavator-lift-plans',
  'telehandler-lift-plans',
  'forklift-lift-plans',
  'lorry-loader-lift-plans',
  'mobile-crane-lift-plans',
  'overhead-gantry-crane-lift-plans',
  'lift-plan-checking',
  'method-statements-rams',
  'lifting-operations-audit',
  'lift-plans',
  'urgent-lift-plans',
  'tower-crane',
  'tandem-lift-plans',
  'lift-plan-drawings-3d-videos',
  'minimum-standards-training-videos',
  'steel-erection',
  'aerial-site-surveys',
];

// Worked-example image shown on each template page (Nov 2026).
const RESOURCE_IMAGES = {
  '/resources/excavator-lift-plan-templates': [`${BASE_URL}/images/resources/excavator-lift-plan-template-drawing.webp`],
  '/resources/telehandler-lift-plan-templates': [`${BASE_URL}/images/resources/telehandler-lift-plan-template-drawing.webp`],
  '/resources/lorry-loader-lift-plan-templates': [`${BASE_URL}/images/resources/lorry-loader-lift-plan-template-drawing.webp`],
  '/resources/mobile-crane-lift-plan-templates': [`${BASE_URL}/images/resources/mobile-crane-lift-plan-template-3d.webp`],
  '/resources/overhead-gantry-crane-lift-plan-templates': [`${BASE_URL}/images/resources/overhead-crane-lift-plan-template-photo.webp`],
  '/resources/lift-plan-templates': [`${BASE_URL}/images/resources/lift-plan-template-plan-drawing.webp`],
  '/resources/gc14-lift-plan-template': [`${BASE_URL}/images/resources/gc14-lift-plan-rigging-drawing.webp`],
  // the drawing examples hub carries every example drawing (Nov 2026)
  '/resources/lift-plan-drawing-examples': liftDrawingExamples.flatMap(example => example.drawings.map(drawing => `${BASE_URL}${drawing.src}`)),
};

const RESOURCE_ROUTES = [
  { path: '/resources',                                    priority: '0.7' },
  { path: '/resources/excavator-lift-plan-templates',      priority: '0.7' },
  { path: '/resources/excavator-rci-guide',                priority: '0.7' },
  { path: '/resources/excavator-safety-devices',           priority: '0.7' },
  { path: '/resources/telehandler-lift-plan-templates',    priority: '0.7' },
  // Forklift template (Nov 2026 website review, section 6.1).
  { path: '/resources/forklift-lift-plan-templates',       priority: '0.7', lastmod: '2026-11-20' },
  { path: '/resources/lorry-loader-lift-plan-templates',   priority: '0.7' },
  { path: '/resources/overhead-gantry-crane-lift-plan-templates', priority: '0.7' },
  // Generic template page (Jun 2026) — targets the head "lift plan
  // template" query cluster; priority above the equipment-specific pages.
  { path: '/resources/lift-plan-templates',                priority: '0.8' },
  /* A tool rather than an article, and the only page on the site that answers
     the "do I need one" query with something an AI Overview cannot hand over.
     Priority matches the templates for that reason. */
  { path: '/resources/lift-plan-decision-tool',            priority: '0.8' },
  // Competitor battle plan pages (Jun 2026): GC14 captures the CITB-form
  // demand currently held by paywalled form-mills; the mobile crane page
  // fills the one equipment gap in the template hub.
  { path: '/resources/gc14-lift-plan-template',            priority: '0.7' },
  { path: '/resources/mobile-crane-lift-plan-templates',   priority: '0.7' },
  { path: '/resources/lift-plan-drawing-examples',         priority: '0.8', lastmod: '2026-11-09' },
  // Free outrigger mat calculator (Nov 2026): a tool, so priority matches the decision tool.
  { path: '/resources/outrigger-mat-calculator',           priority: '0.8', lastmod: '2026-11-09' },
  { path: '/resources/sling-angle-calculator',             priority: '0.8', lastmod: '2026-11-09' },
  { path: '/resources/excavator-lift-capacity-calculator', priority: '0.8', lastmod: '2026-11-09' },
  { path: '/resources/load-weight-calculator',             priority: '0.8', lastmod: '2026-11-09' },
  { path: '/resources/crane-wind-speed-calculator',        priority: '0.8', lastmod: '2026-11-09' },
];

// Order: home patch (Warrington) first, then regional flagships, then
// satellite boroughs, then tier-1 UK cities.
const LOCATION_SLUGS = [
  'warrington',
  'manchester',
  'liverpool',
];

const BLOG_POSTS = [
  { slug: 'lift-plan-videos-and-bespoke-training-films',                     date: '2026-11-28' },
  { slug: 'rmt-lift-planning-software-development',                          date: '2026-12-24' },
  { slug: 'lifting-people-man-baskets',                                      date: '2026-07-08' },
  { slug: 'cpa-hire-vs-contract-lift-appointed-person', date: '2026-07-26' },
  { slug: 'cdm-2015-lifting-operations',                                     date: '2026-07-08' },
  { slug: 'loler-thorough-examination-guide',                                date: '2026-07-08' },
  { slug: 'bs-7121-hand-signals',                                            date: '2026-07-08' },
  { slug: 'crane-wind-speed-limits',                                         date: '2026-07-08' },
  { slug: 'loler-acop-l113-explained',                                       date: '2026-07-08' },
  { slug: 'hse-lifting-plan-requirements',                                   date: '2026-07-08' },
  { slug: 'appointed-person-duties-responsibilities',                        date: '2026-12-24' },
  { slug: 'cpcs-a61-red-vs-blue-card',                                      date: '2026-12-24' },
  { slug: 'do-you-need-an-appointed-person',                                 date: '2026-12-24' },
  { slug: 'generic-lift-plans',                                              date: '2026-07-08' },
  { slug: 'lift-plan-software-vs-appointed-person',                          date: '2026-07-08' },
  { slug: 'crane-lift-plan-requirements',                                     date: '2026-06-29' },
  { slug: 'lifting-with-excavators-loler',                                    date: '2026-06-29' },
  { slug: 'basic-standard-complex-lifts',                                     date: '2026-06-29' },
  { slug: 'how-to-choose-a-lift-plan-provider',                               date: '2026-06-17' },
  { slug: 'lifting-method-statements-rams-guide',                             date: '2026-06-17' },
  { slug: 'lift-plan-cost-uk',                                                date: '2026-06-11' },
  { slug: 'what-is-bs-7121-complete-guide',                                   date: '2026-05-22' },
  { slug: 'what-is-a-lift-plan',                                              date: '2026-07-08' },
  { slug: 'when-do-you-need-lift-plan',                                       date: '2026-07-08' },
  { slug: 'mobile-crane-vs-tower-crane',                                      date: '2026-01-28' },
  { slug: 'excavator-lift-plans-complete-guide',                              date: '2026-01-31' },
  { slug: 'cpcs-appointed-person-guide',                                      date: '2026-12-24' },
  { slug: 'common-lift-planning-mistakes',                                    date: '2026-05-22' },
  { slug: 'telehandler-lift-plans-complete-guide',                            date: '2026-06-11' },
  { slug: 'lorry-loader-lift-plans-guide',                                    date: '2026-09-15' },
  { slug: 'lift-plan-checking-what-gets-checked-and-why-plans-get-rejected',  date: '2026-02-22' },
  { slug: 'overhead-crane-lift-plan-guide',                                   date: '2026-05-22' },
];

// XML escaping for URLs/captions — sitemap content is typically ASCII-safe
// but we belt-and-brace it in case anything ever contains &, <, >, or quotes.
function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Company films (Nov 2026): the RMT Solutions films embedded on these pages.
// Each page gets a video entry and a lastmod no earlier than the day the film
// went on it, so Google re-crawls it.
const FILM_PAGES = {
  '': ['hero'],
  '/why-rmt-solutions': ['hero'],
  '/services/lift-plans': ['lift-plans'],
  '/services/lift-plan-checking': ['reviews'],
  '/resources/lift-plan-drawing-examples': ['drawings-3d'],
  '/services/lift-plan-drawings-3d-videos': ['drawings-3d'],
  '/services/minimum-standards-training-videos': ['loading-offloading'],
};
const FILMS_ADDED = '2026-11-14';
// Service pages changed on 24 Dec 2026 (new films, titles and copy).
const NEW_FILM_PAGES = ['/services/steel-erection', '/services/mobile-crane-lift-plans', '/services/excavator-lift-plans', '/services/telehandler-lift-plans', '/services/lorry-loader-lift-plans', '/services/appointed-person'];
function filmVideos(loc) {
  const path = loc.replace(BASE_URL, '').replace(/\/$/, '');
  return (FILM_PAGES[path] || []).map(key => {
    const f = companyFilms[key];
    return { ...f, duration: `PT${Math.floor(f.seconds / 60) ? Math.floor(f.seconds / 60) + 'M' : ''}${f.seconds % 60}S` };
  });
}

function buildUrlEntry({ loc, lastmod, changefreq, priority, images, videos }) {
  const films = filmVideos(loc);
  if (films.length) {
    videos = [...(videos || []), ...films];
    if (!lastmod || lastmod < FILMS_ADDED) lastmod = FILMS_ADDED;
  }
  if (NEW_FILM_PAGES.includes(loc.replace(BASE_URL, ''))) lastmod = '2026-12-24';
  const lines = [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
  ];
  if (Array.isArray(images) && images.length > 0) {
    for (const img of images) {
      lines.push('    <image:image>');
      lines.push(`      <image:loc>${escapeXml(img)}</image:loc>`);
      lines.push('    </image:image>');
    }
  }
  // Video sitemap extension (Nov 2026): the 3D lift plan videos, listed
  // against their own watch pages only.
  if (Array.isArray(videos) && videos.length > 0) {
    for (const v of videos) {
      const seconds = Number((v.duration.match(/(\d+)S/) || [0, 0])[1]) + 60 * Number((v.duration.match(/(\d+)M/) || [0, 0])[1]);
      lines.push('    <video:video>');
      lines.push(`      <video:thumbnail_loc>${escapeXml(`${BASE_URL}${v.thumbnail}`)}</video:thumbnail_loc>`);
      lines.push(`      <video:title>${escapeXml(v.title)}</video:title>`);
      lines.push(`      <video:description>${escapeXml(v.description)}</video:description>`);
      lines.push(`      <video:player_loc>${escapeXml(`https://www.youtube.com/embed/${v.youtubeId}`)}</video:player_loc>`);
      lines.push(`      <video:duration>${seconds}</video:duration>`);
      lines.push(`      <video:publication_date>${v.uploadDate}</video:publication_date>`);
      lines.push('      <video:family_friendly>yes</video:family_friendly>');
      lines.push('    </video:video>');
    }
  }
  lines.push('  </url>');
  return lines.join('\n');
}

function buildSitemapXml() {
  const entries = [];

  // Static top-level routes
  for (const r of STATIC_ROUTES) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}${r.path}`,
        lastmod: r.lastmod || (r.path === '' ? OUR_SOFTWARE_PUBLISHED : SITE_LAST_UPDATED),
        changefreq: r.changefreq,
        priority: r.priority,
        images: r.images,
      })
    );
  }

  // Associate the public drawing originals with their service landing pages.
  for (const slug of SERVICE_SLUGS) {
    // every example set on the page (the excavator page carries two, Nov 2026)
    const drawingSets = liftDrawingExamples.filter(example => example.href === `/services/${slug}`);
    const drawingExample = drawingSets.length ? { drawings: drawingSets.flatMap(example => example.drawings) } : null;
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}/services/${slug}`,
        lastmod: OUR_SOFTWARE_PAGES.includes(slug)
          ? OUR_SOFTWARE_PUBLISHED
          : drawingExample
            ? drawingSets.map(example => example.published || LIFT_DRAWINGS_PUBLISHED).sort().pop()
            : SITE_LAST_UPDATED,
        changefreq: 'monthly',
        priority: '0.9',
        images: [
          ...(drawingExample
            ? drawingExample.drawings.map(drawing => `${BASE_URL}${drawing.src}`)
            : [HERO_IMAGE]),
          // Pages carrying the "How RMT plans and reviews lifts" section.
          ...(OUR_SOFTWARE_PAGES.includes(slug) ? ourSoftwareImageUrls() : []),
        ],
      })
    );
  }

  // Per-trade RAMS pages are noindexed (Oct 2026) and so are left out of the
  // sitemap: a sitemap should list only URLs we want indexed.
  for (const slug of []) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}/services/method-statements-rams/${slug}`,
        lastmod: SITE_LAST_UPDATED,
        changefreq: 'monthly',
        priority: '0.8',
      })
    );
  }

  // Resource hub + template subpages
  for (const r of RESOURCE_ROUTES) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}${r.path}`,
        lastmod: r.lastmod || SITE_LAST_UPDATED,
        changefreq: 'monthly',
        priority: r.priority,
        images: RESOURCE_IMAGES[r.path],
      })
    );
  }

  // 3D lift plan videos (Nov 2026): the index, then one watch page per video
  // carrying its video entry.
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}${LIFT_PLAN_VIDEOS_PATH}`,
      lastmod: '2026-12-24',
      changefreq: 'monthly',
      priority: '0.7',
      images: liftPlanVideos.map(v => `${BASE_URL}${v.thumbnail}`),
    })
  );
  for (const v of liftPlanVideos) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}${LIFT_PLAN_VIDEOS_PATH}/${v.slug}`,
        lastmod: v.uploadDate.slice(0, 10),
        changefreq: 'yearly',
        priority: '0.7',
        images: [`${BASE_URL}${v.thumbnail}`],
        videos: [v],
      })
    );
  }

  // Case study detail pages — each gets its own canonical image
  for (const cs of [
    { slug: 'rising-main-excavator-lift-plan', img: 'pipeline-excavator-lift-plan' },
    { slug: 'hs2-lorry-loader-lift-plans', img: 'hs2-lorry-loader-lift-plan' },
  ]) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}/case-studies/${cs.slug}`,
        lastmod: '2026-11-09',
        changefreq: 'yearly',
        priority: '0.7',
        images: [`${BASE_URL}/images/case-studies/${cs.img}.webp`],
      })
    );
  }
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}/case-studies/chorlton-baths-balcony-lift`,
      lastmod: SITE_LAST_UPDATED,
      changefreq: 'yearly',
      priority: '0.7',
      images: [`${BASE_URL}/images/chorlton-baths-balcony-lift.jpg`],
    })
  );
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}/case-studies/caddick-tawd-valley-junction-4`,
      lastmod: SITE_LAST_UPDATED,
      changefreq: 'monthly',
      priority: '0.8',
      images: [
        `${BASE_URL}/images/caddick-tawd-valley-junction-4-hero.jpg`,
        `${BASE_URL}/images/caddick-tawd-valley-junction-4-aerial.jpg`,
      ],
    })
  );
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}/case-studies/rivington-chase-horwich-loco-works`,
      lastmod: SITE_LAST_UPDATED,
      changefreq: 'monthly',
      priority: '0.8',
      images: [
        `${BASE_URL}/images/rivington-chase-horwich-hero.jpg`,
        `${BASE_URL}/images/rivington-chase-horwich-aerial.jpg`,
      ],
    })
  );

  // Locations hub + city pages
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}/locations`,
      lastmod: SITE_LAST_UPDATED,
      changefreq: 'monthly',
      priority: '0.85',
    })
  );
  for (const slug of LOCATION_SLUGS) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}/locations/${slug}`,
        lastmod: SITE_LAST_UPDATED,
        changefreq: 'monthly',
        priority: '0.8',
      })
    );
  }

  // Blog index + posts
  entries.push(
    buildUrlEntry({
      loc: `${BASE_URL}/blog`,
      lastmod: SITE_LAST_UPDATED,
      changefreq: 'weekly',
      priority: '0.9',
    })
  );
  for (const post of BLOG_POSTS) {
    entries.push(
      buildUrlEntry({
        loc: `${BASE_URL}/blog/${post.slug}`,
        lastmod: post.date,
        changefreq: 'monthly',
        priority: '0.8',
        images: blogPostImages(post.slug),
      })
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset',
    '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    entries.join('\n'),
    '</urlset>',
    '',
  ].join('\n');
}

export async function GET() {
  const body = buildSitemapXml();
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      // Modest CDN cache — sitemap changes are infrequent. Tune at the
      // edge if you switch hosts.
      'Cache-Control': 'public, max-age=0, s-maxage=3600, must-revalidate',
      // Keep the sitemap out of the index (Aug 2026 GSC review): Google was
      // ranking /sitemap.xml itself as a result (3 impressions at position 3).
      // `noindex` still allows the file to be crawled and its URLs followed —
      // it only stops the XML appearing as a search result in its own right.
      'X-Robots-Tag': 'noindex',
    },
  });
}
