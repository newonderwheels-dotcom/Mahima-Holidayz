import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/constants";
import { getPackages } from "@/lib/store";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MAHIMA HOLIDAYZ in Palayamkottai, Tirunelveli, Tamil Nadu. FOUNDER: V. Balaji Venkatraman. Domestic & international tour packages, Honeymoon Trips, Family Tour Packages, School and College Tour Packages, Corporate Tours. Phone / WhatsApp: 7010988165. Email: mahimaholidayz@gmail.com.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const [packages, params] = await Promise.all([getPackages(), searchParams]);
  const packageOptions = packages.map((p) => ({ slug: p.slug, title: p.title }));

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/destinations/goa.jpg"
          alt="Goa sunset coastline"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Let&apos;s Plan Your Journey
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Contact MAHIMA HOLIDAYZ
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Reach out for domestic or international tour packages, Honeymoon Trips,
            Family Tour Packages, School and College Tour Packages, Corporate Tours,
            flight tickets, or visa assistance.
          </p>
        </div>
      </section>

      <section className="bg-ice-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                Office &amp; Direct Desk
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold">
                {BUSINESS_INFO.name}
              </h2>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-center gap-3.5">
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl ring-2 ring-gold-400/60 shadow-md">
                    <Image
                      src={BUSINESS_INFO.founderImage}
                      alt={`${BUSINESS_INFO.founder}, ${BUSINESS_INFO.founderTitle}`}
                      width={56}
                      height={56}
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <div>
                    <p className="font-display text-sm font-black uppercase tracking-[0.18em] text-gold-400">
                      {BUSINESS_INFO.founderTitle}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">
                      {BUSINESS_INFO.founder}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp/20 text-whatsapp">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Phone / WhatsApp
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">
                      {BUSINESS_INFO.phone}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-0.5 block text-base font-semibold text-white hover:text-gold-400"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Address
                    </p>
                    <p className="mt-0.5 leading-relaxed text-slate-200">
                      {BUSINESS_INFO.addressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Google Maps */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <span className="font-display text-sm font-bold text-navy-900">
                  Our Location — Palayamkottai, Tirunelveli
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sapphire-600 hover:underline"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title="MAHIMA HOLIDAYZ Location on Google Maps"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sapphire-600">
              Travel Enquiry Form
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Tell Us About Your Dream Trip
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Submit your enquiry below and it will be logged directly with the MAHIMA
              HOLIDAYZ team for a prompt response.
            </p>

            <div className="mt-8">
              <ContactForm
                packageOptions={packageOptions}
                defaultPackage={params.package || ""}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
