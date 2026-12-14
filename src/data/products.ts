import { images, type ImageAsset } from './assets';

/**
 * The eleven product lines. The first six are copied verbatim from the
 * `PRODUCTS` array in `Truvolt Product.dc.html` (image URLs swapped for
 * local paths). The last five (rolling mill to saltbath) were added after the
 * client review; the client supplied no ratings, so their spec fields read
 * "As per specification" and they carry no figures. `CARDS` holds the Home
 * `#range` card copy, keyed the same way. `EQUIPMENT` is the non-transformer
 * "Other equipment" shown on /products (no tab, no deep link).
 */
export type ProductKey =
  | 'distribution'
  | 'power'
  | 'furnace'
  | 'dry'
  | 'auto'
  | 'turnkey'
  | 'rollingmill'
  | 'earthing'
  | 'isolation'
  | 'lighting'
  | 'saltbath';

export type Product = {
  key: ProductKey;
  num: string;
  short: string;
  eyebrow: string;
  title: string;
  lead: string;
  rating: string;
  voltage: string;
  standard: string;
  cooling: string;
  tap: string;
  /** Local path, e.g. /images/distribution-transformers.jpg */
  image: string;
  appTitle: string;
  applications: string;
  sectors: string[];
  features: string[];
  construction: string[];
  /** false for auto, turnkey and the five added lines (no construction list) */
  hasConstruction?: boolean;
};

export const PRODUCTS: Product[] = 
[
  { key: 'distribution', num: '01', short: 'Distribution', eyebrow: 'Products · 01 of 11', title: 'Distribution Transformers', lead: 'Auxiliary power and lighting loads for plants and utility feeders, with high factor of safety and low losses.', rating: 'Up to 5 MVA', voltage: '11 kV / 33 kV', standard: 'IS 2026', cooling: 'ONAN', tap: 'Off-circuit / OLTC', image: images.distribution.src, appTitle: 'Where Plant Power Meets the Grid', applications: 'Distribution transformers are used for auxiliary power supply in steel plants, rolling mills, material handling systems, industrial facilities and utility distribution networks. They cater to both power and lighting loads with high reliability.', sectors: ['Steel plants', 'Rolling mills', 'Material handling', 'Utility networks'], features: ['High factor of safety', 'Robust mechanical design', 'Low losses and efficient voltage regulation', 'High short-circuit withstand capability', 'Optimised winding and oil temperature rise'], construction: ['CRGO laminated core as per IS 2026', 'Electrolytic grade copper windings (99.9% purity)', 'MS fabricated tank with sand blasting and epoxy painting', 'Stainless steel flitch plates and insulated core bolts', 'Off-circuit tap changer / OLTC as required'] },
  { key: 'power', num: '02', short: 'Power', eyebrow: 'Products · 02 of 11', title: 'Power Transformers', lead: 'Step-up and step-down transformation for generating stations, grid substations and industrial power systems.', rating: 'Up to 36 MVA', voltage: '33 kV class', standard: 'IS 2026 · IEC', cooling: 'ONAN / ONAF', tap: 'OLTC', image: images.power.src, appTitle: 'Between Generation, Grid and Plant', applications: 'Power transformers are used for step-up and step-down voltage transformation in generating stations, grid substations and industrial power systems. They enable bidirectional power flow between plant loads and utility grids.', sectors: ['Generating stations', 'Grid substations', 'Industrial power systems', 'DISCOMs'], features: ['High efficiency and low losses', 'Strong short-circuit withstand capability', 'Excellent thermal and voltage regulation performance'], construction: ['CRGO laminated core as per IS 2026', 'Electrolytic grade copper windings (99.9% purity)', 'MS fabricated tank with radiators, sand-blasted and epoxy painted', 'On-load tap changer for continuous regulation'] },
  { key: 'furnace', num: '03', short: 'Furnace duty', eyebrow: 'Products · 03 of 11', title: 'Furnace Duty Transformers', lead: 'Heavy-duty design for arc, induction and ladle refining furnaces. Built for frequent switching and 24/7 operation.', rating: 'Up to 30 MVA', voltage: '33 kV', standard: 'IS 2026', cooling: 'ONAN / ONAF / OFWF', tap: 'OLTC, wide range', image: images.furnace.src, appTitle: 'Built for the Hardest Duty Cycle in Industry', applications: 'Furnace duty transformers feed electric arc furnaces, induction furnaces, ladle refining furnaces and ferro-alloy operations. They are designed for frequent switching, repeated short circuits and continuous heavy-load operation.', sectors: ['Steel', 'Ferro alloys', 'Foundries', 'Ladle refining'], features: ['Heavy bracing for repeated short-circuit forces', 'High thermal margins for 24/7 duty', 'Wide-range on-load tap changing', 'Low-impedance secondary for high-current output'], construction: ['CRGO laminated core as per IS 2026', 'Electrolytic grade copper windings (99.9% purity)', 'Reinforced tank with forced cooling options', 'High-current LV bushings and bus arrangement'] },
  { key: 'dry', num: '04', short: 'Dry type', eyebrow: 'Products · 04 of 11', title: 'Dry Type Transformers', lead: 'Fire-resistant, oil-free and low maintenance. For indoor and outdoor installations where oil is not acceptable.', rating: '25 kVA to 2.5 MVA', voltage: 'Up to 12 kV', standard: 'IS 11171', cooling: 'AN / AF', tap: 'Off-circuit', image: images.dry.src, appTitle: 'Safe Power Inside the Building', applications: 'Dry type transformers are suited to basements, high-rises, hospitals, metro stations, data rooms and any indoor or outdoor installation where fire risk or environmental rules rule out oil. Environment-friendly and compliant with IS 2026 / IS 11171.', sectors: ['Commercial buildings', 'Hospitals', 'Metro & rail', 'Infrastructure'], features: ['Fire-resistant, self-extinguishing insulation', 'Oil-free: no bund, no fire-wall', 'Low maintenance', 'Suitable for indoor and outdoor installation'], construction: ['CRGO laminated core', 'Copper windings with Class F / H insulation', 'Enclosure to IP rating as specified', 'Off-circuit tap links'] },
  { key: 'auto', num: '05', short: 'Auto', eyebrow: 'Products · 05 of 11', title: 'Auto Transformers', lead: 'Voltage regulation and control for rural distribution networks and industrial systems.', rating: 'Per feeder design', voltage: '11 kV / 33 kV', standard: 'IS 2026', cooling: 'ONAN', tap: 'Automatic tap changing', image: images.auto.src, appTitle: 'Holding Voltage on Long Lines', applications: 'Auto transformers are used for voltage regulation in rural distribution networks and industrial systems where long feeders cause voltage drop. Automatic tap changing keeps the supply within limits.', sectors: ['Rural distribution', 'State DISCOMs', 'Industrial networks'], features: ['Automatic tap changing', 'Robust mechanical construction', 'Low losses', 'Compact footprint'], construction: [], hasConstruction: false },
  { key: 'turnkey', num: '06', short: 'Turnkey', eyebrow: 'Products · 06 of 11', title: 'Turnkey Substations', lead: 'End-to-end execution of electrical substations: design, supply, erection, testing and commissioning.', rating: 'Project-defined', voltage: 'Up to 132 kV', standard: 'IS / IEC · utility spec', cooling: 'As specified', tap: 'As specified', image: images.turnkey.src, appTitle: 'One Contract From Survey to Energisation', applications: 'Turnkey substation solutions reduce coordination complexity for EPC and infrastructure projects. Truvolt takes single-point responsibility for design, supply, civil interface, erection, testing and commissioning up to 132 kV.', sectors: ['EPC contractors', 'Infrastructure', 'Industrial campuses', 'Utilities'], features: ['Single-point responsibility', 'Design, supply, erection, testing, commissioning', 'Full compliance with regulatory and safety standards', 'Delivered through L&T, NCC, IL&FS, Sterling & Wilson'], construction: [], hasConstruction: false },
  // Added after the client review: no figures (none supplied), no cutaway.
  { key: 'rollingmill', num: '07', short: 'Rolling mill', eyebrow: 'Products · 07 of 11', title: 'Rolling Mill Transformers', lead: 'Supply for mill-stand drive motors and converters, built to carry heavy, cyclic rolling loads.', rating: 'As per specification', voltage: 'As per specification', standard: 'IS / IEC', cooling: 'As per specification', tap: 'As per specification', image: images.rollingMill.src, appTitle: 'Power for the Mill Stand', applications: 'Rolling mill transformers feed the drive motors and power converters of hot and cold rolling mill stands. They are designed to carry heavy, cyclic loads and the current surges that come with every rolling pass.', sectors: ['Steel plants', 'Rolling mills', 'Non-ferrous metals', 'Drive and converter systems'], features: ['Designed for heavy, cyclic load duty', 'Mechanical bracing for repeated current surges', 'Thermal design that allows for converter loads', 'Rating and connections to the mill specification'], construction: [], hasConstruction: false },
  { key: 'earthing', num: '08', short: 'Earthing', eyebrow: 'Products · 08 of 11', title: 'Earthing Transformers', lead: 'A neutral point for earthing ungrounded and delta systems, limiting the current that flows in an earth fault.', rating: 'As per specification', voltage: 'As per specification', standard: 'IS / IEC', cooling: 'As per specification', tap: 'As per specification', image: images.earthing.src, appTitle: 'A Neutral Where the System Has None', applications: 'Earthing transformers create a neutral point in ungrounded and delta-connected systems, so the system can be earthed. In an earth fault they carry the fault current and hold it to a level the protection can detect and clear safely.', sectors: ['Utility substations', 'Industrial plants', 'Renewable energy plants', 'Generator systems'], features: ['Zigzag or star-delta connection, as specified', 'Impedance chosen to limit earth-fault current', 'Short-time rating for earth-fault duty'], construction: [], hasConstruction: false },
  { key: 'isolation', num: '09', short: 'Isolation', eyebrow: 'Products · 09 of 11', title: 'Isolation Transformers', lead: 'Galvanic separation between supply and load, for safety and a clean supply to sensitive equipment.', rating: 'As per specification', voltage: 'As per specification', standard: 'IS / IEC', cooling: 'As per specification', tap: 'As per specification', image: images.isolation.src, appTitle: 'Separating the Load From the Supply', applications: 'Isolation transformers separate the load from the supply, with no direct electrical connection between their windings. They protect people and sensitive equipment and keep electrical noise out of control, instrumentation and hospital circuits.', sectors: ['Control and instrumentation', 'Hospitals', 'Data and IT rooms', 'Process industries'], features: ['Galvanic separation of primary and secondary', 'Earthed screen between windings, where specified', 'Reduced electrical noise and transients at the load', 'Ratio and rating to the specification'], construction: [], hasConstruction: false },
  { key: 'lighting', num: '10', short: 'Lighting', eyebrow: 'Products · 10 of 11', title: 'Lighting Transformers', lead: 'A dedicated, stable supply for plant, street and building lighting circuits.', rating: 'As per specification', voltage: 'As per specification', standard: 'IS / IEC', cooling: 'As per specification', tap: 'As per specification', image: images.lighting.src, appTitle: 'Steady Light Across the Site', applications: 'Lighting transformers give lighting circuits their own supply, separate from motor and process loads. They hold a stable voltage for plant, street and building lighting, so switching elsewhere on the system does not reach the lamps.', sectors: ['Industrial plants', 'Street lighting', 'Commercial buildings', 'Townships and campuses'], features: ['Dedicated supply, separate from motor loads', 'Stable output voltage for lighting circuits', 'Low losses over long operating hours', 'Tappings as specified'], construction: [], hasConstruction: false },
  { key: 'saltbath', num: '11', short: 'Saltbath', eyebrow: 'Products · 11 of 11', title: 'Saltbath Furnace Transformers', lead: 'Low-voltage, high-current supply for salt-bath heat-treatment furnaces.', rating: 'As per specification', voltage: 'As per specification', standard: 'IS / IEC', cooling: 'As per specification', tap: 'As per specification', image: images.saltbath.src, appTitle: 'Current for the Salt Bath', applications: 'Saltbath furnace transformers supply the low-voltage, high-current power that heats a molten salt bath through its immersed electrodes. They serve hardening, tempering and annealing lines in heat-treatment shops.', sectors: ['Heat-treatment shops', 'Tool and die makers', 'Automotive components', 'Forging units'], features: ['Low-voltage, high-current secondary', 'Secondary voltage steps to control heating', 'Heavy-section secondary terminals', 'Built for continuous furnace duty'], construction: [], hasConstruction: false },
];

export const PRODUCT_KEYS = PRODUCTS.map((p) => p.key);

export function getProduct(key: string): Product | undefined {
  return PRODUCTS.find((p) => p.key === key);
}

/** Home `#range` card copy (Truvolt Home.dc.html), used by ProductCard. */
export type ProductCardData = {
  key: ProductKey;
  /** Mono spec line, e.g. "01 · Up to 5 MVA · 11 / 33 kV" */
  spec: string;
  title: string;
  copy: string;
  image: ImageAsset;
  alt: string;
};

export const CARDS: ProductCardData[] = [
  { key: 'distribution', spec: '01 · Up to 5 MVA · 11 / 33 kV', title: 'Distribution Transformers', copy: 'Auxiliary power for steel plants, rolling mills and utility networks.', image: images.distribution, alt: 'Distribution transformer' },
  { key: 'power', spec: '02 · Up to 36 MVA · 33 kV class', title: 'Power Transformers', copy: 'Step-up and step-down for generating stations and grid substations.', image: images.power, alt: 'Power transformer' },
  { key: 'furnace', spec: '03 · Up to 30 MVA · 33 kV', title: 'Furnace Duty Transformers', copy: 'Arc, induction and ladle refining. Built for frequent switching and 24/7 duty.', image: images.furnace, alt: 'Furnace duty transformer' },
  { key: 'dry', spec: '04 · 25 kVA to 2.5 MVA · up to 12 kV', title: 'Dry Type Transformers', copy: 'Fire-resistant, oil-free, low maintenance. IS 11171 compliant.', image: images.dry, alt: 'Dry type transformer' },
  { key: 'auto', spec: '05 · Voltage regulation', title: 'Auto Transformers', copy: 'Automatic tap changing for rural distribution and industrial systems.', image: images.auto, alt: 'Auto transformer' },
  { key: 'turnkey', spec: '06 · Up to 132 kV class', title: 'Turnkey Substations', copy: 'Design, supply, erection, testing and commissioning. One point of responsibility.', image: images.turnkey, alt: 'Turnkey substation' },
  { key: 'rollingmill', spec: '07 · As per specification', title: 'Rolling Mill Transformers', copy: 'Supply for mill-stand drives and converters under heavy, cyclic loads.', image: images.rollingMill, alt: 'Rolling mill roller tables' },
  { key: 'earthing', spec: '08 · As per specification', title: 'Earthing Transformers', copy: 'A neutral point for earthing ungrounded and delta systems.', image: images.earthing, alt: 'Substation transformer' },
  { key: 'isolation', spec: '09 · As per specification', title: 'Isolation Transformers', copy: 'Galvanic separation for safety and a clean, low-noise supply.', image: images.isolation, alt: 'Indoor transformer beside switchgear' },
  { key: 'lighting', spec: '10 · As per specification', title: 'Lighting Transformers', copy: 'A stable, dedicated supply for plant, street and building lighting.', image: images.lighting, alt: 'Compact package transformer' },
  { key: 'saltbath', spec: '11 · As per specification', title: 'Saltbath Furnace Transformers', copy: 'Low-voltage, high-current supply for salt-bath heat treatment.', image: images.saltbath, alt: 'Heat-treatment furnace' },
];

/** "Other equipment" on /products: not product lines (no tab, no deep link), enquiry only. */
export type Equipment = { key: 'ctpt' | 'vcb' | 'busduct'; title: string; copy: string; image: ImageAsset; alt: string };

export const EQUIPMENT: Equipment[] = [
  { key: 'ctpt', title: 'CT & PT', copy: 'Current and potential transformers for metering and protection.', image: images.ctpt, alt: 'Outdoor instrument transformers at a substation' },
  { key: 'vcb', title: 'VCB', copy: 'Vacuum circuit breakers for medium-voltage switching and protection.', image: images.vcb, alt: 'Medium-voltage switchgear panels in a switch room' },
  { key: 'busduct', title: 'Bus Duct', copy: 'Enclosed busbar trunking for high-current power distribution.', image: images.busduct, alt: 'Overhead busbar trunking run' },
];

export const DEFAULT_PRODUCT: ProductKey = 'distribution';

export function isProductKey(key: string): key is ProductKey {
  return (PRODUCT_KEYS as string[]).includes(key);
}

/** All product lines live on one page; the hash picks the product (`/products#power`). */
export function productHref(key: ProductKey | string): string {
  return `/products#${key}`;
}
