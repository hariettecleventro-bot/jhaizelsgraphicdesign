export type WorkCategory =
  | 'All'
  | 'Posters & Flyers'
  | 'Invitations'
  | 'Books & Brochures'
  | 'Typography & Merch';

export interface PortfolioWork {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  year: string;
  summary: string;
  deliverable: string;
  imageUrl?: string;
  palette: {
    bg: string;
    accent: string;
    text: string;
    subtext: string;
  };
  aspectClass: string;
  spanClass: string;
  isCustomUpload?: boolean;
}

export interface PricingItem {
  name: string;
  php: number;
  usd: number;
  note?: string;
}

export interface PricingGroup {
  id: string;
  title: string;
  subtitle: string;
  items: PricingItem[];
}

export const DEFAULT_PORTRAIT_URL =
  '/src/assets/images/hero_jhaizel_portrait_1797669384826.jpg';

export const DESIGNER_PROFILE = {
  fullName: 'Jhaizel Jacela',
  nickname: 'Jhai',
  roleTitle: 'Graphic Designer',
  location: 'Philippines',
  experience: '6+ Years',
  email: 'hariette.cleventro@gmail.com',
  facebookName: 'Jhaizel Calicdan Jacela',
  facebookUrl: 'https://www.facebook.com/search/top?q=Jhaizel%20Calicdan%20Jacela',
  instagramHandle: '@hazelahazel',
  instagramUrl: 'https://www.instagram.com/hazelahazel/',
};

export const ABOUT_PARAGRAPHS = [
  "Hi, I'm Jhaizel Jacela — but you can call me Jhai!",
  "I'm a Philippines-based graphic designer, a proud mom of two toddlers, and a creative soul with a passion for turning ideas into meaningful and eye-catching visuals.",
  "I've been exploring and creating designs for over 6 years, and throughout this journey, my love for creativity has never truly faded. My journey as a designer hasn't always been a straight path. Life led me to different responsibilities, including pursuing college and embracing motherhood, which meant putting my creative passion on pause for quite some time.",
  "Back then, I started creating designs using nothing but my mobile phone, making the most of the resources I had. Although I had to step away from designing for a while, I never lost the desire to create, learn, and become better at what I love.",
  "Now, I'm embracing this creative journey once again with a fresh perspective, a stronger determination, and an open mind. I know there's still so much to learn, explore, and improve, and I'm excited about every opportunity to grow as a designer.",
  "I believe that great design isn't just about making something look beautiful; it's about communicating ideas, telling stories, and creating something that leaves a lasting impression.",
  "My goal is not simply to create designs, but to continuously challenge myself, discover new creative possibilities, and bring every client's vision to life with passion and dedication.",
];

export const REMINDER_PARAGRAPHS = [
  "I'm not claiming to know everything, and I'm certainly not done growing. I'm a designer who believes that creativity has no finish line, that every project is an opportunity to learn, and that it's never too late to become the person you aspire to be.",
  "Here's to new beginnings, endless creativity, continuous growth, and turning simple ideas into marvelous designs. Let's create something beautiful together!",
];

export const SKILLS = [
  {
    name: 'Typography',
    description: 'Expressive type pairings, clear hierarchy, and editorial balance that give every message presence.',
  },
  {
    name: 'Brand Identity',
    description: 'Cohesive logos, palettes, stationery, and visual languages crafted for memorable businesses.',
  },
  {
    name: 'Promotional Layouts',
    description: 'Scroll-stopping posters, flyers, banners, tarpaulins, and thumbnails built to communicate fast.',
  },
  {
    name: 'Covers',
    description: 'Story-driven book covers and magazine layouts designed to capture attention on shelf and screen.',
  },
];

export const SOFTWARE_TOOLS = [
  {
    id: 'canva',
    name: 'Canva',
    role: 'Promotional Layouts & Templates',
  },
  {
    id: 'ibispaint',
    name: 'ibisPaint X',
    role: 'Mobile Illustration & Editing',
  },
  {
    id: 'affinity',
    name: 'Affinity by Canva',
    role: 'Vector Branding & Print Design',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    role: 'Moodboards & Visual Research',
  },
];

export const INITIAL_WORKS: PortfolioWork[] = [
  {
    id: 'big-bites-burger',
    title: 'Big Bites — Spicy Burger Promo',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'High-impact food promo poster featuring smoky ember lighting, fiery chili accents, and bold distressed orange display typography for SM Dasmariñas.',
    deliverable: 'Promotional Food Poster',
    palette: {
      bg: 'linear-gradient(155deg, #1b1210 0%, #3a1a12 52%, #7a2614 100%)',
      accent: '#f59e0b',
      text: '#fff7ed',
      subtext: '#fdba74',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'iced-matcha-dark',
    title: 'Iced Matcha Latte — Dark Edition',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Moody deep-forest beverage poster pairing classical serif display typography with ceremonial-grade matcha storytelling.',
    deliverable: 'Beverage Launch Poster',
    palette: {
      bg: 'linear-gradient(160deg, #0b2416 0%, #143f25 56%, #24613b 100%)',
      accent: '#86efac',
      text: '#f0fdf4',
      subtext: '#bbf7d0',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'iced-matcha-sage',
    title: 'Matchaholic — Iced Matcha Latte',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Light sage editorial beverage campaign with vertical display lettering, matcha powder texture, and crisp café callout hierarchy.',
    deliverable: 'Social & Print Promo Poster',
    palette: {
      bg: 'linear-gradient(160deg, #d7e2c1 0%, #c1d1a3 55%, #a2b882 100%)',
      accent: '#233c1b',
      text: '#1c2b17',
      subtext: '#3c5434',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'busy-book-spread',
    title: 'My First Digital Busy Book — Preview',
    category: 'Books & Brochures',
    year: '2026',
    summary:
      'Complete 10-page kids learning bundle showcase featuring alphabet tracing, colors, shapes, counting, math symbols, animals, and family pages (Ages 3–8).',
    deliverable: 'Digital Activity Book Bundle',
    palette: {
      bg: 'linear-gradient(135deg, #d8ede6 0%, #b5d8cc 50%, #e7f4e8 100%)',
      accent: '#7a101e',
      text: '#1e2923',
      subtext: '#47594e',
    },
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'busy-book-cover',
    title: 'My First Busy Book — Cover',
    category: 'Books & Brochures',
    year: '2026',
    summary:
      'Playful illustrated storybook cover designed by Heselitta Designs for children ages 3–8 with soft pastel rainbow and friendly woodland artwork.',
    deliverable: 'Book Cover Design',
    palette: {
      bg: 'linear-gradient(160deg, #add2cb 0%, #c6e1c6 58%, #9cc46a 100%)',
      accent: '#e07a7a',
      text: '#18241d',
      subtext: '#34473a',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'chicken-wings',
    title: 'New Chicken Wings — Spicy & Smokey',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Dynamic restaurant launch layout spotlighting Spicy Korean Style and Honey Buttered Garlic wings with dramatic crimson rim light and brush lettering.',
    deliverable: 'Food Promo Flyer',
    palette: {
      bg: 'linear-gradient(165deg, #160404 0%, #590b0f 55%, #991b1b 100%)',
      accent: '#f87171',
      text: '#fff5f5',
      subtext: '#fecaca',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'borcelle-brochure',
    title: 'Borcelle — House of Nature Brochure',
    category: 'Books & Brochures',
    year: '2026',
    summary:
      'Tri-fold botanical business brochure combining calm sage panels, dark evergreen anchors, crisp geometric framing, and leaf photography.',
    deliverable: 'Tri-Fold Company Brochure',
    palette: {
      bg: 'linear-gradient(135deg, #f3f5e8 0%, #cfd8bf 52%, #24331d 100%)',
      accent: '#24331d',
      text: '#192215',
      subtext: '#3e4d37',
    },
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'goodness-of-god-festival',
    title: 'Goodness of God Festival',
    category: 'Invitations',
    year: '2026',
    summary:
      'Warm autumn-toned fellowship celebration poster for Bagong Bayan Fellowship with layered botanical foliage and tactile cream cutout lettering.',
    deliverable: 'Event Poster & Invite',
    palette: {
      bg: 'linear-gradient(160deg, #fff9e8 0%, #f5e6c5 60%, #e5b887 100%)',
      accent: '#b4482a',
      text: '#4a2e16',
      subtext: '#7c4d24',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'basketball-showdown',
    title: 'Basketball Showdown 2026',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'High-energy sports event poster with sliced collage typography, bold purple-and-gold contrast, and clear venue and ticketing hierarchy.',
    deliverable: 'Sports Event Poster',
    palette: {
      bg: 'linear-gradient(155deg, #f6f1fa 0%, #e6d6f5 54%, #552583 100%)',
      accent: '#fdb927',
      text: '#2d1247',
      subtext: '#583180',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'happy-holidays',
    title: 'Happy Holidays — Festive Poster',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Rich seasonal greeting layout pairing gold beveled holiday lettering, warm string lights, evergreen tree imagery, and deep crimson glow.',
    deliverable: 'Seasonal Greeting Poster',
    palette: {
      bg: 'linear-gradient(160deg, #1b3d1e 0%, #7a101e 58%, #3f080f 100%)',
      accent: '#eab308',
      text: '#fefce8',
      subtext: '#fde68a',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'nutrition-month-sky',
    title: 'Happy Nutrition Month — Sky Edition',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Bright July 2026 celebration artwork by Hazel’s Creation featuring 3D green script lettering, sunlit sky, and vibrant harvest baskets.',
    deliverable: 'Campaign Poster',
    palette: {
      bg: 'linear-gradient(165deg, #2b92e4 0%, #86c7f3 52%, #4e9a2b 100%)',
      accent: '#a3e635',
      text: '#ffffff',
      subtext: '#ecfccb',
    },
    aspectClass: 'aspect-square',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'nutrition-month-meadow',
    title: 'Nutrition Month — Picnic Edition',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Fresh golden-type July 2026 poster with depth-blurred flying leaves, sunlit horizon, and classic gingham harvest table.',
    deliverable: 'Social Campaign Graphic',
    palette: {
      bg: 'linear-gradient(165deg, #1b6bc4 0%, #5da8eb 54%, #c63637 100%)',
      accent: '#facc15',
      text: '#ffffff',
      subtext: '#fef08a',
    },
    aspectClass: 'aspect-square',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'fruity-fresh',
    title: 'Fruity Fresh — 100% Real Juice',
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Playful retro-cartoon beverage poster using hand-extruded bubble typography over vibrant citrus-red and tangerine fruit patterns.',
    deliverable: 'Beverage Poster',
    palette: {
      bg: 'linear-gradient(145deg, #ff3838 0%, #ff6b35 60%, #ff9f43 100%)',
      accent: '#fef08a',
      text: '#1f120b',
      subtext: '#fff7d6',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'jacela-16-jersey',
    title: 'Jacela 16 — Custom Jersey Type',
    category: 'Typography & Merch',
    year: '2026',
    summary:
      'Bold athletic jersey and apparel graphic pairing distressed varsity numerals with layered crimson-and-gold background monogram blocks.',
    deliverable: 'T-Shirt / Jersey Graphic',
    palette: {
      bg: 'linear-gradient(145deg, #ffffff 0%, #fff2f2 55%, #ffe6b8 100%)',
      accent: '#e11d48',
      text: '#111113',
      subtext: '#52525b',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'boss-marco-invite',
    title: 'Boss Marco — 1st Birthday & Baptism',
    category: 'Invitations',
    year: '2024',
    summary:
      'Playful custom-photo party invitation designed in bright royal blue with 3D block lettering and crisp event details.',
    deliverable: 'Digital Invitation Card',
    palette: {
      bg: 'linear-gradient(155deg, #eff6ff 0%, #dbeafe 55%, #2563eb 100%)',
      accent: '#1d4ed8',
      text: '#0f2957',
      subtext: '#1e40af',
    },
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'nazarene-gold-poster',
    title: 'Church of Nazarene — Thanksgiving Card',
    category: 'Invitations',
    year: '2022',
    summary:
      'Luminous warm gold bokeh thanksgiving invitation framed by delicate line-art gift icons and refined serif display lettering.',
    deliverable: 'Vertical Invitation Card',
    palette: {
      bg: 'linear-gradient(160deg, #faf1d1 0%, #ecd48f 56%, #cfa84d 100%)',
      accent: '#111113',
      text: '#1a1508',
      subtext: '#4a3d1c',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'bagong-bayan-invite',
    title: 'Bagong Bayan — Claiming Invitation',
    category: 'Invitations',
    year: '2022',
    summary:
      'Minimal ivory fellowship card pairing a botanical autumn wreath, Psalm 145:5–7 scripture, gold brush script, and numbered claiming stub.',
    deliverable: 'Printable Event Invitation',
    palette: {
      bg: 'linear-gradient(155deg, #fdf6f0 0%, #f5e6db 60%, #e5cbb8 100%)',
      accent: '#8c6b32',
      text: '#5c4033',
      subtext: '#7c5d4c',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'nazarene-horizontal-gold',
    title: 'Thanksgiving Invite — Gold Bokeh',
    category: 'Invitations',
    year: '2022',
    summary:
      'Horizontal church invitation variant combining script callouts, ornamental dividers, and warm holiday shimmer.',
    deliverable: 'Landscape Invitation Card',
    palette: {
      bg: 'linear-gradient(145deg, #fcf4d6 0%, #ebd189 60%, #c8a24a 100%)',
      accent: '#111113',
      text: '#1c1709',
      subtext: '#4a3c19',
    },
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'nazarene-minimal-cross',
    title: 'Thanksgiving Invite — Minimal Cross',
    category: 'Invitations',
    year: '2022',
    summary:
      'Serene minimalist thanksgiving card anchored by soft blush-ivory space, praying hands line art, botanical wreath detail, and muted bronze type.',
    deliverable: 'Landscape Invitation Card',
    palette: {
      bg: 'linear-gradient(145deg, #fffaf6 0%, #f6ede6 62%, #eadbd0 100%)',
      accent: '#8c6b32',
      text: '#5b473e',
      subtext: '#826c62',
    },
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-6',
  },
];

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Posters & Flyers',
  'Invitations',
  'Books & Brochures',
  'Typography & Merch',
];

export const PRICING_GROUPS: PricingGroup[] = [
  {
    id: 'general',
    title: 'General Graphic Designs',
    subtitle: 'Print-ready and digital visuals for everyday launches, events, and publishing.',
    items: [
      { name: 'Posters / Flyers', php: 500, usd: 20 },
      { name: 'Business Cards', php: 250, usd: 10 },
      { name: 'Invitation Cards', php: 250, usd: 10 },
      { name: 'Banner / Tarpaulin', php: 1000, usd: 30 },
      { name: 'Thumbnails', php: 500, usd: 20 },
      { name: 'Book Cover', php: 1500, usd: 50 },
    ],
  },
  {
    id: 'branding',
    title: 'For Business Designs / Branding',
    subtitle: 'Cohesive visual identities tailored to help growing businesses stand out.',
    items: [
      { name: 'Basic Logo Design', php: 1000, usd: 50 },
      { name: 'Complete Brand Identity', php: 2500, usd: 100 },
      { name: 'Packaging Design', php: 1500, usd: 70 },
    ],
  },
  {
    id: 'other',
    title: 'Other Services Offered',
    subtitle: 'Specialized editorial layouts, apparel graphics, and creative retouching.',
    items: [
      { name: 'Photo Manipulation', php: 500, usd: 20 },
      { name: 'T-Shirt Design', php: 500, usd: 20 },
      { name: 'Magazine Cover', php: 500, usd: 20 },
    ],
  },
];

export const ALL_SERVICE_NAMES = PRICING_GROUPS.flatMap((group) =>
  group.items.map((item) => item.name)
);

