import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Calendar,
  CalendarClock,
  CheckCircle2,
  FileText,
  Info,
  MapPin,
  ShieldAlert,
  Users,
  Utensils,
  XCircle,
} from "lucide-react";
import { buildWhatsAppUrl, formatINR } from "@/lib/constants";
import { getPackageBySlug, getPackages } from "@/lib/store";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };

  return {
    title: `${pkg.title} (${pkg.duration})`,
    description: pkg.shortDescription,
    openGraph: {
      title: `${pkg.title} | MAHIMA HOLIDAYZ`,
      description: pkg.shortDescription,
      images: [{ url: pkg.bannerImage }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pkg, allPackages] = await Promise.all([
    getPackageBySlug(slug),
    getPackages(),
  ]);

  if (!pkg) {
    notFound();
  }

  const formattedPrice = formatINR(pkg.price);
  const waUrl = buildWhatsAppUrl(pkg.title);
  const related = allPackages.filter((p) => p.id !== pkg.id).slice(0, 3);
  const isPdfPoster = pkg.posterImage?.toLowerCase().endsWith(".pdf");

  return (
    <>
      {/* 1. Large Destination Banner */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="relative h-[420px] sm:h-[490px] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pkg.bannerImage}
            alt={pkg.title}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/25"
          />
        </div>

        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
            <Link
              href={pkg.category === "domestic" ? "/domestic-tours" : "/international-tours"}
              className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>
                Back to {pkg.category === "domestic" ? "Domestic" : "International"} Tours
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-sapphire-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {pkg.category === "domestic" ? "Domestic Tour" : "International Tour"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900">
                <Calendar className="h-3.5 w-3.5 text-sapphire-600" />
                {pkg.duration}
              </span>
              {pkg.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-navy-900/70 px-3 py-1 text-xs font-medium text-gold-400 ring-1 ring-white/20 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {pkg.title}
            </h1>
            {pkg.subtitle && (
              <p className="mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
                {pkg.subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="bg-ice-50 py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left 8 columns: Details */}
          <div className="space-y-8 lg:col-span-8">
            {/* Overview & Highlights */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Tour Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {pkg.shortDescription}
              </p>

              {pkg.destinations.length > 0 && (
                <div className="mt-6">
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sapphire-600">
                    <MapPin className="h-4 w-4" />
                    Destinations Covered ({pkg.destinations.length})
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {pkg.destinations.map((dest) => (
                      <span
                        key={dest}
                        className="rounded-full bg-ice-100 px-3.5 py-1.5 text-sm font-medium text-navy-900 ring-1 ring-ice-200"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {pkg.highlights.length > 0 && (
                <div className="mt-7 border-t border-slate-100 pt-6">
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Key Highlights
                  </h3>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {pkg.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sapphire-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Original Poster / PDF Section */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-sapphire-600" />
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Original Package Poster / Brochure
                </h2>
              </div>

              {pkg.posterImage ? (
                isPdfPoster ? (
                  <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-ice-200 bg-ice-50 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-display text-base font-bold text-navy-900">
                        Official PDF Brochure Uploaded
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Open or download the original supplied package brochure.
                      </p>
                    </div>
                    <a
                      href={pkg.posterImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sapphire-600"
                    >
                      View Official PDF
                    </a>
                  </div>
                ) : (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pkg.posterImage}
                      alt={`${pkg.title} original poster`}
                      className="mx-auto max-h-[680px] w-auto object-contain"
                    />
                  </div>
                )
              ) : (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-semibold">
                      Original poster / PDF not yet uploaded
                    </p>
                    <p className="mt-1 text-amber-800">
                      {pkg.posterNote ||
                        "Please message us on WhatsApp to receive the original supplied poster or PDF brochure."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Departure Dates (only show dates when supplied) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5">
                <CalendarClock className="h-5 w-5 text-sapphire-600" />
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Departure Dates
                </h2>
              </div>
              {pkg.departureDates.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {pkg.departureDates.map((d, idx) => (
                    <span
                      key={idx}
                      className="rounded-xl bg-ice-100 px-4 py-2 text-sm font-semibold text-navy-900 ring-1 ring-ice-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-600">
                  Departure dates are shared as per the original package poster / PDF and
                  seat availability. Please enquire on WhatsApp for upcoming confirmed
                  departures.
                </p>
              )}
            </div>

            {/* Day-wise Itinerary */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Day-Wise Itinerary
              </h2>
              {pkg.itinerary.length > 0 ? (
                <ol className="mt-6 space-y-5 border-l-2 border-ice-200 pl-6">
                  {pkg.itinerary.map((day) => (
                    <li key={day.day} className="relative">
                      <span className="absolute -left-[33px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-white ring-4 ring-white">
                        {day.day}
                      </span>
                      <h3 className="font-display text-base font-bold text-navy-900 sm:text-lg">
                        Day {day.day}: {day.title}
                      </h3>
                      {day.description && (
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {day.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Complete day-wise itinerary is available in the original supplied
                  poster / PDF. Contact MAHIMA HOLIDAYZ on WhatsApp and we will send you
                  the full schedule immediately.
                </p>
              )}
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-900">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span>Package Inclusions</span>
                </h2>
                {pkg.inclusions.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                    {pkg.inclusions.map((inc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-600">
                    As specified in the original supplied package poster / PDF. Enquire
                    on WhatsApp for exact inclusions.
                  </p>
                )}
              </div>

              <div className="rounded-3xl border border-rose-200/80 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-900">
                  <XCircle className="h-5 w-5 text-rose-600" />
                  <span>Package Exclusions</span>
                </h2>
                {pkg.exclusions.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                    {pkg.exclusions.map((exc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-600">
                    As specified in the original supplied package poster / PDF. Enquire
                    on WhatsApp for complete exclusions.
                  </p>
                )}
              </div>
            </div>

            {/* Hotels & Meals */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-900">
                  <Building2 className="h-5 w-5 text-sapphire-600" />
                  <span>Hotel Details</span>
                </h2>
                {pkg.hotelDetails.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {pkg.hotelDetails.map((hotel, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sapphire-600" />
                        <span>{hotel}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-600">
                    Exact hotel names and room category follow the original package
                    poster / PDF. Contact us on WhatsApp for hotel details.
                  </p>
                )}
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-900">
                  <Utensils className="h-5 w-5 text-sapphire-600" />
                  <span>Meal Details</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {pkg.mealDetails ||
                    "Breakfast, lunch, and dinner details follow the original supplied package poster / PDF."}
                </p>
              </div>
            </div>

            {/* Child Policy & Booking Conditions (if provided or Europe PDF) */}
            {(pkg.childPolicy ||
              pkg.bookingConditions.length > 0 ||
              pkg.slug === "europe-group-holiday-2026-27") && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy-900">
                  <ShieldAlert className="h-5 w-5 text-sapphire-600" />
                  <span>Child Policy &amp; Booking Conditions</span>
                </h2>
                <div className="mt-4 space-y-4 text-sm text-slate-700">
                  <div>
                    <h3 className="flex items-center gap-1.5 font-bold text-navy-900">
                      <Users className="h-4 w-4 text-sapphire-600" />
                      Child Policy
                    </h3>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      {pkg.childPolicy ||
                        "As per the original supplied Europe Group Holiday 2026–27 PDF. Please request the PDF on WhatsApp for exact child-with-bed and child-without-bed terms."}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-4">
                    <h3 className="font-bold text-navy-900">
                      Important Booking Conditions
                    </h3>
                    {pkg.bookingConditions.length > 0 ? (
                      <ul className="mt-2 space-y-2 text-slate-600">
                        {pkg.bookingConditions.map((cond, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                            <span>{cond}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 leading-relaxed text-slate-600">
                        Exact payment schedule, cancellation terms, and booking conditions
                        follow the original supplied PDF brochure.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Important Info */}
            {pkg.importantInfo.length > 0 && (
              <div className="rounded-3xl border border-ice-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-900">
                  <Info className="h-5 w-5 text-sapphire-600" />
                  <span>Important Information</span>
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {pkg.importantInfo.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sapphire-600" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Destination Gallery */}
            {pkg.galleryImages.length > 0 && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Destination Gallery
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {pkg.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl bg-navy-900 ring-1 ring-slate-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`${pkg.title} gallery photo ${idx + 1}`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4 columns: Sticky Enquiry Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-navy-900/5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sapphire-600">
                  Package Summary
                </p>

                {formattedPrice ? (
                  <div className="mt-3">
                    <span className="block font-display text-4xl font-extrabold text-navy-900">
                      {formattedPrice}
                    </span>
                    {pkg.priceLabel && (
                      <span className="mt-1 block text-sm font-medium text-slate-600">
                        {pkg.priceLabel}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="mt-3">
                    <span className="block font-display text-2xl font-extrabold text-navy-900">
                      Price on Enquiry
                    </span>
                    <span className="mt-1 block text-sm text-slate-600">
                      Shared directly via WhatsApp based on travel dates
                    </span>
                  </div>
                )}

                <dl className="mt-6 space-y-3 border-y border-slate-100 py-5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-semibold text-navy-900">{pkg.duration}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Category</dt>
                    <dd className="font-semibold capitalize text-navy-900">
                      {pkg.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Destinations</dt>
                    <dd className="font-semibold text-navy-900">
                      {pkg.destinations.length} places
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-4 text-sm font-bold text-white shadow-lg shadow-whatsapp/25 transition-all hover:bg-whatsapp-dark"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <Link
                    href={`/contact?package=${encodeURIComponent(pkg.title)}`}
                    className="flex w-full items-center justify-center rounded-full border-2 border-navy-900 px-6 py-3.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
                  >
                    Send Detailed Enquiry
                  </Link>
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                  Clicking WhatsApp opens a pre-filled message for{" "}
                  <strong className="text-slate-700">{pkg.title}</strong>.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {related.length > 0 && (
          <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              Explore Other Packages
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <Link
                  key={other.id}
                  href={`/packages/${other.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all hover:border-sapphire-500/40 hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={other.bannerImage}
                    alt={other.title}
                    loading="lazy"
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-navy-900 group-hover:text-sapphire-600">
                      {other.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{other.duration}</p>
                    {other.price !== null && (
                      <p className="mt-1 text-xs font-bold text-navy-900">
                        {formatINR(other.price)}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
