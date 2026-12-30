export type PackageCategory = "domestic" | "international";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: PackageCategory;
  tags: string[];
  duration: string;
  price: number | null;
  priceLabel: string;
  shortDescription: string;
  bannerImage: string;
  posterImage: string | null;
  posterNote: string | null;
  galleryImages: string[];
  destinations: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  hotelDetails: string[];
  mealDetails: string;
  departureDates: string[];
  childPolicy: string;
  bookingConditions: string[];
  importantInfo: string[];
  featured: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  locationLabel: string;
  imageUrl: string;
  sortOrder: number;
  active: boolean;
  updatedAt: string;
}

export type GalleryCategory =
  | "international"
  | "india"
  | "mountains"
  | "beaches"
  | "hotels"
  | "family"
  | "group"
  | "pilgrimage"
  | "awards"
  | "posters";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  imageUrl: string;
  sortOrder: number;
  createdAt: string;
  fit?: "cover" | "contain";
}

export type EnquiryStatus = "new" | "contacted" | "closed";

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  packageName: string;
  travelDate: string;
  travelers: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface SiteStore {
  packages: TourPackage[];
  banners: HeroBanner[];
  gallery: GalleryItem[];
  enquiries: CustomerEnquiry[];
}
