import type { Metadata } from "next";
import { Film } from "lucide-react";
import { REAL_TOUR_VIDEO } from "@/lib/constants";
import { getGallery, getPackages } from "@/lib/store";
import { GalleryGrid } from "@/components/GalleryGrid";
import type { GalleryItem } from "@/types/travel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore the MAHIMA HOLIDAYZ photo gallery featuring real group tours, family holidays, school trips, Shirdi pilgrimage visits, Kerala backwaters, IITA Dubai award certificate, international destinations, and tour video highlights.",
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
          src="/images/tours/tea-estate-group-celebration.jpeg"
          alt="MAHIMA HOLIDAYZ happy group tour in lush tea estates"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Real Journeys &amp; Visual Inspiration
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Photo Gallery &amp; Tour Highlights
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Real memories captured with our happy travellers across tea estates, Kerala
            backwaters, Mysore, Shirdi, hill stations, family stays, and iconic
            international destinations — displayed in their original aspect ratios.
          </p>
        </div>
      </section>

      {/* Real Tour Video Highlight */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ice-100 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sapphire-600 ring-1 ring-ice-200">
              <Film className="h-3.5 w-3.5" />
              Video Highlight
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {REAL_TOUR_VIDEO.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{REAL_TOUR_VIDEO.caption}</p>
          </div>
          <div className="overflow-hidden rounded-3xl bg-navy-950 shadow-2xl ring-1 ring-slate-200">
            <video
              src={REAL_TOUR_VIDEO.src}
              poster={REAL_TOUR_VIDEO.poster}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-navy-950 object-contain"
            >
              Your browser does not support embedded video playback.
            </video>
          </div>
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
