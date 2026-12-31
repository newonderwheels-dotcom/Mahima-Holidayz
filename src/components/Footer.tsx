import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      {/* Upper CTA strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Plan Your Next Journey
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to explore your dream destination?
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Message MAHIMA HOLIDAYZ directly on WhatsApp for personalised domestic and
              international holiday itineraries, pricing, and group departures.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-whatsapp/25 transition-all hover:bg-whatsapp-dark hover:shadow-whatsapp/35"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Send Enquiry
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand column */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-white/20">
              <Image
                src={BUSINESS_INFO.logoPath}
                alt="MAHIMA HOLIDAYZ Logo"
                width={56}
                height={56}
                className="h-full w-full scale-[1.08] object-cover"
              />
            </span>
            <div>
              <p className="font-display text-lg font-extrabold tracking-wide text-white">
                MAHIMA HOLIDAYZ
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-400">
                Trusted Travel Partner
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Direct supplier delivering domestic &amp; international tour packages,
            Honeymoon Trips, Family Tour Packages, School &amp; College Tour Packages, and
            Corporate Tours with the best price and best service for the past 17 years.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/10">
            <UserCheck className="h-3.5 w-3.5 text-gold-400" />
            <span>
              <strong className="font-black uppercase tracking-wider text-gold-400">
                {BUSINESS_INFO.founderTitle}:
              </strong>{" "}
              {BUSINESS_INFO.founder}
            </span>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/domestic-tours", label: "Domestic Tours" },
              { href: "/international-tours", label: "International Tours" },
              { href: "/corporate-tours", label: "Corporate Tours" },
              { href: "/services", label: "Our Services" },
              { href: "/gallery", label: "Photo Gallery" },
              { href: "/contact", label: "Contact Us" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Travel Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span className="leading-relaxed text-slate-300">
                {BUSINESS_INFO.addressLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
              <span className="text-slate-200">
                Phone / WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline decoration-whatsapp/60 underline-offset-4 hover:text-gold-400"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-400" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {BUSINESS_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
              Tirunelveli, Tamil Nadu, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
