import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Calendar, Compass, Film, Globe, MapPin, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import {
  BUSINESS_INFO,
  POPULAR_DESTINATIONS,
  REAL_TOUR_VIDEO,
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
              desc: "Tour packages across India, Asia, Middle East & Europe",
            },
            {
              icon: Sparkles,
              title: "Honeymoon & Family Tours",
              desc: "Honeymoon Trips, Family Tour Packages, School, College & Corporate Tours",
            },
            {
              icon: ShieldCheck,
              title: "17+ Years • Direct Supplier",
              desc: "Best price and best service for the past 17 years",
            },
            {
              icon: Compass,
              title: "Direct WhatsApp Desk",
              desc: "Fast, friendly enquiries with FOUNDER V. Balaji Venkatraman's team",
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

            {/* Dedicated 6th Card: Corporate Tours & Conference Meetings */}
            <article className="reveal-on-scroll group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sapphire-500/30 hover:shadow-xl hover:shadow-navy-900/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/gallery/luxury-hotel.jpg"
                  alt="Corporate Tours and Conference Meetings with all arrangements"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent"
                />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950 shadow-sm">
                    Corporate
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900 shadow-sm">
                    <Calendar className="h-3.5 w-3.5 text-sapphire-600" />
                    Customised
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs font-medium text-white/95">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                  <span className="truncate">India &amp; International Venues</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold leading-snug text-navy-900 transition-colors group-hover:text-sapphire-600">
                  <Link
                    href="/corporate-tours"
                    className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600"
                  >
                    Corporate Tours &amp; Conference Meetings
                  </Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  Complete corporate tours and corporate conference meetings with all
                  arrangements — conference hall, AV setup, hotel stays, catering,
                  flights, AC coaches, and team outings.
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    "Conference Hall & AV",
                    "Hotel & Catering",
                    "Flights & Coaches",
                  ].map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-ice-50 px-2.5 py-1 text-xs font-medium text-navy-800 ring-1 ring-ice-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <div className="border-t border-slate-100 pt-4">
                    <div className="mb-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Package Pricing
                      </span>
                      <span className="font-display text-lg font-bold text-sapphire-600">
                        Custom Quote on Enquiry
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <Link
                        href="/corporate-tours"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl("Corporate Tours & Conference Meetings")}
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
                From Honeymoon Trips and Family Tour Packages to School and College Tour
                Packages, Corporate Tours, doctors special departures, flights, and visa
                assistance — direct supplier with the best price and best service for the
                past 17 years.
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
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-navy-900 to-navy-950 p-3 shadow-2xl shadow-navy-900/20">
              <div className="relative aspect-[1024/938] w-full overflow-hidden rounded-2xl bg-navy-800">
                <Image
                  src={BUSINESS_INFO.founderImage}
                  alt={`${BUSINESS_INFO.founder}, ${BUSINESS_INFO.founderTitle} of ${BUSINESS_INFO.name}`}
                  width={1024}
                  height={938}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-3 pb-2 pt-4 text-center text-white">
                <p className="font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                  {BUSINESS_INFO.founder}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-4 py-1.5 font-display text-sm font-black uppercase tracking-[0.22em] text-gold-400 ring-1 ring-gold-400/50">
                  <UserCheck className="h-4 w-4 stroke-[2.5]" />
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
              MAHIMA HOLIDAYZ is dedicated to making every journey memorable. Operating as
              a <strong className="font-bold text-navy-900">direct supplier</strong> for
              the <strong className="font-bold text-navy-900">past 17 years</strong>, we
              provide domestic and international tour packages, Honeymoon Trips, Family
              Tour Packages, School and College Tour Packages, Corporate Tours, flight
              bookings, and visa assistance — delivering the{" "}
              <strong className="font-bold text-navy-900">
                best price and best service
              </strong>
              .
            </p>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-ice-200 bg-ice-50 p-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-navy-900/10 shadow-sm">
                <Image
                  src={BUSINESS_INFO.logoPath}
                  alt="MAHIMA HOLIDAYZ Logo"
                  width={56}
                  height={56}
                  className="h-full w-full scale-[1.08] object-cover"
                />
              </span>
              <div>
                <p className="font-display text-sm font-black uppercase tracking-[0.14em] text-sapphire-600">
                  {BUSINESS_INFO.founderTitle} &amp; Head Office
                </p>
                <p className="mt-0.5 font-display text-lg font-extrabold text-navy-900">
                  {BUSINESS_INFO.founder}
                </p>
                <p className="mt-0.5 text-sm text-slate-600">{BUSINESS_INFO.fullAddress}</p>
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

      {/* 7. REAL JOURNEYS & AWARD RECOGNITION */}
      <section className="border-t border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
                Authentic Travel Moments
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Real Journeys &amp; Happy Travellers
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                Real photographs from MAHIMA HOLIDAYZ Family Tour Packages, School and
                College Tour Packages, Corporate Tours, hill station escapes, coach
                departures, jeep safaris, and Shirdi pilgrimage journeys over the past 17
                years.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sapphire-600"
            >
              <span>See All Photos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Real tour highlights bento grid */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/images/tours/family-nature-group-tour.jpeg",
                title: "Family Tour Packages",
                subtitle: "Multi-generational holidays filled with joy",
                aspect: "aspect-square",
              },
              {
                src: "/images/tours/mysore-palace-school-tour.jpeg",
                title: "School & College Tour Packages",
                subtitle: "Educational visits to iconic Mysore Palace",
                aspect: "aspect-square",
              },
              {
                src: "/images/tours/wild-window-homestay-family.jpeg",
                title: "Handpicked Family Stays",
                subtitle: "Wild Window Forest View Home Stay",
                aspect: "aspect-[4/3]",
              },
              {
                src: "/images/tours/western-ghats-viewpoint-team.jpeg",
                title: "Hill Station Viewpoints",
                subtitle: "Western Ghats escapes with our Founder",
                aspect: "aspect-[4/3]",
              },
              {
                src: "/images/tours/tourist-coach-night-departure.jpeg",
                title: "Corporate Tours & Group Coach Trips",
                subtitle: "Coordinated corporate outings & group departures across South India",
                aspect: "aspect-[4/3]",
              },
              {
                src: "/images/tours/shirdi-sansthan-entrance.jpeg",
                title: "Shirdi Pilgrimage Tours",
                subtitle: "Guided Shree Saibaba Sansthan darshan",
                aspect: "aspect-[4/3]",
              },
            ].map((item) => (
              <Link
                key={item.src}
                href="/gallery"
                className="reveal-on-scroll group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`overflow-hidden bg-navy-900 ${item.aspect}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Video + Jeep Safari + Award Recognition Trio */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Real Tour Video */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-navy-950 text-white shadow-xl lg:col-span-6">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <Film className="h-4 w-4 text-gold-400" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  Real Tour Video Highlight
                </span>
              </div>
              <video
                src={REAL_TOUR_VIDEO.src}
                poster={REAL_TOUR_VIDEO.poster}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full flex-1 bg-black object-contain"
              >
                Your browser does not support embedded video playback.
              </video>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold">
                  {REAL_TOUR_VIDEO.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{REAL_TOUR_VIDEO.caption}</p>
              </div>
            </div>

            {/* Portrait Jeep Safari Card */}
            <Link
              href="/gallery"
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl lg:col-span-3"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-navy-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tours/jeep-safari-mountain-adventure.jpeg"
                  alt="4x4 Mountain Jeep Safari Excursion"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-bold text-navy-900">
                  4x4 Jeep Safari Tours
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Scenic off-road hill station adventures
                </p>
              </div>
            </Link>

            {/* Portrait IITA Dubai Award Card */}
            <Link
              href="/about#awards"
              className="group flex flex-col overflow-hidden rounded-3xl border border-gold-400/50 bg-gradient-to-b from-navy-900 to-navy-950 p-4 text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl lg:col-span-3"
            >
              <div className="mb-3 flex items-center gap-2 text-gold-400">
                <Award className="h-4 w-4" />
                <span className="font-display text-xs font-black uppercase tracking-[0.18em]">
                  IITA Award • Dubai
                </span>
              </div>
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white p-1.5 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/tours/iita-dubai-award-certificate.jpeg"
                  alt="IITA Awards Dubai Edition Certificate of Appreciation presented to Mahima Holidayz Tirunelveli"
                  loading="lazy"
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-200">
                Certificate of Appreciation presented to Mahima Holidayz – Tirunelveli
                (12 Aug 2020).
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PHOTO GALLERY PREVIEW (Remaining 8 unique uploaded tour photos) */}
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
                More real moments from our tea estate walks, Mysore heritage visits,
                Shirdi darshan trips, hilltop viewpoints, and group hospitality stops.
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
            {gallery
              .filter((item) =>
                [
                  "real-tea-estate-walk",
                  "real-misty-hill-viewpoint",
                  "real-hilltop-valley-panorama",
                  "real-chamundi-hill-mysore",
                  "real-tour-group-hotel-stop",
                  "real-founder-family-hotel",
                  "real-shirdi-sai-darshan-couple",
                  "real-shirdi-sai-heritage",
                ].includes(item.id)
              )
              .map((item) => (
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
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent"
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
