import type { Metadata } from "next";
import { getGallery, getPackages } from "@/lib/store";
import { GalleryGrid } from "@/components/GalleryGrid";
import type { GalleryItem } from "@/types/travel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore the MAHIMA HOLIDAYZ travel photo gallery featuring international destinations, Indian landscapes, mountains, beaches, hotels, family holidays, group tours, and package posters.",
};

export default async function GalleryPage() {
  const [gallery, packages] = await Promise.all([getGallery(), getPackages()]);

  // Automatically surface any uploaded package posters inside the "Package Posters" gallery filter
  const posterItems: GalleryItem[] = packages
    .filter((pkg) => Boolean(pkg.posterImage))
    .map((pkg, idx) => ({
      id: `poster-${pkg.id}`,
      title: `${pkg.title} — Official Poster`,
      category: "posters",
      location: pkg.duration,
      imageUrl: pkg.posterImage!,
      sortOrder: 100 + idx,
      createdAt: pkg.updatedAt,
    }));

  const existingUrls = new Set(gallery.map((g) => g.imageUrl));
  const merged = [
    ...gallery,
    ...posterItems.filter((p) => !existingUrls.has(p.imageUrl)),
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/destinations/europe.jpg"
          alt="Venice Grand Canal Europe"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/75 to-navy-900/50"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Visual Inspiration
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Photo Gallery &amp; Package Posters
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Browse curated destination photography across international capitals,
            Indian heritage, mountains, beaches, luxury stays, group holidays, and
            supplied package posters.
          </p>
        </div>
      </section>

      <section className="bg-ice-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={merged} />
        </div>
      </section>
    </>
  );
}
