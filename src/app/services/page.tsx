import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore all 11 travel services from MAHIMA HOLIDAYZ (direct supplier, past 17 years): Domestic & International Tour Packages, Honeymoon Trips, Family Tour Packages, School and College Tour Packages, Doctors Special, Corporate Tours, Flight Ticket Booking, Visa Assistance & Group Tours.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/destinations/singapore.jpg"
          alt="Singapore Marina Bay skyline"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            End-to-End Travel Expertise
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Our Travel Services
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Every journey deserves dedicated planning. Direct supplier with the best price
            and best service for the past 17 years — explore all 11 travel services
            offered by MAHIMA HOLIDAYZ.
          </p>
        </div>
      </section>

      <section className="bg-ice-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-24 flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-sapphire-500/30 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-md">
                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-display text-xs font-bold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-6 font-display text-xl font-bold text-navy-900">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                  <a
                    href={buildWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-whatsapp-dark"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  {service.category === "domestic" && (
                    <Link
                      href="/domestic-tours"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-ice-50"
                    >
                      <span>View Tours</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  {service.category === "international" && (
                    <Link
                      href="/international-tours"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-ice-50"
                    >
                      <span>View Tours</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  {service.id === "corporate-tour-packages" && (
                    <Link
                      href="/corporate-tours"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-ice-50"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Visual Showcase of Real Services in Action */}
          <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="mb-8 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
                  Real Tours in Action
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  See Our Travel Services Live
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sapphire-600 hover:underline"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  src: "/images/tours/family-nature-group-tour.jpeg",
                  label: "Family Tour Packages",
                },
                {
                  src: "/images/tours/mysore-palace-school-tour.jpeg",
                  label: "School & College Tours",
                },
                {
                  src: "/images/tours/tourist-coach-night-departure.jpeg",
                  label: "Corporate Tours & Group Trips",
                },
                {
                  src: "/images/tours/founder-family-hotel-welcome.jpeg",
                  label: "Partner Hotel Stays",
                },
              ].map((photo) => (
                <div
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.label}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <p className="bg-white px-3.5 py-2.5 text-center text-xs font-bold text-navy-900">
                    {photo.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
