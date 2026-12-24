// 3D lift plan videos on the RMT Solutions Ltd YouTube channel (Nov 2026).
//
// Why: Google shows a video thumbnail in search only for a page whose main
// content is the video, so each video has its own watch page at
// /resources/lift-plan-videos/{slug}. The same videos are also embedded on
// their service pages and the drawing examples hub. Every figure below is
// taken from the RMT engine drawings the video was rendered from.
//
// To add a video: upload it to YouTube, add an entry here (youtubeId, the
// thumbnail in /public/images/videos, duration as ISO 8601) and push. The
// watch page, sitemap entry and schema are built from this list.

const SITE = 'https://www.rmtsafetysolutions.com'

export const LIFT_PLAN_VIDEOS_PATH = '/resources/lift-plan-videos'

export const liftPlanVideos = [
  {
    slug: 'ltm1090-steel-beam-lift-plan-film',
    // 24/12/2026: example briefing film made for the website. Fictional site, not taken from a lift plan's figures,
    // so no weights or duties are quoted here.
    youtubeId: 'Yq5bx_HCIAg',
    notFromPlan: true,
    service: 'mobile-crane',
    serviceHref: '/services/mobile-crane-lift-plans',
    serviceLabel: 'Mobile crane lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-mobile-crane',
    drawingsLabel: 'See mobile crane drawing examples',
    title: 'Steel Beam Lift, Start to Finish: Liebherr LTM 1090-4.2 Crane Lift Plan Film',
    headline: 'Steel beam lift film: a Liebherr LTM 1090-4.2, from the timber skids to bolted in the frame',
    metaTitle: 'Steel Beam Crane Lift Film: LTM 1090-4.2 in 4K',
    metaDescription:
      'A 92-second 4K film: a Liebherr LTM 1090-4.2 sets up, trial lifts a steel beam at 100 mm and lands it between the columns, bolted before release.',
    description:
      'A 4K lift briefing film with voice-over (example lift on a fictional site). A Liebherr LTM 1090-4.2 mobile crane sets up on full outriggers, with a mat under every pad, inside a barriered lift zone. Two load rings are bolted through the top flange, on the centre of the beam. The beam gets a 100 mm trial lift, goes up and round clear of everyone with the slinger on the tag line, and comes down between the columns. Two erectors bolt it up from boom lifts while the crane holds it, and only then are the chains released, from the steel and not from the hook.',
    thumbnail: '/images/videos/ltm1090-steel-beam-lift-plan-film.webp',
    duration: 'PT1M32S',
    uploadDate: '2026-12-24T07:28:00+00:00',
    figures: [
      ['Crane', 'Liebherr LTM 1090-4.2 mobile crane'],
      ['Set-up', 'Full outriggers, a mat under every pad, inside a barriered lift zone'],
      ['Load', 'Steel beam, picked off timber skids'],
      ['Rigging', 'Chains to two load rings bolted through the top flange, on the centre of the beam'],
      ['Trial lift', '100 mm, then stop and check the balance, the rings and the chains'],
      ['Erectors', 'Working from boom lifts, clipped on'],
      ['Release', 'Only when both ends are bolted, from the steel and not from the hook'],
    ],
    chapters: [
      ['0:00', 'The site and the frame'],
      ['0:08', 'Crane set-up on outriggers and mats'],
      ['0:20', 'Two load rings, then a 100 mm trial lift'],
      ['0:35', 'Up and round, clear of everyone'],
      ['0:48', 'Down between the columns'],
      ['1:00', 'Bolted, then the chains released'],
      ['1:16', 'Beam in place'],
    ],
  },
  {
    slug: 'ltc1045-stair-through-window-lift-plan-film',
    // 24/12/2026: example briefing film made for the website, on a fictional site. No weights or duties quoted.
    youtubeId: 'yvg1vX3qC9Q',
    notFromPlan: true,
    service: 'mobile-crane',
    serviceHref: '/services/mobile-crane-lift-plans',
    serviceLabel: 'Mobile crane lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-mobile-crane',
    drawingsLabel: 'See mobile crane drawing examples',
    title: 'A Stair Lifted In Through the Window: Liebherr LTC 1045-3.1 Crane Lift Plan Film',
    headline: 'Compact crane lift film: a timber stair lifted in through the window with a Liebherr LTC 1045-3.1',
    metaTitle: 'Crane Lift Through a Window: LTC 1045-3.1 Film',
    metaDescription:
      'A 104-second 4K film: a Liebherr LTC 1045-3.1 reaches in through a window opening and a chain block lowers a timber stair into place, piece by piece.',
    description:
      'A 4K lift briefing film with voice-over (example lift on a fictional site). There is no way in from above, so a Liebherr LTC 1045-3.1 compact crane telescopes in through the window opening with nothing on the hook. The gaps are checked, the first panel gets a 100 mm trial lift, and then a chain block does the lifting while the crane stands still. Each piece is raised, slewed slowly and lowered by hand into place, with the operative outside its path and nobody underneath.',
    thumbnail: '/images/videos/ltc1045-stair-through-window-lift-plan-film.webp',
    duration: 'PT1M44S',
    uploadDate: '2026-12-24T08:45:00+00:00',
    figures: [
      ['Crane', 'Liebherr LTC 1045-3.1 compact crane, full outriggers on mats'],
      ['Way in', 'Boom telescoped through the window opening with no load on'],
      ['Stop rule', 'Stop if any gap at the opening is under 300 mm'],
      ['Load', 'Timber stair in pieces: landing panels and flights'],
      ['Rigging', 'Chain block on the crane hook; each flight on four slings to four lifting points'],
      ['Trial lift', '100 mm, then check'],
      ['People', 'Chain block operative at least 500 mm outside the piece, nobody underneath'],
    ],
    chapters: [
      ['0:00', 'The job and the crane set-up'],
      ['0:15', 'Boom in through the window, no load on'],
      ['0:26', 'Check the gaps, then a 100 mm trial lift'],
      ['0:41', 'Raised on the chain block'],
      ['0:54', 'One slow slew, then lowered by hand'],
      ['1:06', 'Middle and top flights'],
      ['1:22', 'Stair complete'],
    ],
  },
  {
    slug: 'palfinger-lorry-loader-lift-plan-3d',
    // 29/11/2026: drawn in Blender (rmt-blender-bridge) with a bought Palfinger PK 78002-SH model on the Red Zone film
    // lorry, front and rear outriggers, moving operator and slinger; ElevenLabs voice-over and Eleven Music. An example
    // lift on a fictional site, not taken from a lift plan's figures, so no weights or duties are quoted here.
    youtubeId: 'l2xZQIbw_s8',
    notFromPlan: true,
    service: 'lorry-loader',
    serviceHref: '/services/lorry-loader-lift-plans',
    serviceLabel: 'Lorry loader lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-lorry-loader',
    drawingsLabel: 'See lorry loader drawing examples',
    title: 'Lorry Loader Lifts, Set Up Right: Palfinger PK 78002-SH in 4K',
    headline: 'Lorry loader lift film: a Palfinger PK 78002-SH set up right, from outriggers to landing',
    metaTitle: 'Lorry Loader Lift Film in 4K: Palfinger PK 78002-SH',
    metaDescription:
      'A 28-second 4K film: a Palfinger PK 78002-SH sets up on front and rear outriggers and lands a precast block, the slinger on a tag line clear of the load.',
    description:
      'A 4K film of a lorry loader lift done properly (example lift on a fictional site), with voice-over. A Palfinger PK 78002-SH on an 8x4 rigid puts its front and rear outriggers fully out, every foot on a 600 x 600 pad, before the boom unfolds. It picks a precast concrete block off its own deck on a 4-leg chain, slews out over the near side and lands it beside the vehicle. The operator works the radio remote from a clear position with a full view of the load, and the slinger guides it with a tag line, well clear of its path: nobody stands under the suspended load.',
    thumbnail: '/images/videos/palfinger-lorry-loader-lift-plan-3d-video.webp',
    duration: 'PT28S',
    uploadDate: '2026-11-29T12:35:00+00:00',
    figures: [
      ['Lorry loader', 'Palfinger PK 78002-SH, behind-cab knuckle boom on an 8x4 rigid'],
      ['Outriggers', 'Front and rear pairs fully extended, every foot on a 600 x 600 pad'],
      ['Rigging', '4-leg chain sling to the four lifting eyes'],
      ['Load', 'Precast concrete block, 1.4 x 0.8 x 0.8 m, picked off the deck and landed beside the vehicle'],
      ['Operator', 'Radio remote, standing clear with a full view of the load'],
      ['Slinger', 'Tag line from the block, outside the load path throughout'],
    ],
    chapters: [
      ['0:00', 'Outriggers out, front and rear, onto pads'],
      ['0:04', 'Boom unfolds over the load'],
      ['0:08', 'Chains on, the block lifted clear'],
      ['0:10', 'Slewed out, the slinger on the tag line'],
      ['0:14', 'Landed beside the vehicle'],
      ['0:20', 'Lorry loader lifts, set up right'],
    ],
  },
  {
    slug: 'ltm1040-rooftop-plant-lift-plan-3d',
    // 28/11/2026: the first lift plan film at the new standard - drawn in Blender (rmt-blender-bridge) with a bought,
    // film-grade Liebherr LTM 1040-2.1 model following the RMT film engine's own positions frame by frame; captions,
    // ElevenLabs voice-over and the approved orchestral track. Example plan RMT-EX-LTM1040 Rev A (fictional site).
    youtubeId: 'Z_sIVm9h7pE',
    service: 'mobile-crane',
    serviceHref: '/services/mobile-crane-lift-plans',
    serviceLabel: 'Mobile crane lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-mobile-crane',
    title: 'Mobile Crane Lift Plan in 3D: Liebherr LTM 1040-2.1 Rooftop Plant Lift',
    headline: 'Mobile crane lift plan film: a Liebherr LTM 1040-2.1 lands an air handling unit on a roof',
    metaTitle: 'LTM 1040-2.1 Rooftop Lift Plan Film in 4K',
    metaDescription:
      'An 88-second 4K film of an RMT lift plan: a Liebherr LTM 1040-2.1 sets up, lifts a 1,800 kg unit off a wagon and lands it on a roof at 40.9%.',
    description:
      'A 4K film from an RMT Solutions mobile crane lift plan (example job on a fictional site), with voice-over. A Liebherr LTM 1040-2.1 sets up on its outriggers on mats inside the barriers, raises its boom off its rest, slews to the lift and telescopes to 20.3 m with 6.5 t of counterweight. The hook comes down on the signaller’s signal, the slinger puts the master link of the 4-leg chain on the hook and walks clear, and the 1,800 kg air handling unit is picked off the flatbed at 8 m radius, hoisted clear of the roof edge protection, luffed out to the 14 m landing radius and lowered onto the roof: 1,918 kg gross, 40.9% utilisation of the Liebherr EN 13000 duty chart at the 15 m maximum radius.',
    thumbnail: '/images/videos/ltm1040-rooftop-ahu-lift-plan-3d-video.webp',
    duration: 'PT1M28S',
    uploadDate: '2026-11-28T18:00:00+00:00',
    figures: [
      ['Crane', 'Liebherr LTM 1040-2.1'],
      ['Configuration', '20.3 m main boom, 6.5 t counterweight, 6.27 x 6.00 m outrigger base on mats, working over the side'],
      ['Load', '1,800 kg air handling unit on a 4-leg grade 8 chain'],
      ['Gross load', '1,918 kg including the chains and the hook'],
      ['Lift', 'Picked off the flatbed at 8 m, luffed out to land on the roof at 14 m'],
      ['Duty', '4.7 t on the Liebherr EN 13000 chart at the 15 m maximum radius'],
      ['Utilisation', '40.9%'],
    ],
    chapters: [
      ['0:00', 'Every lift plan, now a film'],
      ['0:07', 'Crane set-up on outriggers and mats'],
      ['0:16', 'Boom up and telescoped out'],
      ['0:24', 'Hook down to the load'],
      ['0:34', 'Master link on the hook, slack taken up'],
      ['0:40', 'Slinger walks clear'],
      ['0:46', 'Hoist clear of the roof edge protection'],
      ['1:00', 'Jib down, luffing out to 14 m'],
      ['1:07', 'Lowered onto the roof'],
    ],
  },
  {
    slug: 'steelcad-steel-erection-lift-plan-3d',
    // SteelCAD showcase film (15/11/2026): model, erection sequence, schedule, duty check, drawings and two 4K lifts
    youtubeId: 'K38crUibURo',
    service: 'steel-erection',
    serviceHref: '/services/steel-erection',
    serviceLabel: 'Steel erection lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-steel',
    drawingsLabel: 'See steel erection drawing examples',
    title: 'From Steel Model to Safe Lift: SteelCAD Erection Sequence to 4K Lift Plan Film',
    headline: 'From steel model to safe lift: a steel frame planned in SteelCAD and lifted in 3D',
    metaTitle: 'SteelCAD to Steel Erection Lift Plan in 3D',
    metaDescription:
      'A 2:41 4K film: a steel frame modelled in SteelCAD, sequenced bay by bay, checked against the Liebherr duty chart and erected lift by lift in 3D.',
    description:
      'How RMT Solutions takes a structural steel frame from model to lift plan in one joined-up process (example job, fictional site). The frame is modelled in SteelCAD, our own bespoke steel modelling software, and broken into four erection stages: columns, grid-line beams, then bay by bay. Each piece carries its mark, section and length into the steel schedule, lift weights come from the fabricator’s schedule, and every lift is checked against the Liebherr duty chart. The drawing engine then produces the elevation, plan, rigging and 3D views and a 4K film of each lift: a Liebherr LTM 1090-4.2 sets up on mats, the slinger hooks on to two load rings and walks clear, and each UB 406x178x60 is lifted, slewed and landed while erectors in boom lifts, harnessed and clipped on, bolt it up.',
    thumbnail: '/images/videos/steelcad-steel-erection-lift-plan-3d-video.webp',
    duration: 'PT2M41S',
    uploadDate: '2026-11-15T13:06:01+00:00',
    figures: [
      ['Model', 'SteelCAD: 9 x UC 203x203x46 columns, 12 x UB 406x178x60 beams, 4 erection stages'],
      ['Crane', 'Liebherr LTM 1090-4.2, working over the side, 30.0 m main boom, 22.5 t counterweight, on mats'],
      ['Rigging', 'Two RUD VLBG-PLUS M20 load rings through the top flange, 2-leg chain'],
      ['Gross load', '760 kg including the rigging and the hook block'],
      ['Lift A', '17.1 m landing radius, 6.0 t published duty, 12.7% utilisation'],
      ['Lift B', '24.0 m landing radius, 4.4 t published duty, 17.3% utilisation'],
    ],
    chapters: [
      ['0:00', 'From steel model to safe lift'],
      ['0:10', 'Modelled in SteelCAD'],
      ['0:23', 'Erection sequence'],
      ['0:40', 'Steel schedule and lift weights'],
      ['0:58', 'Crane duty check'],
      ['1:18', 'Lift plan drawings'],
      ['1:29', '4K briefing film: crane set-up'],
      ['1:44', 'The lift, landing and bolting'],
      ['2:05', 'Bay by bay'],
      ['2:22', 'Written and checked by a CPCS Appointed Person'],
    ],
  },
  {
    slug: 'mobile-crane-lift-plan-3d',
    // 4K remake from the same plan (14/11/2026); the old 32-second clip was wMi5sEyQtZo
    youtubeId: '3J1mctZtIuY',
    shortId: 'Ft0izRCwVkM',
    service: 'mobile-crane',
    serviceHref: '/services/mobile-crane-lift-plans',
    serviceLabel: 'Mobile crane lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-mobile-crane',
    title: 'Mobile Crane Lift Plan in 3D: Rooftop Plant Lift, Set-Up to Landing',
    headline: 'Mobile crane lift plan example: set-up to a rooftop landing in 3D',
    metaTitle: 'Mobile Crane Lift Plan Example in 3D',
    metaDescription:
      'A 76-second 4K video of an RMT mobile crane lift plan: a Liebherr LTM 1100-5.2 sets up, lifts a 4,200 kg unit and lands it on a roof at 44.7%.',
    description:
      'A 4K film from an RMT Solutions mobile crane lift plan (example job). A Liebherr LTM 1100-5.2 sets its outriggers down on mats, raises, slews and telescopes its boom, and picks a 4,200 kg air handling unit off the delivery vehicle at 9 m radius on a 4-leg chain. The unit is hoisted clear of the roof edge protection, the crane luffs out to the 16 m landing radius on the signaller’s jib-down signal and lowers it onto the roof, at 44.7% utilisation of the Liebherr duty chart.',
    thumbnail: '/images/videos/mobile-crane-lift-plan-3d-video.webp',
    duration: 'PT1M16S',
    uploadDate: '2026-11-14T07:25:00+00:00',
    figures: [
      ['Crane', 'Liebherr LTM 1100-5.2'],
      ['Configuration', '22.7 m main boom, 11.5 t counterweight, 7.36 x 7.00 m outrigger base'],
      ['Load', '4,200 kg air handling unit'],
      ['Gross load', '4,691 kg including the hook block and 4-leg chain'],
      ['Lift', 'Picked off the vehicle at 9 m, luffed out to land on the roof at 16 m'],
      ['Duty', '10.5 t on the Liebherr duty chart at the 16 m landing radius'],
      ['Utilisation', '44.7%'],
    ],
    chapters: [
      ['0:00', 'Example mobile crane lift plan in 3D: outriggers down on mats'],
      ['0:09', 'Crane set-up: boom raised, slewed to the lift and telescoped'],
      ['0:21', 'Hook down to the unit, master link on, slack taken up'],
      ['0:37', 'Slinger clear, unit lifted off the vehicle and over the roof edge protection'],
      ['0:54', 'Jib down: luffed out from 9 m to the 16 m landing radius'],
      ['1:06', 'Lowered onto the roof'],
    ],
  },
  {
    slug: 'excavator-manhole-ring-lift-plan-3d',
    // 4K remake from the same plan (14/11/2026); the old clip was KlJdCd7L2os
    youtubeId: 'jXreupn1uX8',
    shortId: 'o5L6eKf9tWY',
    service: 'excavator',
    serviceHref: '/services/excavator-lift-plans',
    serviceLabel: 'Excavator lift plans',
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-excavator-manhole',
    title: 'Excavator Lift Plan in 3D: Manhole Ring into a Manhole Box',
    headline: 'Excavator lift plan example: lowering a manhole ring into a manhole box',
    metaTitle: 'Excavator Lift Plan Example: Manhole Ring',
    metaDescription:
      'A 32-second 4K video of an RMT excavator lift plan: a Cat 320 GC, bucket off, lowering a 1,760 kg chamber ring into a manhole box at 42.7% utilisation.',
    description:
      'A 4K film from an RMT Solutions excavator lift plan (example job). A Cat 320 GC with the bucket off lifts a 1,760 kg chamber ring from the quick hitch lifting eye on a 3-leg chain, slews it round at 6.0 m radius and lowers it into a steel manhole box with edge protection, onto the ring already in place, at 42.7% utilisation of the Caterpillar lift capacity chart.',
    thumbnail: '/images/videos/excavator-manhole-ring-lift-plan-3d-video.webp',
    duration: 'PT32S',
    uploadDate: '2026-11-14T07:30:00+00:00',
    figures: [
      ['Excavator', 'Cat 320 GC, bucket off, lifting from the quick hitch eye'],
      ['Load', '1,760 kg concrete chamber ring (Marshalls DN1800 x 1000)'],
      ['Gross load', '2,069 kg including the quick hitch, eye shackle and 3-leg chain'],
      ['Duty', '4,850 kg on the Caterpillar lift capacity chart at 6.0 m radius'],
      ['Utilisation', '42.7%'],
      ['Set-down', 'Into a manhole box with edge protection, inside the exclusion zone'],
    ],
    chapters: [
      ['0:00', 'Example excavator lift plan in 3D: the ring rigged on a 3-leg chain'],
      ['0:10', 'Lifted from the quick hitch eye and slewed to the manhole box at 6.0 m'],
      ['0:20', 'Lowered into the manhole box onto the ring below'],
    ],
  },
  {
    slug: 'telehandler-steel-lift-plan-3d',
    // 4K remake from the same plan (14/11/2026); the old 42-second clip was 4cmF00VQ_nA
    youtubeId: 'qOZiQFeOCFM',
    shortId: 'Bi9pNT5u6Hw',
    service: 'telehandler',
    serviceHref: '/services/telehandler-lift-plans',
    serviceLabel: 'Telehandler lift plans',
    // The hub's telehandler examples are a different job, so the link says so
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-telehandler',
    drawingsLabel: 'See telehandler drawing examples',
    title: 'Telehandler Lift Plan in 3D: Steel off the Wagon to the Crane, Stage by Stage',
    headline: 'Telehandler lift plan example: steel from the wagon to the crane, stage by stage',
    metaTitle: 'Telehandler Lift Plan Example in 3D',
    metaDescription:
      'A 72-second 4K video of an RMT telehandler lift plan: a JCB 540-170 takes 841 kg of steel off the wagon, to the laydown and into the crane’s reach.',
    description:
      'A 4K film from an RMT Solutions telehandler lift plan (example job), stage by stage. A JCB 540-170 on forks lifts 2 x UB 406x178x60 at 7.0 m (841 kg) clear of the delivery vehicle’s bed and backs straight off, goes through the opened barrier to the steel laydown, then takes the steel to the staging point inside a Liebherr LTM 1090-4.2’s 16 m reach, sets it down and backs the forks out.',
    thumbnail: '/images/videos/telehandler-steel-lift-plan-3d-video.webp',
    duration: 'PT1M12S',
    uploadDate: '2026-11-14T07:43:00+00:00',
    figures: [
      ['Telehandler', 'JCB 540-170 on forks, working on its tyres'],
      ['Load', '2 x UB 406x178x60 at 7.0 m: 841 kg'],
      ['Reach', '2.0 m from the front tyre face'],
      ['Capacity', 'JCB rates 1,000 kg out to 5.68 m reach on tyres'],
      ['Stages', 'Off the delivery vehicle, to the steel laydown, to the crane’s staging point'],
      ['Crane', 'Liebherr LTM 1090-4.2: 16 m reach, 6.7 t at 16 m on its duty chart'],
    ],
    chapters: [
      ['0:00', 'Stage 1: a JCB 540-170 lifts 2 x UB 406x178x60 (841 kg) off the delivery vehicle and backs off'],
      ['0:20', 'Stage 2: through the barrier to the steel laydown'],
      ['0:43', 'Stage 3: to the crane’s staging point, set down and forks out'],
    ],
  },
  {
    slug: 'lorry-loader-cabin-lift-plan-3d',
    youtubeId: 'DcLbJ6X78SE',
    shortId: '6zRUXq-9NTk',
    service: 'lorry-loader',
    serviceHref: '/services/lorry-loader-lift-plans',
    serviceLabel: 'Lorry loader lift plans',
    // The hub's lorry loader examples are a different job, so the link says so
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-lorry-loader',
    drawingsLabel: 'See lorry loader drawing examples',
    title: 'Lorry Loader (HIAB) Lift Plan Example: Cabin Lift in 3D',
    headline: 'Lorry loader lift plan example: a HIAB lifting a welfare cabin off its bed',
    metaTitle: 'Lorry Loader (HIAB) Lift Plan Example in 3D',
    metaDescription:
      'A 32-second 3D video of an RMT lorry loader lift plan: a Fassi F545RA.2.26 lifting a 2,145 kg welfare cabin on a 4-leg chain at 52.1% utilisation.',
    description:
      'A 3D view from an RMT Solutions lorry loader lift plan (example job). A Fassi F545RA.2.26 loader crane, stabilisers down on mats, lifts a 2,145 kg welfare cabin off its bed on a 4-leg chain and sets it down behind the wagon at 10.15 m, at 52.1% utilisation of the Fassi duty chart.',
    thumbnail: '/images/videos/lorry-loader-cabin-lift-plan-3d-video.webp',
    duration: 'PT32S',
    uploadDate: '2026-11-10T20:40:00+00:00',
    figures: [
      ['Loader crane', 'Fassi F545RA.2.26, behind-cab knuckle boom, working over the rear'],
      ['Load', '16 ft welfare cabin, 2,145 kg (published weight)'],
      ['Gross load', '2,190 kg including the 4-leg chain, direct to the four lifting points'],
      ['Duty', '4,200 kg on Fassi chart DE15852 at the 10.15 m published duty point'],
      ['Utilisation', '52.1%'],
      ['Set-up', 'Stabilisers down on mats, exclusion zone barrier, loader crane operator and slinger / signaller'],
    ],
    chapters: [
      ['0:00', 'The lift in 3D, drawn from an RMT lorry loader lift plan'],
      ['0:05', 'The loader crane: Fassi F545RA.2.26, behind-cab knuckle boom, stabilisers down on mats'],
      ['0:10', 'The load: a 2,145 kg welfare cabin, gross load 2,190 kg on a 4-leg chain to the four lifting points'],
      ['0:16', 'The duty check: 4,200 kg at 10.15 m on Fassi chart DE15852, 52.1% utilisation'],
      ['0:21', 'The exclusion zone barrier layout, loader crane operator and slinger / signaller'],
      ['0:28', 'Lift plans by a CPCS A61 Appointed Person'],
    ],
  },
  {
    slug: 'steel-erection-lift-plan-3d',
    // 4K remake from the same plan (13/11/2026); the old 32-second clip was Kgj5C6VnNmE
    youtubeId: 'BbO2ErzZgJo',
    shortId: 'EQJ3SZKU7b0',
    service: 'steel-erection',
    serviceHref: '/services/steel-erection',
    serviceLabel: 'Steel erection lift plans',
    // The hub's steel examples are a different job, so the link says so
    drawingsAnchor: '/resources/lift-plan-drawing-examples#examples-steel',
    drawingsLabel: 'See steel erection drawing examples',
    title: 'Steel Erection Lift Plan in 3D: Mobile Crane Set-Up to Bolted Beam',
    headline: 'Steel erection lift plan example: a mobile crane erecting a steel frame',
    metaTitle: 'Steel Erection Lift Plan Example in 3D',
    metaDescription:
      'An 86-second 4K video of an RMT steel erection lift plan: crane set-up, slinging, the lift at 17.3% utilisation and bolting from access platforms.',
    description:
      'Part 2 of the steel delivery example, in 4K: the whole lift from an RMT Solutions steel erection lift plan (example job). A Liebherr LTM 1090-4.2, working over the side on mats, raises, slews and telescopes its boom, the hook comes down to a UB 406x178x60 at the telehandler’s staging point and the slinger hooks on to two load rings through the top flange. The beam is lifted at 16 m radius, slewed to the connection at the 24 m landing radius at 17.3% utilisation of the Liebherr duty chart, lowered on and bolted from the access platforms, bolts by hand first and then the impact wrench.',
    thumbnail: '/images/videos/steel-erection-lift-plan-3d-video.webp',
    duration: 'PT1M26S',
    uploadDate: '2026-11-13T23:16:00+00:00',
    figures: [
      ['Crane', 'Liebherr LTM 1090-4.2, working over the side, outriggers on mats'],
      ['Configuration', '30.0 m main boom, 22.5 t counterweight'],
      ['Load', 'UB 406x178x60, 7.0 m, 421 kg'],
      ['Rigging', 'Two RUD VLBG-PLUS M20 load rings through the top flange at 200 mm centres, 2-leg chain with 3 m legs'],
      ['Gross load', '760 kg including the rigging and the hook block'],
      ['Duty', '4.4 t on the Liebherr chart at the 24 m landing radius'],
      ['Utilisation', '17.3%'],
    ],
    chapters: [
      ['0:00', 'Example steel erection lift plan in 3D'],
      ['0:09', 'Crane set-up: boom raised, slewed to the lift and telescoped'],
      ['0:21', 'Hook down to the beam, master link on, slack taken up'],
      ['0:37', 'Slinger clear, beam lifted at 16 m radius'],
      ['0:54', 'Slewed to the connection at 24 m radius and lowered on'],
      ['1:06', 'Bolted from the access platforms: bolts by hand, then the impact wrench'],
    ],
  },
  {
    slug: 'spider-crane-lift-plan-3d',
    youtubeId: 'k1nBfjiUt0Q',
    service: 'spider-crane',
    serviceHref: '/services/lift-plans',
    serviceLabel: 'Lift plans for every machine',
    title: 'Spider Crane Lift Plan in 3D: Air Handling Unit Lift and Unhooking',
    headline: 'Spider crane lift plan example: an air handling unit lift in 3D',
    metaTitle: 'Spider Crane Lift Plan Example in 3D',
    metaDescription:
      'A 69-second 4K video of an RMT spider crane lift plan: a Maeda MC305C-3 lifting an 800 kg air handling unit at 4.0 m, 57.8% utilisation.',
    description:
      'A 4K film from an RMT Solutions spider crane lift plan (example job). A Maeda MC305C-3 spider crane, outriggers at their maximum spread, lifts an 800 kg air handling unit on a 2-leg round sling at 4.0 m radius, slews it 50 degrees and lowers it to the set-down, at 57.8% utilisation of Maeda\u2019s rated total load chart. The slinger / signaller signals each movement, then walks in once the slack is off and unhooks both legs.',
    thumbnail: '/images/videos/spider-crane-lift-plan-3d-video.webp',
    duration: 'PT1M9S',
    uploadDate: '2026-11-14T07:46:00+00:00',
    figures: [
      ['Crane', 'Maeda MC305C-3 spider crane, 8.1 m boom, outriggers at maximum (4.8 m base)'],
      ['Load', '800 kg air handling unit'],
      ['Gross load', '832 kg including the hook and rigging'],
      ['Duty', '1.44 t on Maeda\u2019s rated total load chart at 4.0 m radius'],
      ['Utilisation', '57.8%'],
      ['Rigging', '2-leg round sling, unhooked by the slinger once the load is landed and the legs are slack'],
    ],
    chapters: [
      ['0:00', 'Example spider crane lift plan in 3D: slinger clear of the load'],
      ['0:10', 'Lifted at 4.0 m radius and slewed 50 degrees'],
      ['0:26', 'Lowered to the set-down'],
      ['0:36', 'Slack off, the slinger unhooks both legs'],
      ['0:59', 'Slinger clear: lift complete'],
    ],
  },
  {
    slug: 'mobile-tower-crane-lift-plan-3d',
    youtubeId: 'UuAF5W3U4y0',
    service: 'tower-crane',
    serviceHref: '/services/tower-crane',
    serviceLabel: 'Tower crane lift plans',
    title: 'Mobile Tower Crane Lift Plan in 3D: Precast Stair Flight at 24 m',
    headline: 'Mobile tower crane lift plan example: a precast stair flight at 24 m in 3D',
    metaTitle: 'Mobile Tower Crane Lift Plan Example in 3D',
    metaDescription:
      'A 70-second 4K video of an RMT mobile tower crane lift plan: a Spierings SK597-AT4 lifting a 1,800 kg stair flight at 24 m, 56.0% utilisation.',
    description:
      'A 4K film from an RMT Solutions mobile tower crane lift plan (example job). A Spierings SK597-AT4 self-erecting mobile tower crane, rigged with its 48 m jib on its 6.925 x 7.00 m outrigger base, lifts a 1,800 kg precast concrete stair flight off the delivery trailer at 24 m radius on a 2-leg chain, slews it 50 degrees and lowers it to the set-down, at 56.0% utilisation of Spierings\u2019 load chart. The slinger / signaller signals from her position clear of the load\u2019s path, then unhooks both legs once the slack is off.',
    thumbnail: '/images/videos/mobile-tower-crane-lift-plan-3d-video.webp',
    duration: 'PT1M10S',
    uploadDate: '2026-11-14T07:49:00+00:00',
    figures: [
      ['Crane', 'Spierings SK597-AT4 mobile tower crane, 48 m jib, 26 m under-jib height'],
      ['Set-up', '6.925 x 7.00 m outrigger base on mats'],
      ['Load', '1,800 kg precast concrete stair flight'],
      ['Gross load', '1,817 kg including the 2-leg 10 mm grade 10 chain and shackles'],
      ['Duty', '3,245 kg on Spierings\u2019 load chart at the 24 m published point'],
      ['Utilisation', '56.0%'],
    ],
    chapters: [
      ['0:00', 'Example mobile tower crane lift plan in 3D: slinger to her position'],
      ['0:13', 'Lifted at 24 m radius and slewed 50 degrees'],
      ['0:25', 'Lowered to the set-down'],
      ['0:35', 'Slack off, the slinger unhooks both legs'],
      ['1:00', 'Slinger clear: lift complete'],
    ],
  },
]

export function liftPlanVideoUrl(video) {
  return `${SITE}${LIFT_PLAN_VIDEOS_PATH}/${video.slug}`
}

// VideoObject for structured data. Every page that shows the video emits it;
// the watch page is the one Google is expected to index the video against.
export function videoObject(video) {
  const watchUrl = liftPlanVideoUrl(video)
  return {
    '@type': 'VideoObject',
    '@id': `${watchUrl}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${SITE}${video.thumbnail}`, `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`],
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    url: watchUrl,
    inLanguage: 'en-GB',
    isFamilyFriendly: true,
    publisher: {
      '@type': 'Organization',
      name: 'RMT Solutions Ltd',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/images/og-lift-planning.jpg` },
    },
    hasPart: video.chapters.map(([time, name], i) => {
      const toSec = (t) => t.split(':').reduce((m, s) => m * 60 + Number(s), 0)
      const start = toSec(time)
      const next = video.chapters[i + 1]
      // ISO 8601 duration, e.g. PT32S or PT1M26S
      const dur = video.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) || []
      const total = Number(dur[1] || 0) * 3600 + Number(dur[2] || 0) * 60 + Number(dur[3] || 0)
      const end = next ? toSec(next[0]) : total
      return {
        '@type': 'Clip',
        name,
        startOffset: start,
        endOffset: end,
        url: `https://www.youtube.com/watch?v=${video.youtubeId}&t=${start}`,
      }
    }),
  }
}
