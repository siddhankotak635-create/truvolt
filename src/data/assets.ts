/**
 * Every image the site uses, served locally from /public/images.
 * Keys are logical names; the comment gives the original truvolt.com upload
 * the file was downloaded from, so mockup URLs can be mapped back.
 * Intrinsic sizes are included so next/image can be used without `fill`.
 */
export type ImageAsset = { src: string; width: number; height: number };

const img = (src: string, width: number, height: number): ImageAsset => ({ src, width, height });

export const images = {
  /** elementor/thumbs/Logo-white-1-….png (white on transparent; nav renders it black via filter) */
  logoWhite: img('/images/logo-white.png', 154, 42),

  /** Home hero: real substation power transformer (Wikimedia Commons, ChristianSW, CC0).
   *  The grade (saturate .85, contrast 1.05) is baked into the file, so no CSS filter is needed
   *  on a full-screen photo that is re-clipped while scrolling. */
  heroTransformer: img('/images/real-hero-substation-transformer-graded.jpg', 2400, 1802),

  /** Product photography (2026/05 + 2026/06 product uploads) */
  distribution: img('/images/distribution-transformers.jpg', 1280, 853),
  /** Real photos replacing AI-looking ones (client feedback). Sources and licences: see photoCredits. */
  /** Unsplash, Gez Xavier Mansfield */
  power: img('/images/real-power-transformer.jpg', 1500, 2400),
  /** Pexels, Kateryna Babaieva (steel melt shop) */
  furnace: img('/images/real-furnace-melt-shop.jpg', 2400, 1600),
  /** Wikimedia Commons, Rotkaeppchen68, CC BY-SA 3.0 (credited) */
  dry: img('/images/real-dry-type-cast-resin.jpg', 2400, 1800),
  /** Unsplash, American Public Power Association */
  auto: img('/images/real-auto-substation-transformer.jpg', 2400, 1800),
  /** Unsplash, American Public Power Association */
  turnkey: img('/images/real-substation-yard.jpg', 2400, 1600),

  /** New product lines (client review, Dec 2026). Earthing, isolation, lighting and saltbath use
   * stand-in photos (no usable photo of that exact unit); the client can swap in their own later. */
  /** Pexels, Willians Huerta (rolling mill roller tables) */
  rollingMill: img('/images/real-rolling-mill.jpg', 2400, 1600),
  /** Wikimedia Commons, Ordercrazy, CC0 (substation transformer, stand-in) */
  earthing: img('/images/real-earthing-transformer.jpg', 2400, 1800),
  /** Wikimedia Commons, Cjp24, CC BY-SA 4.0 (credited; indoor transformer and switchgear, stand-in) */
  isolation: img('/images/real-isolation-transformer.jpg', 2400, 1800),
  /** Unsplash, Fahim Junaid (compact package transformer, stand-in) */
  lighting: img('/images/real-lighting-transformer.jpg', 2400, 1800),
  /** Pexels, roselino rocha (heat-treatment furnace, stand-in) */
  saltbath: img('/images/real-saltbath-furnace.jpg', 2400, 1600),

  /** Other equipment (/products) */
  /** Pexels, Michael Pointner (instrument transformers) */
  ctpt: img('/images/real-ct-pt.jpg', 2400, 1600),
  /** Pexels, Shameer Vayalakkad Hydrose (MV switchgear room) */
  vcb: img('/images/real-vcb-switchgear.jpg', 2400, 1346),
  /** Wikimedia Commons, Blacky-CS, CC BY-SA 4.0 (credited; busbar trunking) */
  busduct: img('/images/real-bus-duct.jpg', 2400, 1800),

  /** 2026/05/home-1.jpg (NOT the 2026/06 one; see home1Truck) */
  home1: img('/images/home-1.jpg', 1280, 853),
  /** 2026/06/home-1.jpg (truck photo; differs from the 2026/05 home1) */
  home1Truck: img('/images/home-1-truck.jpg', 1280, 853),
  /** 2026/05/Home-last-1024x682.jpg (CTA band image) */
  homeLast: img('/images/home-last.jpg', 1024, 682),
  /** 2026/06/about-1.jpg */
  about1: img('/images/about-1.jpg', 1280, 853),
  /** 2026/05/engieering-process.jpg (core stacking) */
  engineeringProcess: img('/images/engineering-process.jpg', 984, 726),
  /** 2026/05/young-successful-technician-or-repairman-of-industrial-machines.jpg */
  technician: img('/images/technician.jpg', 1280, 853),
  industrialPlantNight: img('/images/industrial-plant-at-night.jpg', 1280, 853),

  /** Home process timeline (real photos) */
  /** Pexels, Mikael Blomkvist */
  processConsultation: img('/images/real-process-consultation.jpg', 1600, 2400),
  /** Wikimedia Commons, Shriram, CC BY-SA 3.0 (credited) */
  processWinding: img('/images/real-process-coil-winding.jpg', 2400, 1349),
  /** Wikimedia Commons, Judgefloro, CC0 */
  processDispatch: img('/images/real-process-dispatch.jpg', 2400, 1800),

  /** 2026/06/quality-policy-process-{1-1,3,6,8}.jpg */
  qualityProcess1: img('/images/quality-process-1.jpg', 984, 726),
  qualityProcess3: img('/images/quality-process-3.jpg', 984, 726),
  qualityProcess6: img('/images/quality-process-6.jpg', 984, 726),
  qualityProcess8: img('/images/quality-process-8.jpg', 984, 726),

  /** 2026/06/For-*.jpg (Portfolio segments) */
  forPowerUtilities: img('/images/for-power-utilities.jpg', 1280, 853),
  forIndustrialPlants: img('/images/for-industrial-plants.jpg', 1280, 853),
  forInfrastructure: img('/images/for-infrastructure-developers.jpg', 1280, 853),
  forExport: img('/images/for-export-markets.jpg', 1280, 853),
} as const;

/**
 * Client logos (Wikimedia Commons, rasterised to PNG). Sized for the 96px x 220px logo box at 2x
 * (fit inside 440 x 192) and palette-quantised with sharp; about 28 KB for all six.
 */
export const logos = {
  sail: img('/images/logos/sail.png', 183, 192),
  hpcl: img('/images/logos/hpcl.png', 151, 192),
  indianoil: img('/images/logos/indianoil.png', 161, 192),
  larsenToubro: img('/images/logos/larsen-toubro.png', 192, 192),
  tataMotors: img('/images/logos/tata-motors.png', 440, 50),
  apspdcl: img('/images/logos/apspdcl.png', 147, 192),
} as const;

/**
 * Portfolio film, self-hosted from /public/video (faststart mp4, no audio, about 14s).
 * Source: Pexels "Electricians Working at Substation" (id 10151854) by Videas Cl, Pexels licence (free to use).
 * https://www.pexels.com/video/electricians-working-at-substation-10151854/
 * Files are Pexels' own renditions: 10151854-hd_1280_720_24fps.mp4 (5.0 MB, ~2.8 Mbps) and
 * 10151854-sd_960_540_24fps.mp4 (2.6 MB, ~1.5 Mbps). The 1920x1080 file (9.3 MB, ~5.3 Mbps) was dropped:
 * Pexels offers no lower-bitrate 1080p, and in-browser re-encodes at ~2.2 Mbps scored below the 720p.
 * Poster: images.pexels.com/videos/10151854/pexels-photo-10151854.jpeg?w=1280.
 */
export const media = {
  /** 1280x720, used from 1100px up */
  heroVideo: '/video/substation-720.mp4',
  /** 960x540, used below 1100px */
  heroVideoSd: '/video/substation-540.mp4',
  /** Poster frame for the film (1280x720) */
  heroPoster: '/images/film-poster.jpg',
} as const;

/** Exact next/image props an above-the-fold image renders with, so getImageProps(spec) yields the same URL. */
export type CriticalImage = {
  src: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
};

/** Film poster: FilmHero renders `getImageProps(filmPoster).props.src` as the <video> poster. */
export const filmPoster: CriticalImage = { src: media.heroPoster, width: 1280, height: 720 };

/**
 * Each route's above-the-fold image(s), with the props the page renders them with. Pass a spec to
 * next/image `getImageProps({ ...spec, alt: '' })` and preload `props.srcSet`/`props.sizes` (or
 * `props.src` when there is no srcSet) to hit the same cache entry as the page.
 * Quality and Contact open on text-only heroes.
 */
export const criticalImageSpecs: Record<string, CriticalImage[]> = {
  '/': [{ src: images.heroTransformer.src, fill: true, sizes: '100vw' }],
  '/about': [{ src: images.about1.src, width: images.about1.width, height: images.about1.height, sizes: '100vw' }],
  '/products': [{ src: images.distribution.src, fill: true, sizes: '(min-width: 1100px) 50vw, 100vw' }],
  '/portfolio': [filmPoster],
  '/quality': [],
  '/contact': [],
};

/** Route → above-the-fold image src (public paths). See criticalImageSpecs for the render props. */
export const criticalImages: Record<string, string[]> = Object.fromEntries(
  Object.entries(criticalImageSpecs).map(([route, list]) => [route, list.map((i) => i.src)]),
);

export type ImageKey = keyof typeof images;
export type LogoKey = keyof typeof logos;

/**
 * Photos whose licence requires a visible credit (CC BY-SA). Shown in the footer.
 * CC0 / Pexels / Unsplash images need no credit and are not listed.
 */
export const photoCredits = [
  { author: 'Rotkaeppchen68', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Gie%C3%9Fharztransformator_400_kVA.jpg' },
  { author: 'Shriram', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Engineer_inspecting_the_winding_machine.jpg' },
  { author: 'Cjp24', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:11-Transformateur_%C3%A9lectrique_et_cellules_de_20_kV.jpg' },
  { author: 'Blacky-CS', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Sample_busbar_trunking_system.jpg' },
] as const;
