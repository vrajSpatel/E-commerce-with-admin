// Demo data for the seed script. Brands and models are made up.
// Prices are in cents: 12999 = $129.99.

export const categories = [
  { name: "Running", slug: "running" },
  { name: "Basketball", slug: "basketball" },
  { name: "Lifestyle", slug: "lifestyle" },
  { name: "Skate", slug: "skate" },
  { name: "Trail", slug: "trail" },
];

export const products = [
  // Running
  {
    name: "Stride Pro 3",
    category: "running",
    priceCents: 12999,
    stock: 24,
    description:
      "A lightweight daily trainer with a responsive foam midsole and a breathable engineered mesh upper. Built for easy miles and tempo days alike.",
  },
  {
    name: "Tempo Racer Carbon",
    category: "running",
    priceCents: 21999,
    stock: 8,
    description:
      "Race-day shoe with a full-length carbon plate and high-rebound foam. Snappy, light and made for chasing personal bests from 5K to marathon.",
  },
  {
    name: "Cloudline Max",
    category: "running",
    priceCents: 14999,
    stock: 15,
    description:
      "Maximum cushioning for long runs and recovery days. A wide, stable base and soft heel landing keep your legs fresh mile after mile.",
  },
  {
    name: "Pace Flex Knit",
    category: "running",
    priceCents: 9999,
    stock: 30,
    description:
      "Sock-like knit upper that moves with your foot, paired with a flexible outsole. Great for short runs, gym sessions and everyday wear.",
  },
  {
    name: "Marathon Elite 2",
    category: "running",
    priceCents: 17999,
    stock: 4,
    description:
      "Long-distance performance trainer with a supportive heel counter and durable rubber in high-wear zones. Ready for marathon training blocks.",
  },
  {
    name: "Daybreak Runner",
    category: "running",
    priceCents: 7499,
    stock: 40,
    description:
      "An affordable, comfortable everyday runner with a padded collar and grippy outsole. A reliable first pair for new runners.",
  },

  // Basketball
  {
    name: "Court Vision High",
    category: "basketball",
    priceCents: 13999,
    stock: 12,
    description:
      "High-top support for explosive cuts and landings. Full-length cushioning and a herringbone outsole grip indoor courts.",
  },
  {
    name: "Fastbreak Low",
    category: "basketball",
    priceCents: 11999,
    stock: 18,
    description:
      "Low-cut guard shoe built for speed. A responsive forefoot unit and lightweight upper help you push the pace in transition.",
  },
  {
    name: "Skyline Mid",
    category: "basketball",
    priceCents: 15999,
    stock: 3,
    description:
      "Mid-top all-rounder with a lockdown lacing system and impact-absorbing heel cushioning. Built for players who do it all.",
  },
  {
    name: "Post Up Pro",
    category: "basketball",
    priceCents: 12999,
    stock: 9,
    description:
      "Wide, stable platform and plush cushioning for bigs who battle in the paint. Reinforced sidewalls hold up to physical play.",
  },
  {
    name: "Rimrunner 5",
    category: "basketball",
    priceCents: 10999,
    stock: 22,
    description:
      "Fifth edition of the fan favorite: lighter mesh, better traction and the same springy midsole. Works indoors and on outdoor courts.",
  },
  {
    name: "Crossover Classic",
    category: "basketball",
    priceCents: 9499,
    stock: 0,
    description:
      "A retro hoops silhouette with a padded leather upper and vintage-style cupsole. Equally at home on the court or the street.",
  },

  // Lifestyle
  {
    name: "Metro Canvas Low",
    category: "lifestyle",
    priceCents: 6499,
    stock: 35,
    description:
      "Clean, minimal canvas low-top with a vulcanized rubber sole. The easy everyday sneaker that goes with everything.",
  },
  {
    name: "Heritage Leather Court",
    category: "lifestyle",
    priceCents: 10999,
    stock: 20,
    description:
      "Full-grain leather court shoe with tonal stitching and a cushioned footbed. Timeless styling that looks better with age.",
  },
  {
    name: "Retro '87 Suede",
    category: "lifestyle",
    priceCents: 11999,
    stock: 6,
    description:
      "A late-80s runner reissued in soft suede and mesh. Chunky midsole, contrast overlays and all-day comfort.",
  },
  {
    name: "Weekend Slip-On",
    category: "lifestyle",
    priceCents: 5499,
    stock: 28,
    description:
      "Laceless slip-on with elastic side gores and a padded collar. Kick it on, kick it off, ideal for lazy weekends and travel.",
  },
  {
    name: "Cityline Platform",
    category: "lifestyle",
    priceCents: 8999,
    stock: 14,
    description:
      "Elevated platform sole on a sleek leather upper. Adds a little height and a lot of attitude to everyday outfits.",
  },
  {
    name: "Monochrome Trainer",
    category: "lifestyle",
    priceCents: 9999,
    stock: 2,
    description:
      "Tonal, all-one-color trainer in premium nubuck. Understated design with a comfortable foam midsole.",
  },

  // Skate
  {
    name: "Kickflip Vulc",
    category: "skate",
    priceCents: 6999,
    stock: 26,
    description:
      "Classic vulcanized skate shoe with excellent board feel and a reinforced ollie area. Breaks in fast and grips hard.",
  },
  {
    name: "Grindline Pro Suede",
    category: "skate",
    priceCents: 8499,
    stock: 11,
    description:
      "Durable suede upper with triple stitching where it matters. A cushioned insole absorbs impact from big drops.",
  },
  {
    name: "Halfpipe Mid",
    category: "skate",
    priceCents: 7999,
    stock: 16,
    description:
      "Mid-top skate shoe with extra ankle protection and a padded tongue. Built for ramps, bowls and long sessions.",
  },
  {
    name: "Boardslide Low",
    category: "skate",
    priceCents: 6499,
    stock: 5,
    description:
      "Slim low-profile skate shoe with a waffle-pattern sole for grip and control. Light, flexible and street-ready.",
  },
  {
    name: "Ollie Classic Canvas",
    category: "skate",
    priceCents: 5999,
    stock: 33,
    description:
      "The no-nonsense canvas skate shoe: simple, tough and affordable. Gum rubber sole and a reinforced toe cap.",
  },
  {
    name: "Manual Cup Sole",
    category: "skate",
    priceCents: 8999,
    stock: 7,
    isActive: false,
    description:
      "Cupsole skate shoe with heel cushioning and a supportive structure. Discontinued: kept for past orders.",
  },

  // Trail
  {
    name: "Ridgeback Trail",
    category: "trail",
    priceCents: 13999,
    stock: 13,
    description:
      "Aggressive 5mm lugs and a rock plate for technical terrain. Protective toe bumper and a secure, quick-lace fit.",
  },
  {
    name: "Summit Waterproof",
    category: "trail",
    priceCents: 16999,
    stock: 9,
    description:
      "Waterproof membrane keeps feet dry through streams and mud. Sticky rubber outsole grips wet rock with confidence.",
  },
  {
    name: "Rockgarden Grip",
    category: "trail",
    priceCents: 12999,
    stock: 17,
    description:
      "Stable trail shoe with a wide base and multi-directional lugs. Made for rocky, rooty and unpredictable paths.",
  },
  {
    name: "Switchback Lite",
    category: "trail",
    priceCents: 11999,
    stock: 21,
    description:
      "Light and nimble trail runner for fast-packed singletrack. Moderate lugs and a breathable upper for warm days.",
  },
  {
    name: "Ultra Trail 50",
    category: "trail",
    priceCents: 18999,
    stock: 1,
    description:
      "Built for ultramarathons: max cushioning, a roomy toe box for swelling feet and a durable, grippy outsole.",
  },
  {
    name: "Canyon Hiker Low",
    category: "trail",
    priceCents: 10999,
    stock: 19,
    description:
      "A comfortable low hiker that blends trail-runner agility with hiking-boot durability. Great for day hikes.",
  },
];

// The demo customer used in the demo script and the "Use demo customer" button.
export const demoCustomer = {
  name: "Alex Rivera",
  email: "demo@example.com",
  password: "demo12345",
};

// Extra customers so the sample orders come from different people.
// They all share one password; nobody needs to log in as them.
export const sampleCustomers = [
  { name: "Priya Shah", email: "priya.shah@example.com" },
  { name: "Marcus Chen", email: "marcus.chen@example.com" },
  { name: "Sofia Martinez", email: "sofia.martinez@example.com" },
  { name: "Daniel Okafor", email: "daniel.okafor@example.com" },
  { name: "Emma Johansson", email: "emma.johansson@example.com" },
  { name: "Liam O'Brien", email: "liam.obrien@example.com" },
  { name: "Aisha Khan", email: "aisha.khan@example.com" },
  { name: "Noah Williams", email: "noah.williams@example.com" },
];

export const addresses = [
  { address: "18 Maple Street", city: "Portland", postalCode: "97205" },
  { address: "2410 Lakeview Avenue", city: "Chicago", postalCode: "60614" },
  { address: "77 Harbor Road", city: "Seattle", postalCode: "98101" },
  { address: "905 Pine Street", city: "Austin", postalCode: "78701" },
  { address: "36 Elm Court", city: "Denver", postalCode: "80202" },
  { address: "1200 Ocean Drive", city: "San Diego", postalCode: "92101" },
  { address: "48 Beacon Street", city: "Boston", postalCode: "02108" },
  { address: "310 Peachtree Lane", city: "Atlanta", postalCode: "30303" },
];
