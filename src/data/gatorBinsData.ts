export const OFFICIAL_URLS = {
  home: 'https://gatorbins.com/',
  about: 'https://gatorbins.com/about',
  contact: 'https://gatorbins.com/contact',
  privacy: 'https://gatorbins.com/privacy',
  terms: 'https://gatorbins.com/terms',
  services: 'https://gatorbins.com/service',
  sizes: 'https://gatorbins.com/sizes',
  guides: 'https://gatorbins.com/guides',
  blog: 'https://gatorbins.com/blog',
  claim: 'https://gatorbins.com/claim',
  howWeMakeMoney: 'https://gatorbins.com/how-we-make-money',
  getFeatured: 'https://gatorbins.com/get-featured',
  locations: 'https://gatorbins.com/#locations',
  logoAvifPhone:
    'https://photos.gatorbins.com/media_8926051f-b1de-43e1-92c5-bfda68e73289/logo/eae41ea65acaf5c3c24c96ab301d02e6/gator-bins-dumpster-logo-phone.avif',
  logoAvif:
    'https://photos.gatorbins.com/media_8926051f-b1de-43e1-92c5-bfda68e73289/logo/eae41ea65acaf5c3c24c96ab301d02e6/gator-bins-dumpster-logo.avif',
  logoWebp:
    'https://photos.gatorbins.com/media_8926051f-b1de-43e1-92c5-bfda68e73289/logo/eae41ea65acaf5c3c24c96ab301d02e6/gator-bins-dumpster-logo.webp',
  heroWebp:
    'https://photos.gatorbins.com/media_8926051f-b1de-43e1-92c5-bfda68e73289/home-hero/84565f4bbdd933e326baa4c242231872/gator-bins-truck-by-the-lakeside.webp',
} as const;

export interface DirectoryCategory {
  id: string;
  title: string;
  scope: string;
  description: string;
  url: string;
  featured?: boolean;
}

export const DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  {
    id: 'roll-off',
    title: 'Roll-Off Dumpster Rental',
    scope: 'Open-top containers · Driveway & jobsite delivery',
    description:
      'Compare Florida haulers offering open-top roll-off bins delivered by specialized trucks for cleanouts, remodeling, and construction sites.',
    url: 'https://gatorbins.com/service/roll-off-dumpster-rental',
    featured: true,
  },
  {
    id: 'residential',
    title: 'Residential Dumpster Rental',
    scope: 'Home cleanouts · Garage & attic clearing',
    description:
      'Find local providers experienced with residential driveways, HOA placement rules, and household renovation waste across Florida neighborhoods.',
    url: 'https://gatorbins.com/service/residential-dumpster-rental',
    featured: true,
  },
  {
    id: 'construction',
    title: 'Construction Dumpster Rental',
    scope: 'Demolition · Contractor jobsite swaps',
    description:
      'Locate regional haulers equipped for lumber, drywall, framing debris, and multi-stage container swaps on commercial or residential builds.',
    url: 'https://gatorbins.com/service/construction-dumpster-rental',
  },
  {
    id: 'yard-waste',
    title: 'Yard Waste Dumpster Rental',
    scope: 'Storm debris · Landscaping & tree trimmings',
    description:
      'Explore companies accepting branches, shrubs, palm fronds, and organic yard debris after landscaping work or seasonal Florida storms.',
    url: 'https://gatorbins.com/service/yard-waste-dumpster-rental',
  },
  {
    id: 'commercial',
    title: 'Commercial Dumpster Rental',
    scope: 'Businesses · Multifamily & retail',
    description:
      'Review providers serving office parks, apartment communities, retail build-outs, and recurring property maintenance operations.',
    url: 'https://gatorbins.com/service/commercial-dumpster-rental',
  },
  {
    id: 'roofing',
    title: 'Roofing Dumpster Rental',
    scope: 'Shingle tear-offs · Weight-rated bins',
    description:
      'Identify haulers familiar with heavy shingle loads, driveway protection boards, and tight scheduling for Florida roof replacements.',
    url: 'https://gatorbins.com/service/roofing-dumpster-rental',
  },
  {
    id: 'concrete',
    title: 'Concrete & Heavy Debris',
    scope: 'Brick · Asphalt · Dirt & masonry',
    description:
      'Find specialists offering dedicated heavy-material containers subject to strict weight allowances and single-material loading policies.',
    url: 'https://gatorbins.com/service/concrete-heavy-debris-dumpster-rental',
  },
  {
    id: 'junk-removal',
    title: 'Junk Removal Services',
    scope: 'Full-service loading · Single-item or estate',
    description:
      'Compare labor-assisted hauling options when you prefer a crew to load furniture, appliances, or household clutter rather than self-loading.',
    url: 'https://gatorbins.com/service/junk-removal-services',
  },
  {
    id: 'waste-management',
    title: 'Waste Management Services',
    scope: 'Scheduled collection · Commercial & municipal',
    description:
      'Explore regional solid waste providers supporting ongoing collection, bulk disposal coordination, and facility waste logistics.',
    url: 'https://gatorbins.com/service/waste-management-services',
  },
  {
    id: 'recycling',
    title: 'Recycling Centers & Services',
    scope: 'Cardboard · Scrap metal · Sorted loads',
    description:
      'Discover Florida sorting and recycling options for clean cardboard, scrap metal, wood, and separated construction materials.',
    url: 'https://gatorbins.com/service/recycling-centers-services',
  },
  {
    id: 'garbage-collection',
    title: 'Garbage Collection Services',
    scope: 'Routine pickup · Local haulers',
    description:
      'Locate independent sanitation and collection companies serving residential and small-business routes in participating Florida towns.',
    url: 'https://gatorbins.com/service/garbage-collection-services',
  },
];

export interface ContainerSizeSpec {
  yards: number;
  label: string;
  footprintNote: string;
  idealFor: string;
  summary: string;
  projects: string[];
  url: string;
  scaleRatio: number;
}

export const CONTAINER_SIZES: ContainerSizeSpec[] = [
  {
    yards: 10,
    label: '10-Yard Dumpster',
    footprintNote: 'Compact footprint · Tight driveways & heavy material suitability',
    idealFor: 'Garage cleanouts, single-room remodels, small deck removal',
    summary:
      'Suitable for smaller garage cleanouts, single-room renovations, and minor cleanup projects. Ask listed providers about dedicated 10-yard containers when disposing of concrete, dirt, or other dense materials.',
    projects: ['Garage or Attic Cleanout', 'Single Bathroom Remodel', 'Small Yard Cleanup'],
    url: 'https://gatorbins.com/sizes/10-yard-dumpster-rental',
    scaleRatio: 0.42,
  },
  {
    yards: 15,
    label: '15-Yard Dumpster',
    footprintNote: 'Balanced residential size · Driveway-friendly length',
    idealFor: 'Flooring removal, kitchen updates, medium decluttering',
    summary:
      'A practical mid-small option for home decluttering, smaller remodeling projects, flooring removal, and Florida properties with limited placement space.',
    projects: ['Kitchen or Bath Renovation', 'Flooring & Carpet Tear-Out', 'Attic & Shed Clearout'],
    url: 'https://gatorbins.com/sizes/15-yard-dumpster-rental',
    scaleRatio: 0.56,
  },
  {
    yards: 20,
    label: '20-Yard Dumpster',
    footprintNote: 'Most versatile residential & renovation capacity',
    idealFor: 'Multi-room remodels, roof tear-offs, larger cleanouts',
    summary:
      'Commonly selected for larger household cleanouts, multi-room home renovations, substantial yard cleanup, and general construction debris. Always confirm included disposal weight and material limits.',
    projects: ['Whole-Home Decluttering', 'Roof Replacement (confirm shingle weight)', 'Estate Cleanout'],
    url: 'https://gatorbins.com/sizes/20-yard-dumpster-rental',
    scaleRatio: 0.72,
  },
  {
    yards: 30,
    label: '30-Yard Dumpster',
    footprintNote: 'High-wall roll-off · Requires clear overhead & swing clearance',
    idealFor: 'Whole-home renovations, major additions, commercial clearouts',
    summary:
      'Designed for larger debris volumes from major renovations, extensive property cleanouts, multi-unit projects, and commercial cleanup work, subject to provider weight limits.',
    projects: ['Whole-Home Renovation', 'Major Construction & Framing', 'Commercial Office Clearout'],
    url: 'https://gatorbins.com/sizes/30-yard-dumpster-rental',
    scaleRatio: 0.86,
  },
  {
    yards: 40,
    label: '40-Yard Dumpster',
    footprintNote: 'Maximum roll-off volume · Jobsite & commercial clearance required',
    idealFor: 'Large construction, commercial demolition, bulk property clearouts',
    summary:
      'Built for large-scale construction jobs, bulky demolition debris, extensive estate cleanouts, and commercial waste streams. Confirm site access, road clearance, and transport weight caps beforehand.',
    projects: ['Large Commercial Build-Out', 'Demolition Debris (non-masonry)', 'Large Event Waste'],
    url: 'https://gatorbins.com/sizes',
    scaleRatio: 1.0,
  },
];

export interface MaterialCategory {
  key: 'accepted' | 'special' | 'restricted';
  label: string;
  headline: string;
  guidance: string;
  items: string[];
}

export const MATERIAL_GUIDANCE: MaterialCategory[] = [
  {
    key: 'accepted',
    label: 'Commonly Accepted',
    headline: 'Standard household, remodeling & dry construction debris',
    guidance:
      'General-debris containers typically accept these materials, though individual Florida haulers maintain their own exact acceptance rules.',
    items: [
      'Household junk and unwanted belongings',
      'Furniture and broken-down cardboard boxes',
      'Approved scrap wood and framing lumber',
      'Drywall and interior renovation debris',
      'Flooring, tile scraps, and carpet materials',
      'Approved non-hazardous construction packaging',
    ],
  },
  {
    key: 'special',
    label: 'Special Approval',
    headline: 'Heavy, organic, or bulky items requiring provider confirmation',
    guidance:
      'These materials often require dedicated single-material containers, lower fill lines, or separate local disposal fees.',
    items: [
      'Concrete, brick, block, and asphalt',
      'Dirt, clean fill soil, sand, and rock',
      'Asphalt or tile roofing shingles',
      'Branches, palm fronds, and organic yard waste',
      'Mattresses, box springs, and bulky upholstery',
      'Appliances, white goods, and scrap metal',
    ],
  },
  {
    key: 'restricted',
    label: 'Hazardous & Restricted',
    headline: 'Never load into a standard roll-off container',
    guidance:
      'State and landfill regulations prohibit hazardous substances in standard dumpsters. Contact your county waste authority or a licensed specialist.',
    items: [
      'Liquid paints, stains, and chemical solvents',
      'Motor oil, gasoline, diesel, and automotive fluids',
      'Lead-acid car batteries and lithium battery packs',
      'Pressurized propane tanks and refrigerant cylinders',
      'Asbestos-containing siding, flooring, or insulation',
      'Biohazard, medical, or toxic industrial chemical waste',
    ],
  },
];

export interface CostFactor {
  title: string;
  aspect: string;
  detail: string;
}

export const COST_FACTORS: CostFactor[] = [
  {
    title: 'Container Capacity',
    aspect: 'Volume vs. project fit',
    detail:
      'Larger containers carry higher base hauling and landfill overhead; matching capacity accurately prevents paying for unused space or an unplanned second swap.',
  },
  {
    title: 'Rental Window',
    aspect: 'Included days & extensions',
    detail:
      'Independent haulers set different standard rental durations. Confirm the included day count and daily extension terms before delivery.',
  },
  {
    title: 'Debris Weight & Type',
    aspect: 'Disposal tonnage allowances',
    detail:
      'Dense materials like roofing shingles, concrete, and wet yard waste hit landfill weight limits quickly and may carry separate overage rates.',
  },
  {
    title: 'Delivery Access & Distance',
    aspect: 'Route & placement logistics',
    detail:
      'Service distance, gated access, narrow Florida alleys, or blocked pickup windows can affect transport costs and dry-run fees.',
  },
  {
    title: 'Complete Quote Breakdown',
    aspect: 'Itemized fee clarity',
    detail:
      'Verify whether a quote covers delivery, pickup, disposal tonnage, local taxes, and fuel surcharges in writing.',
  },
  {
    title: 'Permits & HOA Rules',
    aspect: 'Street or right-of-way placement',
    detail:
      'Driveway placement usually avoids city permits, whereas street or sidewalk placement may require municipal approval and local permit fees.',
  },
];

export interface FloridaRegion {
  id: string;
  name: string;
  summary: string;
  cities: { name: string; url: string }[];
}

export const FLORIDA_REGIONS: FloridaRegion[] = [
  {
    id: 'north',
    name: 'North Florida & Big Bend',
    summary:
      'Connecting homeowners, rural properties, and commercial contractors across Northeast Florida, university corridors, and the state capital region.',
    cities: [
      { name: 'Jacksonville', url: 'https://gatorbins.com/jacksonville' },
      { name: 'Tallahassee', url: 'https://gatorbins.com/tallahassee' },
      { name: 'Gainesville', url: 'https://gatorbins.com/gainesville' },
      { name: 'Palm Coast', url: 'https://gatorbins.com/palm-coast' },
      { name: 'Westside', url: 'https://gatorbins.com/westside' },
    ],
  },
  {
    id: 'central',
    name: 'Central Florida & Space Coast',
    summary:
      'Covering residential renovations, roofing replacements, and fast-growing suburban corridors across Orlando and neighboring counties.',
    cities: [
      { name: 'Orlando', url: 'https://gatorbins.com/orlando' },
      { name: 'Lakeland', url: 'https://gatorbins.com/lakeland' },
      { name: 'Deltona', url: 'https://gatorbins.com/deltona' },
      { name: 'Port St. Lucie', url: 'https://gatorbins.com/port-st-lucie' },
    ],
  },
  {
    id: 'gulf',
    name: 'Tampa Bay & Gulf Coast',
    summary:
      'Supporting urban remodeling, coastal property cleanouts, and contractor jobsites throughout Pinellas, Hillsborough, and Pasco communities.',
    cities: [
      { name: 'Tampa', url: 'https://gatorbins.com/tampa' },
      { name: 'St. Petersburg', url: 'https://gatorbins.com/st-petersburg' },
      { name: 'Clearwater', url: 'https://gatorbins.com/clearwater' },
      { name: 'Brandon', url: 'https://gatorbins.com/brandon' },
      { name: 'Riverview', url: 'https://gatorbins.com/riverview' },
      { name: 'Spring Hill', url: 'https://gatorbins.com/spring-hill' },
    ],
  },
  {
    id: 'south',
    name: 'South Florida & Gold Coast',
    summary:
      'Serving dense residential neighborhoods, tight-access alleys, commercial properties, and multi-family communities across Miami-Dade, Broward, and Palm Beach.',
    cities: [
      { name: 'Miami', url: 'https://gatorbins.com/miami' },
      { name: 'Fort Lauderdale', url: 'https://gatorbins.com/fort-lauderdale' },
      { name: 'West Palm Beach', url: 'https://gatorbins.com/west-palm-beach' },
      { name: 'Hollywood', url: 'https://gatorbins.com/hollywood' },
      { name: 'Miramar', url: 'https://gatorbins.com/miramar' },
      { name: 'Coral Springs', url: 'https://gatorbins.com/coral-springs' },
      { name: 'Pompano Beach', url: 'https://gatorbins.com/pompano-beach' },
      { name: 'Miami Gardens', url: 'https://gatorbins.com/miami-gardens' },
      { name: 'Plantation', url: 'https://gatorbins.com/plantation' },
    ],
  },
];

export interface ResourceGuide {
  topic: string;
  title: string;
  summary: string;
  url: string;
}

export const PLANNING_GUIDES: ResourceGuide[] = [
  {
    topic: 'Container Sizing',
    title: 'How to Choose the Right Dumpster Rental Size for Your Project',
    summary:
      'Compare 10- to 40-yard capacities against project debris volume, weight allowances, and available driveway length before booking.',
    url: 'https://gatorbins.com/blog/how-to-choose-the-right-dumpster-size',
  },
  {
    topic: 'Pricing & Quotes',
    title: 'Understanding Dumpster Rental Costs, Weight Limits, and Hidden Fees',
    summary:
      'Learn what standard base quotes typically include, how overage tonnage works, and which questions protect your budget.',
    url: 'https://gatorbins.com/blog/understanding-costs-weight-limits-and-hidden-fees',
  },
  {
    topic: 'Accepted Materials',
    title: 'What Materials Can You Put in a Dumpster Rental?',
    summary:
      'Review what belongs in a general container versus materials requiring separate loads, special handling, or municipal drop-off.',
    url: 'https://gatorbins.com/blog/what-materials-are-allowed-in-your-dumpster',
  },
  {
    topic: 'Delivery & Access',
    title: 'How to Plan Dumpster Rental Delivery, Placement, and Site Access',
    summary:
      'Prepare truck clearance, overhead wire checks, gate widths, and driveway protection boards ahead of arrival.',
    url: 'https://gatorbins.com/blog/navigating-delivery-placement-and-site-access',
  },
  {
    topic: 'Booking Process',
    title: 'How to Book a Dumpster Rental and What to Expect from Delivery to Pickup',
    summary:
      'Follow a practical checklist from initial provider outreach through container loading, fill-line compliance, and final haul-away.',
    url: 'https://gatorbins.com/blog/how-to-book-your-rental-and-what-to-expect-during-the-process',
  },
  {
    topic: 'Property Protection',
    title: 'How to Protect Your Property During Dumpster Rental Delivery and Pickup',
    summary:
      'Understand how protective wood planking, surface checks, and clear communication prevent driveway scrapes and lawn damage.',
    url: 'https://gatorbins.com/blog/protecting-your-property-during-delivery-and-pickup',
  },
  {
    topic: 'Vetting Haulers',
    title: 'How to Choose a Reliable Dumpster Rental Company That Keeps You Informed',
    summary:
      'Evaluate communication habits, written terms, and verified customer experiences to avoid missed pickups or surprise surcharges.',
    url: 'https://gatorbins.com/blog/how-to-choose-a-company-with-reliable-service-and-communication',
  },
  {
    topic: 'Yard & Storm Debris',
    title: 'Landscaping and Yard Waste Removal With a Dumpster Rental',
    summary:
      'Plan Florida yard cleanups, tree trimming loads, and separation rules for stumps, clean dirt, and green waste.',
    url: 'https://gatorbins.com/blog/landscaping-and-yard-waste-removal',
  },
  {
    topic: 'Commercial & HOA',
    title: 'Commercial Dumpster Rental for Businesses and Apartment Communities',
    summary:
      'Compare temporary roll-off swaps and ongoing service considerations for Florida commercial properties and multi-family sites.',
    url: 'https://gatorbins.com/blog/commercial-and-multi-family-waste-solutions',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does Gator Bins provide dumpster rentals directly?',
    answer:
      'No. Gator Bins is an independent Florida business directory that helps homeowners, contractors, and businesses find and compare local dumpster rental companies. Gator Bins does not own containers, dispatch trucks, collect waste, or set provider prices—all rental agreements, scheduling, and billing occur directly with the provider you select.',
  },
  {
    question: 'What size dumpster do I need for my project?',
    answer:
      'The right container size depends on debris volume, material weight, project scope, and available placement space. Smaller 10- or 15-yard containers suit garage cleanouts and single-room remodels, while 20- to 40-yard containers fit whole-home renovations, roofing tear-offs, and construction projects. Confirm dimensions and weight limits with your chosen company.',
  },
  {
    question: 'How much does a dumpster rental cost in Florida?',
    answer:
      'Rental pricing varies by container size, local landfill disposal rates, rental duration, debris type, and delivery distance. Some Florida haulers offer flat-rate packages with a set tonnage cap, while others bill base transport plus actual disposal weight. Request a written, itemized quote before booking.',
  },
  {
    question: 'How long can I keep a rented dumpster?',
    answer:
      'Standard rental windows vary across independent companies and container sizes. Some providers structure short-term weekend or weekly rentals, while others offer extended construction terms. Always confirm your included rental days, pickup notice window, and daily extension fees up front.',
  },
  {
    question: 'What materials can I put in a rented dumpster?',
    answer:
      'Depending on the hauler and container type, accepted debris generally includes household junk, furniture, cardboard, drywall, scrap wood, and approved yard waste. Heavy materials like concrete, brick, asphalt, and clean soil typically require dedicated containers, while hazardous liquids, batteries, fuel, and asbestos are prohibited.',
  },
  {
    question: 'Do I need a permit for a dumpster in Florida?',
    answer:
      'Placement on a private residential driveway usually does not require a municipal permit, though homeowners associations (HOAs) often enforce placement and duration rules. Placing a container on a public street, sidewalk, or right-of-way frequently requires city or county approval beforehand.',
  },
  {
    question: 'Can I arrange same-day or short-notice dumpster rentals?',
    answer:
      'Many local Florida haulers accommodate same-day or next-day delivery depending on container inventory, truck routing, and location. Contact providers listed on Gator Bins early in the day and confirm exact delivery windows before scheduling labor.',
  },
  {
    question: 'How can I avoid unexpected rental charges?',
    answer:
      'Ask for transparent terms in writing before confirming delivery. Verify the included tonnage allowance, permitted materials, rental duration, delivery and pickup charges, taxes, fuel surcharges, and potential fees for overweight loads, extra days, or blocked access.',
  },
  {
    question: 'Will a dumpster damage my driveway?',
    answer:
      'Heavy roll-off containers and delivery trucks can mark pavers, asphalt, or concrete if placed without precautions. Discuss surface type and truck access with your hauler in advance and ask whether they place protective wood planks beneath the steel rollers.',
  },
  {
    question: 'How do I choose a reliable dumpster rental company?',
    answer:
      'Compare verified customer feedback, local service coverage, accepted materials, and clarity of written quotes. Prioritize companies noted for punctual drop-off and pickup, straightforward fee explanations, and responsive communication.',
  },
];
