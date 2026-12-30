import type { Metadata } from "next";
import Link from "next/link";
import { POPULAR_DESTINATIONS, buildWhatsAppUrl } from "@/lib/constants";
import { getPackages } from "@/lib/store";
import { PackageCard } from "@/components/PackageCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Domestic Tour Packages",
  description:
    "Explore domestic tour packages across India including Shimla – Manali Honeymoon, Delhi – Agra – Kashmir Group Tour, Kerala backwaters, and Goa beaches.",
};

export default async function DomesticToursPage() {
  const packages = await getPackages();
  const domesticPackages = packages.filter((p) => p.category === "domestic");
  const domesticDestinations = POPULAR_DESTINATIONS.filter(
    (d) => d.category === "domestic"
  );

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tours/tea-estate-group-walk.jpeg"
          alt="MAHIMA HOLIDAYZ domestic group tour in misty tea plantations"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/75 to-navy-900/50"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Incredible India
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Domestic Tour Packages
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Curated Indian holidays including Honeymoon Trips, Family Tour Packages,
            School and College Tour Packages, and Corporate Tours across Kashmir, Manali,
            Shimla, Delhi &amp; Agra, Kerala backwaters, and Goa beaches.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Available Domestic Packages
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {domesticPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="mt-20">
            <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Popular Indian Destinations
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Looking for a custom Kerala, Goa, Himachal, or Kashmir trip? Send us a
              WhatsApp message for a personalised itinerary.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {domesticDestinations.map((dest) => (
                <div
                  key={dest.name}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-navy-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dest.image}
                      alt={dest.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {dest.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{dest.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {dest.packageSlug && (
                        <Link
                          href={`/packages/${dest.packageSlug}`}
                          className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sapphire-600"
                        >
                          View Package
                        </Link>
                      )}
                      <a
                        href={buildWhatsAppUrl(`${dest.name} Tour Package`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2 text-xs font-semibold text-white hover:bg-whatsapp-dark"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real Domestic Group & Pilgrimage Highlights */}
          <div className="mt-20">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
              Real Domestic Journeys
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              South India, School Tours &amp; Shirdi Pilgrimage
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Authentic moments from our domestic tours across tea estates, Mysore Palace,
              Chamundi Hill, Western Ghats viewpoints, and Shirdi Sai Baba temple visits.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  src: "/images/tours/tea-estate-group-walk.jpeg",
                  title: "Tea Estate Group Tours",
                  desc: "Guided South India hill-station departures",
                },
                {
                  src: "/images/tours/mysore-palace-school-tour.jpeg",
                  title: "Mysore Palace School Tours",
                  desc: "Safe, educational student excursions",
                },
                {
                  src: "/images/tours/chamundi-hill-mysore-statue.jpeg",
                  title: "Chamundi Hill Heritage, Mysore",
                  desc: "Iconic Karnataka sightseeing landmark",
                },
                {
                  src: "/images/tours/shirdi-sansthan-entrance.jpeg",
                  title: "Shree Saibaba Sansthan, Shirdi",
                  desc: "Guided Shirdi pilgrimage darshan packages",
                },
                {
                  src: "/images/tours/hilltop-valley-panorama.jpeg",
                  title: "Western Ghats Valley Tours",
                  desc: "Scenic hilltop viewpoints & nature stays",
                },
                {
                  src: "/images/tours/tour-group-hotel-stop.jpeg",
                  title: "Guided Group Hospitality",
                  desc: "Comfortable hotel & dining stops on tour",
                },
              ].map((item) => (
                <div
                  key={item.src}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
