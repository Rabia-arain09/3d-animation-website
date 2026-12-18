export interface Colorway {
  name: string;
  hex: string;
  accentHex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: "Over-Ear" | "Earbuds" | "Gaming" | "Accessories";
  badge?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  colorways: Colorway[];
  inBox: string[];
  specs: {
    driver: string;
    anc: string;
    battery: string;
    connectivity: string;
    weight: string;
    codec: string;
  };
  acousticProfile: {
    bass: number;
    mids: number;
    treble: number;
    isolation: number;
    comfort: number;
  };
  reviews: ProductReview[];
}

export const PRODUCTS: Product[] = [
  {
    id: "wh-1000xm6",
    slug: "wh-1000xm6",
    name: "Sony WH-1000XM6",
    subtitle: "Flagship Wireless Noise-Cancelling Headphones",
    category: "Over-Ear",
    badge: "Flagship 2026",
    price: 449,
    rating: 4.9,
    reviewCount: 1284,
    description:
      "Re-engineered from the ground up with our dual-chip QN3e + V2 architecture, 30mm carbon fiber composite drivers, and 8 beamforming MEMS microphones. Experience studio-grade clarity and adaptive silence that disappears around you.",
    image: "/frames/ezgif-frame-001.jpg",
    colorways: [
      { name: "Matte Obsidian", hex: "#141416", accentHex: "#00D6FF" },
      { name: "Midnight Sapphire", hex: "#0F1B33", accentHex: "#0050FF" },
      { name: "Platinum Titanium", hex: "#B9BDC2", accentHex: "#E2E8F0" },
    ],
    inBox: [
      "WH-1000XM6 Wireless Headphones",
      "Molded Hardshell Travel Case",
      "Braided USB-C Charging Cable (1.2m)",
      "Gold-Plated 3.5mm Studio Audio Cable",
      "In-Flight Dual-Pin Adapter",
    ],
    specs: {
      driver: "30mm Carbon Fiber Composite Dome",
      anc: "Dual-Chip QN3e + V2 (700+ samples/sec)",
      battery: "40 Hours ANC On / 3-min = 3 hrs",
      connectivity: "Bluetooth 5.4, Multipoint, USB-C Audio",
      weight: "248g Ultra-Light Magnesium Yoke",
      codec: "LDAC, AAC, SBC, LC3 (LE Audio)",
    },
    acousticProfile: {
      bass: 92,
      mids: 95,
      treble: 96,
      isolation: 99,
      comfort: 97,
    },
    reviews: [
      {
        id: "rev-1",
        author: "Marcus Vance",
        role: "Mastering Engineer",
        rating: 5,
        date: "2026-11-18",
        title: "Reference-grade separation with zero cabin rumble",
        body: "I flew 14 hours from Tokyo to London mixing stems on these. The carbon fiber drivers have uncanny transient speed, and the QN3e processor erased engine drone completely.",
        verified: true,
      },
      {
        id: "rev-2",
        author: "Elena Rostova",
        role: "Product Designer",
        rating: 5,
        date: "2026-11-29",
        title: "Featherweight clamping force, all-day comfort",
        body: "Finally a flagship ANC headphone I can wear for an 8-hour deep work session without ear fatigue. The Matte Obsidian finish looks sculpted.",
        verified: true,
      },
    ],
  },
  {
    id: "wh-1000xm6-studio",
    slug: "wh-1000xm6-studio",
    name: "WH-1000XM6 Studio Edition",
    subtitle: "Mastering-Grade Wireless + 4.4mm Balanced",
    category: "Over-Ear",
    badge: "Limited Edition",
    price: 549,
    originalPrice: 599,
    rating: 5.0,
    reviewCount: 342,
    description:
      "Hand-matched 30mm drivers calibrated to ±0.5dB tolerance, bundled with a 4.4mm Pentaconn balanced Kimber Kable, Alcantara studio earpads, and lossless USB-C DAC mode up to 32-bit/384kHz.",
    image: "/frames/ezgif-frame-070.jpg",
    colorways: [
      { name: "Carbon Stealth", hex: "#0A0A0C", accentHex: "#00D6FF" },
      { name: "Graphite Silver", hex: "#4A4E57", accentHex: "#38BDF8" },
    ],
    inBox: [
      "WH-1000XM6 Studio Edition Headphones",
      "4.4mm Pentaconn Balanced Studio Cable",
      "Alcantara Spare Ear Cushions",
      "Serialized Flight Case",
      "Calibration Certificate",
    ],
    specs: {
      driver: "30mm Hand-Matched Carbon Composite",
      anc: "Dual-Chip QN3e + V2 Studio Bypass",
      battery: "40 Hours ANC On / USB-C 32-bit DAC",
      connectivity: "Bluetooth 5.4, 4.4mm Balanced, USB-C",
      weight: "254g",
      codec: "LDAC, Lossless USB-C PCM 384kHz",
    },
    acousticProfile: {
      bass: 90,
      mids: 99,
      treble: 98,
      isolation: 98,
      comfort: 99,
    },
    reviews: [
      {
        id: "rev-3",
        author: "Kenji Takahashi",
        role: "Film Composer",
        rating: 5,
        date: "2026-12-01",
        title: "The Alcantara pads and USB-C DAC mode are a revelation",
        body: "Plugged straight into my MacBook Pro over USB-C, the imaging is wide and surgical. Worth every dollar over the standard edition.",
        verified: true,
      },
    ],
  },
  {
    id: "wf-1000xm6",
    slug: "wf-1000xm6",
    name: "Sony WF-1000XM6",
    subtitle: "Flagship True Wireless Noise-Cancelling Earbuds",
    category: "Earbuds",
    badge: "New Arrival",
    price: 299,
    rating: 4.8,
    reviewCount: 860,
    description:
      "Pocket-sized acoustic engineering. Powered by the Integrated Processor V2 and Dynamic Driver X, delivering flagship over-ear silence in an ergonomic, IPX4 water-resistant shell.",
    image: "/frames/ezgif-frame-025.jpg",
    colorways: [
      { name: "Obsidian Black", hex: "#121215", accentHex: "#00D6FF" },
      { name: "Smoky Quartz", hex: "#8A837E", accentHex: "#93C5FD" },
    ],
    inBox: [
      "WF-1000XM6 Earbuds (L/R)",
      "Qi Wireless Charging Case",
      "Noise Isolation Foam Tips (SS, S, M, L)",
      "USB-C Charging Cable",
    ],
    specs: {
      driver: "8.4mm Dynamic Driver X",
      anc: "Integrated Processor V2 + Dual Feedback Mics",
      battery: "10 hrs (Buds) + 20 hrs (Case)",
      connectivity: "Bluetooth 5.4, Auracast, Multipoint",
      weight: "5.4g per earbud",
      codec: "LDAC, AAC, SBC, LC3",
    },
    acousticProfile: {
      bass: 89,
      mids: 93,
      treble: 92,
      isolation: 95,
      comfort: 94,
    },
    reviews: [
      {
        id: "rev-4",
        author: "Sana Patel",
        role: "Daily Commuter",
        rating: 5,
        date: "2026-11-22",
        title: "Subway noise vanishes instantly",
        body: "The foam tips seal effortlessly and the case is 20% smaller than the XM5. Best earbuds I have ever owned.",
        verified: true,
      },
    ],
  },
  {
    id: "wh-ult900n",
    slug: "wh-ult900n",
    name: "Sony ULT WEAR 2",
    subtitle: "Deep-Bass Wireless ANC Headphones",
    category: "Over-Ear",
    price: 199,
    originalPrice: 229,
    rating: 4.7,
    reviewCount: 615,
    description:
      "Press the ULT button for two stages of visceral, club-grade sub-bass without muddying vocals. Built with a 40mm custom neodymium driver and folding travel hinge.",
    image: "/frames/ezgif-frame-045.jpg",
    colorways: [
      { name: "Matte Black", hex: "#161618", accentHex: "#0050FF" },
      { name: "Forest Gray", hex: "#4D5753", accentHex: "#00D6FF" },
      { name: "Off-White", hex: "#E5E7EB", accentHex: "#0050FF" },
    ],
    inBox: [
      "ULT WEAR 2 Headphones",
      "Soft Zip Carry Case",
      "USB-C Cable",
      "3.5mm Audio Cable",
    ],
    specs: {
      driver: "40mm High-Excursion Neodymium",
      anc: "V1 Integrated ANC Processor",
      battery: "35 Hours ANC On / 50 Hours Off",
      connectivity: "Bluetooth 5.3, Multipoint",
      weight: "255g",
      codec: "LDAC, AAC, SBC",
    },
    acousticProfile: {
      bass: 99,
      mids: 84,
      treble: 85,
      isolation: 88,
      comfort: 91,
    },
    reviews: [],
  },
  {
    id: "inzone-h9-ii",
    slug: "inzone-h9-ii",
    name: "Sony INZONE H9 II",
    subtitle: "360 Spatial Sound Gaming & Studio Headset",
    category: "Gaming",
    badge: "Esports Pro",
    price: 329,
    rating: 4.8,
    reviewCount: 410,
    description:
      "Ultra-low-latency 2.4GHz USB-C wireless + simultaneous Bluetooth. Pinpoint footsteps in 360 Spatial Sound with a retractable AI noise-filtering boom mic.",
    image: "/frames/ezgif-frame-095.jpg",
    colorways: [
      { name: "Obsidian Stealth", hex: "#101114", accentHex: "#00D6FF" },
      { name: "Glacier White", hex: "#F3F4F6", accentHex: "#0050FF" },
    ],
    inBox: [
      "INZONE H9 II Headset",
      "2.4GHz Ultra-Low Latency USB-C Dongle",
      "USB-C Braided Cable",
    ],
    specs: {
      driver: "40mm Diaphragm with Bass Ducts",
      anc: "Dual-Sensor ANC + Ambient Mode",
      battery: "36 Hours Continuous Play",
      connectivity: "2.4GHz Wireless + Bluetooth 5.3",
      weight: "310g",
      codec: "LC3plus, AAC, SBC",
    },
    acousticProfile: {
      bass: 91,
      mids: 90,
      treble: 94,
      isolation: 91,
      comfort: 96,
    },
    reviews: [],
  },
  {
    id: "muc-balanced-kit",
    slug: "muc-balanced-kit",
    name: "MUC-S12SB1 Studio Kit",
    subtitle: "4.4mm Balanced Cable & Carbon Travel Case",
    category: "Accessories",
    price: 89,
    rating: 4.9,
    reviewCount: 194,
    description:
      "8-wire braided oxygen-free copper cable engineered with Kimber Kable for zero crosstalk, paired with our crush-resistant ballistic nylon travel case.",
    image: "/frames/ezgif-frame-115.jpg",
    colorways: [
      { name: "Copper & Obsidian", hex: "#1C1917", accentHex: "#00D6FF" },
    ],
    inBox: [
      "MUC-S12SB1 4.4mm Balanced Cable (1.2m)",
      "Ballistic Nylon Travel Case",
      "Microfiber Acoustic Cloth",
    ],
    specs: {
      driver: "N/A (Accessory)",
      anc: "Passive Shielding",
      battery: "N/A",
      connectivity: "4.4mm Pentaconn to 3.5mm Gold",
      weight: "145g (Kit)",
      codec: "Pure Analog Signal",
    },
    acousticProfile: {
      bass: 95,
      mids: 95,
      treble: 97,
      isolation: 100,
      comfort: 95,
    },
    reviews: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
