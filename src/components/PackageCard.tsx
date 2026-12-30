import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { TourPackage } from "@/types/travel";
import { buildWhatsAppUrl, formatINR } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const formattedPrice = formatINR(pkg.price);

  return (
    <article className="reveal-on-scroll group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sapphire-500/30 hover:shadow-xl hover:shadow-navy-900/10">
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.bannerImage}
          alt={pkg.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent"
        />

        {/* Top badges */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-navy-900/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {pkg.category === "domestic" ? "Domestic" : "International"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900 shadow-sm">
            <Calendar className="h-3.5 w-3.5 text-sapphire-600" />
            {pkg.duration}
          </span>
        </div>

        {/* Bottom destination summary */}
        {pkg.destinations.length > 0 && (
          <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs font-medium text-white/95">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            <span className="truncate">
              {pkg.destinations.slice(0, 4).join(" • ")}
              {pkg.destinations.length > 4 ? ` +${pkg.destinations.length - 4} more` : ""}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-navy-900 transition-colors group-hover:text-sapphire-600">
          <Link href={`/packages/${pkg.slug}`} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600 rounded">
            {pkg.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {pkg.shortDescription}
        </p>

        {/* Highlights preview */}
        {pkg.highlights.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {pkg.highlights.slice(0, 3).map((item, idx) => (
              <li
                key={idx}
                className="rounded-lg bg-ice-50 px-2.5 py-1 text-xs font-medium text-navy-800 ring-1 ring-ice-200"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Pricing row — only show exact price when provided */}
        <div className="mt-auto pt-5">
          <div className="border-t border-slate-100 pt-4">
            {formattedPrice ? (
              <div className="mb-4 flex items-baseline justify-between gap-2">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Starting From
                  </span>
                  <span className="font-display text-2xl font-extrabold text-navy-900">
                    {formattedPrice}
                  </span>
                </div>
                {pkg.priceLabel && (
                  <span className="text-right text-xs font-medium text-slate-600">
                    {pkg.priceLabel}
                  </span>
                )}
              </div>
            ) : (
              <div className="mb-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Package Pricing
                </span>
                <span className="font-display text-lg font-bold text-sapphire-600">
                  Available on WhatsApp Enquiry
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Link
                href={`/packages/${pkg.slug}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <span>View Details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(pkg.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
