export const BUSINESS_INFO = {
  name: "MAHIMA HOLIDAYZ",
  founder: "V. Balaji Venkatraman",
  founderTitle: "Founder",
  founderImage: "/images/founder-balaji.jpg",
  phone: "7010988165",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917010988165",
  email: "mahimaholidayz@gmail.com",
  addressLines: [
    "L.121 Police Colony,",
    "Shanthi Nagar,",
    "Palayamkottai,",
    "Tirunelveli, Tamil Nadu.",
  ],
  fullAddress:
    "L.121 Police Colony, Shanthi Nagar, Palayamkottai, Tirunelveli, Tamil Nadu, India",
  logoPath: "/images/mahima-holidayz-logo.png",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Shanthi+Nagar,+Palayamkottai,+Tirunelveli,+Tamil+Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed",
  googleMapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=L.121+Police+Colony+Shanthi+Nagar+Palayamkottai+Tirunelveli+Tamil+Nadu",
} as const;

export function buildWhatsAppUrl(packageName?: string, customText?: string): string {
  const message = customText
    ? customText
    : packageName
      ? `Hello MAHIMA HOLIDAYZ, I am interested in your ${packageName}. Please share more details.`
      : "Hello MAHIMA HOLIDAYZ, I would like to enquire about your tour packages. Please share more details.";

  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number | null): string | null {
  if (amount === null || Number.isNaN(amount)) return null;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "map-pin"
    | "globe"
    | "plane"
    | "heart"
    | "backpack"
    | "graduation-cap"
    | "stethoscope"
    | "briefcase"
    | "file-check"
    | "users"
    | "compass";
  category: "domestic" | "international" | "general";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "domestic-tour-packages",
    title: "Domestic Tour Packages",
    description:
      "Well-planned holidays across India including Kashmir, Himachal Pradesh, Kerala, Goa, Delhi, Agra, and scenic hill stations.",
    icon: "map-pin",
    category: "domestic",
  },
  {
    id: "international-tour-packages",
    title: "International Tour Packages",
    description:
      "Curated overseas journeys to Dubai, Malaysia, Singapore, Switzerland, Paris, Rome, and multi-country Europe tours.",
    icon: "globe",
    category: "international",
  },
  {
    id: "flight-ticket-booking",
    title: "Flight Ticket Booking",
    description:
      "Convenient domestic and international air ticket reservations tailored to your travel dates and preferred routes.",
    icon: "plane",
    category: "general",
  },
  {
    id: "honeymoon-packages",
    title: "Honeymoon Packages",
    description:
      "Memorable honeymoon trips and romantic getaways with scenic stays, sightseeing, and personalised itineraries for newlyweds.",
    icon: "heart",
    category: "domestic",
  },
  {
    id: "school-tour-packages",
    title: "School Tour Packages",
    description:
      "Safe, educational, and well-coordinated excursions for school students with dedicated tour support.",
    icon: "backpack",
    category: "domestic",
  },
  {
    id: "college-tour-packages",
    title: "College Tour Packages",
    description:
      "Organised industrial visits, campus tours, and group holiday trips designed for college students.",
    icon: "graduation-cap",
    category: "domestic",
  },
  {
    id: "doctors-special-tour-packages",
    title: "Doctors Special Tour Packages",
    description:
      "Thoughtfully scheduled leisure holidays and relaxing group retreats curated specially for doctors and their families.",
    icon: "stethoscope",
    category: "general",
  },
  {
    id: "corporate-tour-packages",
    title: "Corporate Tours & Conference Meetings",
    description:
      "Corporate tours and corporate conference meetings with all arrangements — conference hall & AV setup, hotel stays, catering, flights, coaches, team outings, and incentive tours across India and abroad.",
    icon: "briefcase",
    category: "general",
  },
  {
    id: "visa-assistance",
    title: "Visa Assistance",
    description:
      "Guided documentation support and visa application assistance for smooth international holiday planning.",
    icon: "file-check",
    category: "international",
  },
  {
    id: "family-holiday-packages",
    title: "Family Tour Packages",
    description:
      "Comfortable multi-generational family tours with balanced sightseeing, relaxed pacing, and family-friendly stays.",
    icon: "users",
    category: "general",
  },
  {
    id: "group-tour-packages",
    title: "Group Tour Packages",
    description:
      "Escorted domestic and international group departures bringing together comfort, value, and shared memories.",
    icon: "compass",
    category: "general",
  },
];

export interface PopularDestination {
  name: string;
  region: string;
  category: "domestic" | "international";
  image: string;
  tagline: string;
  packageSlug?: string;
}

export const POPULAR_DESTINATIONS: PopularDestination[] = [
  {
    name: "Dubai",
    region: "United Arab Emirates",
    category: "international",
    image: "/images/destinations/dubai.jpg",
    tagline: "Futuristic skyline, desert safari & Burj Khalifa",
    packageSlug: "dubai-shopping-festival",
  },
  {
    name: "Malaysia",
    region: "Southeast Asia",
    category: "international",
    image: "/images/destinations/malaysia.jpg",
    tagline: "Petronas Towers, Batu Caves & Genting Highlands",
    packageSlug: "malaysia-tour",
  },
  {
    name: "Singapore",
    region: "Southeast Asia",
    category: "international",
    image: "/images/destinations/singapore.jpg",
    tagline: "Marina Bay Sands, gardens & city wonders",
  },
  {
    name: "Europe",
    region: "Multi-Country Circuit",
    category: "international",
    image: "/images/destinations/europe.jpg",
    tagline: "Iconic capitals, scenic Alps & historic canals",
    packageSlug: "europe-group-holiday-2026-27",
  },
  {
    name: "Switzerland",
    region: "Europe",
    category: "international",
    image: "/images/destinations/switzerland.jpg",
    tagline: "Mount Titlis, Lucerne, Interlaken & Jungfraujoch",
    packageSlug: "europe-group-holiday-2026-27",
  },
  {
    name: "Paris",
    region: "France",
    category: "international",
    image: "/images/destinations/paris.jpg",
    tagline: "Eiffel Tower, timeless boulevards & Seine charm",
    packageSlug: "europe-group-holiday-2026-27",
  },
  {
    name: "Rome",
    region: "Italy",
    category: "international",
    image: "/images/destinations/rome.jpg",
    tagline: "Colosseum, heritage architecture & Italian plazas",
    packageSlug: "europe-group-holiday-2026-27",
  },
  {
    name: "Kashmir",
    region: "Jammu & Kashmir, India",
    category: "domestic",
    image: "/images/destinations/kashmir.jpg",
    tagline: "Dal Lake shikara, Gulmarg, Pahalgam & Sonamarg",
    packageSlug: "delhi-agra-kashmir-group-tour",
  },
  {
    name: "Manali",
    region: "Himachal Pradesh, India",
    category: "domestic",
    image: "/images/destinations/manali.jpg",
    tagline: "Solang Valley, pine forests & snow peaks",
    packageSlug: "shimla-manali-honeymoon",
  },
  {
    name: "Shimla",
    region: "Himachal Pradesh, India",
    category: "domestic",
    image: "/images/destinations/shimla.jpg",
    tagline: "Hillside charm, Kufri viewpoints & cool air",
    packageSlug: "shimla-manali-honeymoon",
  },
  {
    name: "Kerala",
    region: "South India",
    category: "domestic",
    image: "/images/tours/kerala-backwaters-boating.jpeg",
    tagline: "Emerald backwaters, boating & lush palms",
  },
  {
    name: "Goa",
    region: "West India",
    category: "domestic",
    image: "/images/destinations/goa.jpg",
    tagline: "Golden beaches, calm waves & sunset horizons",
  },
];

export const REAL_TOUR_VIDEO = {
  src: "/images/tours/tour-memories-video.mp4",
  poster: "/images/tours/tea-estate-group-celebration.jpeg",
  title: "MAHIMA HOLIDAYZ — Real Tour Memories",
  caption: "Moments captured with our happy travellers on tour.",
} as const;

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "group", label: "Group Tours" },
  { id: "family", label: "Family Tours" },
  { id: "india", label: "Indian Destinations" },
  { id: "mountains", label: "Hills & Nature" },
  { id: "pilgrimage", label: "Shirdi & Heritage" },
  { id: "hotels", label: "Stays & Hospitality" },
  { id: "awards", label: "Awards & Recognition" },
  { id: "international", label: "International" },
  { id: "beaches", label: "Beaches" },
  { id: "posters", label: "Package Posters" },
] as const;
