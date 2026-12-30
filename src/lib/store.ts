import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type {
  CustomerEnquiry,
  EnquiryStatus,
  GalleryItem,
  HeroBanner,
  ItineraryDay,
  SiteStore,
  TourPackage,
} from "@/types/travel";
import { INITIAL_SITE_STORE } from "./seed-data";
import { getSupabaseAdmin } from "./supabase";

// On Vercel / serverless environments, process.cwd() is read-only.
// Use os.tmpdir() when running on Vercel, otherwise ./.data locally.
const LOCAL_DB_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "mahima-holidayz-data")
  : path.join(process.cwd(), ".data");
const LOCAL_DB_FILE = path.join(LOCAL_DB_DIR, "db.json");

let memoryStore: SiteStore | null = null;

async function readLocalStore(): Promise<SiteStore> {
  try {
    const raw = await fs.readFile(LOCAL_DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteStore>;
    return {
      packages: Array.isArray(parsed.packages) ? parsed.packages : INITIAL_SITE_STORE.packages,
      banners: Array.isArray(parsed.banners) ? parsed.banners : INITIAL_SITE_STORE.banners,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : INITIAL_SITE_STORE.gallery,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    // Never write to disk during a read; return in-memory / seed data safely.
    if (!memoryStore) {
      memoryStore = structuredClone(INITIAL_SITE_STORE);
    }
    return memoryStore;
  }
}

async function writeLocalStore(store: SiteStore): Promise<void> {
  memoryStore = store;
  try {
    await fs.mkdir(LOCAL_DB_DIR, { recursive: true });
    const tmpFile = `${LOCAL_DB_FILE}.${process.pid}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(store, null, 2), "utf8");
    await fs.rename(tmpFile, LOCAL_DB_FILE);
  } catch {
    // Gracefully fall back to in-memory store on read-only filesystems.
  }
}

// ---------- Mappers for Supabase snake_case rows ----------

function mapPackageFromRow(row: Record<string, unknown>): TourPackage {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    category: row.category === "domestic" ? "domestic" : "international",
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    duration: String(row.duration ?? ""),
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    priceLabel: String(row.price_label ?? ""),
    shortDescription: String(row.short_description ?? ""),
    bannerImage: String(row.banner_image ?? "/images/destinations/europe.jpg"),
    posterImage: row.poster_image ? String(row.poster_image) : null,
    posterNote: row.poster_note ? String(row.poster_note) : null,
    galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images.map(String) : [],
    destinations: Array.isArray(row.destinations) ? row.destinations.map(String) : [],
    highlights: Array.isArray(row.highlights) ? row.highlights.map(String) : [],
    itinerary: Array.isArray(row.itinerary) ? (row.itinerary as ItineraryDay[]) : [],
    inclusions: Array.isArray(row.inclusions) ? row.inclusions.map(String) : [],
    exclusions: Array.isArray(row.exclusions) ? row.exclusions.map(String) : [],
    hotelDetails: Array.isArray(row.hotel_details) ? row.hotel_details.map(String) : [],
    mealDetails: String(row.meal_details ?? ""),
    departureDates: Array.isArray(row.departure_dates) ? row.departure_dates.map(String) : [],
    childPolicy: String(row.child_policy ?? ""),
    bookingConditions: Array.isArray(row.booking_conditions)
      ? row.booking_conditions.map(String)
      : [],
    importantInfo: Array.isArray(row.important_info) ? row.important_info.map(String) : [],
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order ?? 0),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapPackageToRow(pkg: TourPackage): Record<string, unknown> {
  return {
    id: pkg.id,
    slug: pkg.slug,
    title: pkg.title,
    subtitle: pkg.subtitle,
    category: pkg.category,
    tags: pkg.tags,
    duration: pkg.duration,
    price: pkg.price,
    price_label: pkg.priceLabel,
    short_description: pkg.shortDescription,
    banner_image: pkg.bannerImage,
    poster_image: pkg.posterImage,
    poster_note: pkg.posterNote,
    gallery_images: pkg.galleryImages,
    destinations: pkg.destinations,
    highlights: pkg.highlights,
    itinerary: pkg.itinerary,
    inclusions: pkg.inclusions,
    exclusions: pkg.exclusions,
    hotel_details: pkg.hotelDetails,
    meal_details: pkg.mealDetails,
    departure_dates: pkg.departureDates,
    child_policy: pkg.childPolicy,
    booking_conditions: pkg.bookingConditions,
    important_info: pkg.importantInfo,
    featured: pkg.featured,
    sort_order: pkg.sortOrder,
    updated_at: new Date().toISOString(),
  };
}

function mapBannerFromRow(row: Record<string, unknown>): HeroBanner {
  return {
    id: String(row.id),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    locationLabel: String(row.location_label ?? ""),
    imageUrl: String(row.image_url),
    sortOrder: Number(row.sort_order ?? 0),
    active: Boolean(row.active),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapGalleryFromRow(row: Record<string, unknown>): GalleryItem {
  return {
    id: String(row.id),
    title: String(row.title),
    category: String(row.category) as GalleryItem["category"],
    location: String(row.location ?? ""),
    imageUrl: String(row.image_url),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapEnquiryFromRow(row: Record<string, unknown>): CustomerEnquiry {
  return {
    id: String(row.id),
    name: String(row.name),
    phone: String(row.phone),
    email: String(row.email ?? ""),
    packageName: String(row.package_name ?? ""),
    travelDate: String(row.travel_date ?? ""),
    travelers: String(row.travelers ?? ""),
    message: String(row.message ?? ""),
    status: String(row.status ?? "new") as EnquiryStatus,
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

// ---------- Data Backend Info ----------

export function getDataBackendMode(): "supabase" | "local" {
  return getSupabaseAdmin() ? "supabase" : "local";
}

// ---------- Packages ----------

export async function getPackages(): Promise<TourPackage[]> {
  try {
    const supa = getSupabaseAdmin();
    if (supa) {
      const { data, error } = await supa
        .from("packages")
        .select("*")
        .order("sort_order", { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((r) => mapPackageFromRow(r as Record<string, unknown>));
      }
      if (!error && data && data.length === 0) {
        return INITIAL_SITE_STORE.packages;
      }
    }
  } catch (err) {
    console.error("getPackages Supabase fallback:", err);
  }
  const store = await readLocalStore();
  return [...store.packages].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getPackageBySlug(slug: string): Promise<TourPackage | null> {
  const list = await getPackages();
  return list.find((p) => p.slug === slug) ?? null;
}

export async function upsertPackage(pkg: TourPackage): Promise<TourPackage> {
  const normalized: TourPackage = {
    ...pkg,
    id: pkg.id || `pkg-${crypto.randomUUID().slice(0, 8)}`,
    updatedAt: new Date().toISOString(),
  };

  const supa = getSupabaseAdmin();
  if (supa) {
    const { data, error } = await supa
      .from("packages")
      .upsert(mapPackageToRow(normalized), { onConflict: "id" })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapPackageFromRow(data as Record<string, unknown>);
  }

  const store = await readLocalStore();
  const idx = store.packages.findIndex((p) => p.id === normalized.id);
  if (idx >= 0) {
    store.packages[idx] = normalized;
  } else {
    store.packages.push(normalized);
  }
  await writeLocalStore(store);
  return normalized;
}

export async function deletePackage(id: string): Promise<void> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { error } = await supa.from("packages").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.packages = store.packages.filter((p) => p.id !== id);
  await writeLocalStore(store);
}

// ---------- Banners ----------

export async function getBanners(onlyActive = false): Promise<HeroBanner[]> {
  try {
    const supa = getSupabaseAdmin();
    if (supa) {
      let query = supa.from("banners").select("*").order("sort_order", { ascending: true });
      if (onlyActive) query = query.eq("active", true);
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data.map((r) => mapBannerFromRow(r as Record<string, unknown>));
      }
      if (!error && data && data.length === 0) {
        return onlyActive
          ? INITIAL_SITE_STORE.banners.filter((b) => b.active)
          : INITIAL_SITE_STORE.banners;
      }
    }
  } catch (err) {
    console.error("getBanners Supabase fallback:", err);
  }

  const store = await readLocalStore();
  const sorted = [...store.banners].sort((a, b) => a.sortOrder - b.sortOrder);
  return onlyActive ? sorted.filter((b) => b.active) : sorted;
}

export async function upsertBanner(banner: HeroBanner): Promise<HeroBanner> {
  const normalized: HeroBanner = {
    ...banner,
    id: banner.id || `banner-${crypto.randomUUID().slice(0, 8)}`,
    updatedAt: new Date().toISOString(),
  };

  const supa = getSupabaseAdmin();
  if (supa) {
    const { data, error } = await supa
      .from("banners")
      .upsert(
        {
          id: normalized.id,
          title: normalized.title,
          subtitle: normalized.subtitle,
          location_label: normalized.locationLabel,
          image_url: normalized.imageUrl,
          sort_order: normalized.sortOrder,
          active: normalized.active,
          updated_at: normalized.updatedAt,
        },
        { onConflict: "id" }
      )
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapBannerFromRow(data as Record<string, unknown>);
  }

  const store = await readLocalStore();
  const idx = store.banners.findIndex((b) => b.id === normalized.id);
  if (idx >= 0) {
    store.banners[idx] = normalized;
  } else {
    store.banners.push(normalized);
  }
  await writeLocalStore(store);
  return normalized;
}

export async function deleteBanner(id: string): Promise<void> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { error } = await supa.from("banners").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.banners = store.banners.filter((b) => b.id !== id);
  await writeLocalStore(store);
}

// ---------- Gallery ----------

export async function getGallery(): Promise<GalleryItem[]> {
  try {
    const supa = getSupabaseAdmin();
    if (supa) {
      const { data, error } = await supa
        .from("gallery_items")
        .select("*")
        .order("sort_order", { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((r) => mapGalleryFromRow(r as Record<string, unknown>));
      }
      if (!error && data && data.length === 0) {
        return INITIAL_SITE_STORE.gallery;
      }
    }
  } catch (err) {
    console.error("getGallery Supabase fallback:", err);
  }

  const store = await readLocalStore();
  return [...store.gallery].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function addGalleryItem(
  item: Omit<GalleryItem, "id" | "createdAt">
): Promise<GalleryItem> {
  const created: GalleryItem = {
    ...item,
    id: `gal-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };

  const supa = getSupabaseAdmin();
  if (supa) {
    const { data, error } = await supa
      .from("gallery_items")
      .insert({
        id: created.id,
        title: created.title,
        category: created.category,
        location: created.location,
        image_url: created.imageUrl,
        sort_order: created.sortOrder,
        created_at: created.createdAt,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapGalleryFromRow(data as Record<string, unknown>);
  }

  const store = await readLocalStore();
  store.gallery.push(created);
  await writeLocalStore(store);
  return created;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { error } = await supa.from("gallery_items").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.gallery = store.gallery.filter((g) => g.id !== id);
  await writeLocalStore(store);
}

// ---------- Enquiries ----------

export async function getEnquiries(): Promise<CustomerEnquiry[]> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { data, error } = await supa
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => mapEnquiryFromRow(r as Record<string, unknown>));
  }

  const store = await readLocalStore();
  return [...store.enquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createEnquiry(
  input: Omit<CustomerEnquiry, "id" | "status" | "createdAt">
): Promise<CustomerEnquiry> {
  const created: CustomerEnquiry = {
    ...input,
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  const supa = getSupabaseAdmin();
  if (supa) {
    const { data, error } = await supa
      .from("enquiries")
      .insert({
        id: created.id,
        name: created.name,
        phone: created.phone,
        email: created.email,
        package_name: created.packageName,
        travel_date: created.travelDate,
        travelers: created.travelers,
        message: created.message,
        status: created.status,
        created_at: created.createdAt,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapEnquiryFromRow(data as Record<string, unknown>);
  }

  const store = await readLocalStore();
  store.enquiries.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { error } = await supa
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  const target = store.enquiries.find((e) => e.id === id);
  if (target) {
    target.status = status;
    await writeLocalStore(store);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  const supa = getSupabaseAdmin();
  if (supa) {
    const { error } = await supa.from("enquiries").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.enquiries = store.enquiries.filter((e) => e.id !== id);
  await writeLocalStore(store);
}
