"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import type { HeroBanner } from "@/types/travel";
import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface HeroCarouselProps {
  banners: HeroBanner[];
}

export function HeroCarousel({ banners }: HeroCarouselProps) {
  const slides = banners.length > 0 ? banners : [];
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const userInitiatedRef = useRef(false);

  const goToSlide = useCallback(
    (index: number, announce = true) => {
      const count = slides.length;
      if (count === 0) return;
      const wrapped = ((index % count) + count) % count;
      userInitiatedRef.current = announce;
      setActiveIndex(wrapped);
      const track = trackRef.current;
      if (track) {
        const targetSlide = track.children[wrapped] as HTMLElement | undefined;
        if (targetSlide) {
          track.scrollTo({
            left: targetSlide.offsetLeft,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
        }
      }
      if (announce) {
        setAnnouncement(
          `Slide ${wrapped + 1} of ${count}: ${slides[wrapped]?.locationLabel || slides[wrapped]?.title}`
        );
      }
    },
    [slides]
  );

  // Sync active index if user swipes/scrolls the track manually
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const width = track.clientWidth;
        if (width <= 0) return;
        const nextIdx = Math.round(track.scrollLeft / width);
        if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < slides.length) {
          setActiveIndex(nextIdx);
        }
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeIndex, slides.length]);

  // Auto-advance every 6 seconds unless paused or reduced-motion preferred
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      goToSlide(activeIndex + 1, false);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeIndex, goToSlide, isPaused, slides.length]);

  if (slides.length === 0) return null;

  const currentBanner = slides[activeIndex] ?? slides[0];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured travel destinations"
      className="relative w-full overflow-hidden bg-navy-950"
    >
      {/* Scroll-snapping slide track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Destination slides"
        className="hero-carousel-track relative h-[600px] sm:h-[640px] lg:h-[700px] w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-400"
      >
        {slides.map((banner, idx) => (
          <div
            key={banner.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${slides.length}`}
            className="hero-carousel-slide relative h-full w-full overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner.imageUrl}
              alt={banner.locationLabel || banner.title}
              fetchPriority={idx === 0 ? "high" : "low"}
              loading={idx === 0 ? "eager" : "eager"}
              className={`h-full w-full object-cover object-center ${
                idx === activeIndex && !isPaused ? "hero-image-motion" : ""
              }`}
            />
            {/* Deep blue cinematic gradient overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-navy-950/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/25"
            />
          </div>
        ))}
      </div>

      {/* Foreground Hero Content */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-navy-950/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              <span>{currentBanner.locationLabel || "International & Domestic Tours"}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              Explore The World With{" "}
              <span className="bg-gradient-to-r from-white via-sky-100 to-gold-400 bg-clip-text text-transparent">
                MAHIMA HOLIDAYZ
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg lg:text-xl">
              Discover Beautiful Destinations, Unforgettable Experiences &amp; Memorable
              Journeys.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#featured-packages"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy-900 shadow-xl transition-all hover:-translate-y-0.5 hover:bg-ice-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                Explore Packages
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-whatsapp/30 transition-all hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium uppercase tracking-[0.14em] text-slate-200 sm:text-sm">
              <span>Domestic &amp; International</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold-400 sm:inline-block" />
              <span>Honeymoon Trips &amp; Family Tours</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold-400 sm:inline-block" />
              <span>School, College &amp; Corporate Tours</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold-400 sm:inline-block" />
              <span>17+ Years • Direct Supplier</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Row */}
      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:bottom-7 sm:px-6 lg:px-8">
          {/* Dots */}
          <nav
            aria-label="Choose a destination slide"
            className="flex items-center gap-2 rounded-full bg-navy-950/55 px-3 py-2 backdrop-blur-md"
          >
            {slides.map((banner, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => goToSlide(idx, true)}
                  aria-current={active ? "true" : undefined}
                  aria-label={`Go to slide ${idx + 1}: ${banner.locationLabel || banner.title}`}
                  className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      active
                        ? "w-7 bg-gold-400 ring-1 ring-white/60"
                        : "w-2 bg-white/55 hover:bg-white"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Prev / Play-Pause / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1, true)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1, true)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Polite status region for screen readers */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Subtle quick link for keyboard discovery */}
      <Link href="/packages/europe-group-holiday-2026-27" className="visually-hidden">
        View Europe Group Holiday 2026-27
      </Link>
    </section>
  );
}
