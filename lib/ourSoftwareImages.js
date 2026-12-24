import { IMAGE_RIGHTS } from '@/lib/imageRights'

const SITE = 'https://www.rmtsafetysolutions.com'

/**
 * Images from RMT's own software (LiftDraft 3D CAD and the lift planning
 * software), shown in the "How RMT plans and reviews lifts" section.
 * Used for ImageObject structured data and the image sitemap so Google can
 * associate them with the pages they appear on. All are RMT-made, so the
 * RMT image rights apply.
 */
export const OUR_SOFTWARE_IMAGES = [
  {
    src: '/images/our-software/liftdraft-3d-cad.webp',
    name: 'LiftDraft 3D CAD: mobile crane lift model',
    caption: 'LiftDraft, the 2D and 3D CAD system built by RMT Solutions, modelling a mobile crane lift on outrigger mats',
    width: 1226,
    height: 853,
  },
  {
    src: '/images/our-software/mobile-crane-ltm1090-model.webp',
    name: 'Liebherr LTM 1090-4.2 mobile crane 3D model',
    caption: '3D model of a Liebherr LTM 1090-4.2 mobile crane on its outriggers, from the RMT plant library',
    width: 1600,
    height: 900,
  },
  {
    src: '/images/our-software/lorry-loader-hiab-cabin-model.webp',
    name: 'HIAB lorry loader cabin lift 3D model',
    caption: '3D model of a HIAB X-HiPro 858 EP-6 lorry loader stacking site cabins, from the RMT plant library',
    width: 1600,
    height: 900,
  },
  {
    src: '/images/our-software/telehandler-jcb-540-140-model.webp',
    name: 'JCB 540-140 telehandler 3D model',
    caption: '3D model of a JCB 540-140 telehandler with its stabilisers down, from the RMT plant library',
    width: 1600,
    height: 900,
  },
  {
    src: '/images/our-software/excavator-volvo-ecr145el-model.webp',
    name: 'Volvo ECR145EL excavator lifting 3D model',
    caption: '3D model of a Volvo ECR145EL excavator, bucket off, with a chain sling on the lifting eye, from the RMT plant library',
    width: 1600,
    height: 900,
  },
]

export const ourSoftwareImageUrls = () => OUR_SOFTWARE_IMAGES.map((i) => `${SITE}${i.src}`)

export const ourSoftwareImageObjects = () =>
  OUR_SOFTWARE_IMAGES.map((i) => ({
    '@type': 'ImageObject',
    contentUrl: `${SITE}${i.src}`,
    url: `${SITE}${i.src}`,
    name: i.name,
    caption: i.caption,
    width: i.width,
    height: i.height,
    ...IMAGE_RIGHTS,
  }))
