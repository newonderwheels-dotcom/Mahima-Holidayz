"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/types/travel";
import { GALLERY_CATEGORIES } from "@/lib/constants";

interface GalleryGridProps {
  items: GalleryItem[];
  initialCategory?: string;
}

export function GalleryGrid({ items, initialCategory = "all" }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeLightbox = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setActiveIndex(null);
  };

  const showPrev = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  };

  const showNext = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  };

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const handleClose = () => setActiveIndex(null);
    dlg.addEventListener("close", handleClose);

    const needsFallback =
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype);

    const handleClick = (event: MouseEvent) => {
      if (!needsFallback || event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    };

    dlg.addEventListener("click", handleClick);
    return () => {
      dlg.removeEventListener("close", handleClose);
      dlg.removeEventListener("click", handleClick);
    };
  }, []);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null || filtered.length === 0
            ? prev
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null || filtered.length === 0 ? prev : (prev + 1) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const currentItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="mb-6 flex flex-wrap justify-center gap-2"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveIndex(null);
              }}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600 ${
                active
                  ? "bg-navy-900 text-white shadow-md shadow-navy-900/20"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-navy-900/30 hover:bg-ice-50 hover:text-navy-900"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Showing {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
      </p>

      {/* Empty category notice */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-ice-50 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-navy-900">
            No items uploaded in this category yet
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Original package posters and additional photos are available on request via
            WhatsApp.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              className={`group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left shadow-sm ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600 ${
                item.fit === "contain" ? "bg-slate-50" : "bg-navy-900"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className={`block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  item.fit === "contain" ? "object-contain" : "object-cover object-top"
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-display text-sm font-bold leading-snug sm:text-base">
                  {item.title}
                </p>
                {item.location && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                    <span>{item.location}</span>
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Native Lightbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        className="m-auto w-[min(94vw,980px)] rounded-3xl bg-navy-950 p-0 text-white shadow-2xl ring-1 ring-white/15"
      >
        {currentItem && (
          <div className="relative">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h1
                  id="lightbox-title"
                  className="font-display text-base font-bold text-white sm:text-lg"
                >
                  {currentItem.title}
                </h1>
                {currentItem.location && (
                  <p className="text-xs text-slate-300">{currentItem.location}</p>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                autoFocus
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/50 p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentItem.imageUrl}
                alt={currentItem.title}
                className="max-h-[72vh] w-auto rounded-xl object-contain"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/75 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-900"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/75 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-900"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
