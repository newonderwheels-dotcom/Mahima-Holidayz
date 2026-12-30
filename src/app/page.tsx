import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Globe, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import {
  BUSINESS_INFO,
  POPULAR_DESTINATIONS,
  SERVICES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import { getBanners, getGallery, getPackages } from "@/lib/store";
import { HeroCarousel } from "@/components/HeroCarousel";
import { PackageCard } from "@/components/PackageCard";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [banners, packages, gallery] = await Promise.all([
    getBanners(true),
    getPackages(),
    getGallery(),
  ]);

  const featuredPackages = packages.filter((p) => p.featured);
  const displayPackages = featuredPackages.length > 0 ? featuredPackages : packages;

  return (
    <>
      {/* 1. HERO CAROUSEL */}
      <HeroCarousel banners={banners} />

      {/* 2. TRUST / BRAND BAR */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Globe,
              title: "Domestic & International",
              desc: "Curated tours across India, Asia, Middle East & Europe",
            },
            {
              icon: Sparkles,
              title: "Personalised Itineraries",
              desc: "Honeymoons, families, students, doctors & corporate groups",
            },
            {
              icon: ShieldCheck,
              title: "Trusted Guidance",
              desc: "Flight bookings, visa assistance & end-to-end trip support",
            },
            {
              icon: Compass,
              title: "Direct WhatsApp Desk",
              desc: "Fast, friendly enquiries with Founder V. Balaji Venkatraman's team",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ice-100 text-navy-900 ring-1 ring-ice-200">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-navy-900">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR DESTINATIONS (All 12 required) */}
      <section
        id="destinations"
        className="bg-ice-50 py-20 bg-subtle-grid"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
                Handpicked Horizons
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Popular Destinations
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                From glittering international capitals to serene Indian valleys and
                backwaters, explore our most requested travel destinations.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/international-tours"
                className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600"
              >
                International Tours
              </Link>
              <Link
                href="/domestic-tours"
                className="rounded-full border border-navy-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-ice-100"
              >
                Domestic Tours
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {POPULAR_DESTINATIONS.map((dest) => {
              const targetHref = dest.packageSlug
                ? `/packages/${dest.packageSlug}`
                : dest.category === "domestic"
                  ? "/domestic-tours"
                  : "/international-tours";
              return (
                <Link
                  key={dest.name}
                  href={targetHref}
                  className="reveal-on-scroll group relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy-900 shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.image}
                    alt={`${dest.name} — ${dest.region}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-900 backdrop-blur-sm">
                    {dest.category === "domestic" ? "India" : "International"}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {dest.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-200">{dest.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED TOUR PACKAGES (Exact supplied packages only) */}
      <section id="featured-packages" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
              Signature Departures
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Featured Tour Packages
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Browse our domestic and international tour packages. Every package includes
              a detailed page and direct WhatsApp enquiry for instant assistance.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICES (All 11 required services) */}
      <section id="services" className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                Complete Travel Solutions
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Our Services
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                From honeymoon trips and family holidays to school tours, doctors special
                departures, flights, and visa assistance — everything handled with care.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy-900"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="reveal-on-scroll group flex flex-col rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:bg-white/[0.09]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sapphire-500 to-navy-700 text-white shadow-md ring-1 ring-white/15 transition-transform group-hover:scale-105">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <a
                  href={buildWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400 transition-colors hover:text-white"
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT PREVIEW */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/15 ring-1 ring-slate-200/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/gallery/group-tour.jpg"
                alt="Happy travellers enjoying a scenic mountain holiday with MAHIMA HOLIDAYZ"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {/* Founder floating badge */}
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-navy-900/15 shadow-sm">
                <Image
                  src={BUSINESS_INFO.founderImage}
                  alt={`${BUSINESS_INFO.founder}, ${BUSINESS_INFO.founderTitle} of ${BUSINESS_INFO.name}`}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight text-navy-900">
                  {BUSINESS_INFO.founder}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-sapphire-600">
                  <UserCheck className="h-3.5 w-3.5" />
                  {BUSINESS_INFO.founderTitle}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
              Your Trusted Travel Partner
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              About MAHIMA HOLIDAYZ
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              MAHIMA HOLIDAYZ is dedicated to making every journey memorable. We provide
              domestic and international holiday packages, flight bookings, honeymoon
              trips, group tours, corporate travel and visa assistance. Our goal is to
              provide comfortable travel experiences, personalised services and
              unforgettable holiday memories.
            </p>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-ice-200 bg-ice-50 p-5 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl ring-2 ring-navy-900/10 shadow-sm">
                <Image
                  src={BUSINESS_INFO.founderImage}
                  alt={`${BUSINESS_INFO.founder} — ${BUSINESS_INFO.founderTitle}`}
                  width={80}
                  height={80}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sapphire-600">
                  {BUSINESS_INFO.founderTitle}
                </p>
                <p className="mt-0.5 font-display text-lg font-extrabold text-navy-900">
                  {BUSINESS_INFO.founder}
                </p>
                <p className="mt-1 text-sm text-slate-600">{BUSINESS_INFO.fullAddress}</p>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PHOTO GALLERY PREVIEW */}
      <section className="bg-ice-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
                Captured Moments
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Photo Gallery
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                Glimpses of international skylines, mountain escapes, serene beaches,
                partner stays, and group holidays.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.slice(0, 8).map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900 shadow-sm ring-1 ring-slate-200/70"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"
                />
                <p className="absolute bottom-3 left-3.5 right-3.5 text-sm font-semibold text-white">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
