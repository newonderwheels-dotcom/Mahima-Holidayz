import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Mail, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MAHIMA HOLIDAYZ in Tirunelveli, Tamil Nadu, led by FOUNDER V. Balaji Venkatraman. Past 17 years as a direct supplier offering domestic and international tour packages, Honeymoon Trips, Family Tour Packages, School and College Tour Packages, and Corporate Tours with best price and best service.",
};

export default function AboutPage() {
  return (
    <>
      {/* Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/destinations/switzerland.jpg"
          alt="Swiss Alps landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Tirunelveli • Tamil Nadu • India
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            About MAHIMA HOLIDAYZ
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Making every domestic and international journey comfortable, personalised,
            and truly unforgettable.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-navy-900/10 shadow-md">
                <Image
                  src={BUSINESS_INFO.logoPath}
                  alt="MAHIMA HOLIDAYZ Logo"
                  width={64}
                  height={64}
                  className="h-full w-full scale-[1.08] object-cover"
                />
              </span>
              <div>
                <p className="font-display text-xl font-extrabold text-navy-900">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sapphire-600">
                  Domestic &amp; International Travel Agency
                </p>
              </div>
            </div>

            <p className="text-lg leading-relaxed text-slate-700">
              MAHIMA HOLIDAYZ is dedicated to making every journey memorable. For the{" "}
              <strong className="font-bold text-navy-900">past 17 years</strong>, we have
              been operating as a{" "}
              <strong className="font-bold text-navy-900">direct supplier</strong> offering
              domestic and international tour packages,{" "}
              <strong className="font-semibold text-navy-900">Honeymoon Trips</strong>,{" "}
              <strong className="font-semibold text-navy-900">Family Tour Packages</strong>,{" "}
              <strong className="font-semibold text-navy-900">
                School and College Tour Packages
              </strong>
              ,{" "}
              <strong className="font-semibold text-navy-900">
                Corporate Tours &amp; Conference Meetings (with all arrangements)
              </strong>
              , doctors special tours, flight bookings, and visa assistance — delivering
              the{" "}
              <strong className="font-bold text-navy-900">
                best price and best service
              </strong>
              .
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Domestic & international tour packages",
                "Honeymoon Trips & Family Tour Packages",
                "School and College Tour Packages",
                "Corporate Tours & Conference Meetings (all arrangements)",
                "Direct supplier — best price & best service",
                "Past 17 years of trusted travel experience",
                "Flight ticket booking support",
                "Guided visa documentation assistance",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sapphire-600" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Founder Highlight Card */}
            <div className="overflow-hidden rounded-3xl border border-ice-200 bg-gradient-to-br from-navy-900 to-navy-950 p-5 text-white shadow-2xl sm:p-7">
              <div className="overflow-hidden rounded-2xl ring-2 ring-gold-400/50 shadow-lg">
                <Image
                  src={BUSINESS_INFO.founderImage}
                  alt={`${BUSINESS_INFO.founder}, ${BUSINESS_INFO.founderTitle} of ${BUSINESS_INFO.name}`}
                  width={1024}
                  height={938}
                  priority
                  className="aspect-[1024/938] w-full object-cover object-top"
                />
              </div>
              <div className="mt-5 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-4 py-1.5 text-gold-400 ring-1 ring-gold-400/50">
                  <UserCheck className="h-4 w-4 stroke-[2.5]" />
                  <span className="font-display text-sm font-black uppercase tracking-[0.22em]">
                    {BUSINESS_INFO.founderTitle}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-wide leading-tight sm:text-3xl">
                  {BUSINESS_INFO.founder}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                  {BUSINESS_INFO.name} • Tirunelveli
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                Under the dedicated leadership of{" "}
                <strong className="font-black uppercase tracking-wide text-white">
                  {BUSINESS_INFO.founderTitle}
                </strong>{" "}
                <strong className="font-bold text-white">{BUSINESS_INFO.founder}</strong>,
                MAHIMA HOLIDAYZ offers domestic and international tour packages, Honeymoon
                Trips, Family Tour Packages, School and College Tour Packages, doctors
                special tours, and Corporate Tours — operating as a direct supplier with the
                best price and best service for the past 17 years from Palayamkottai,
                Tirunelveli and across Tamil Nadu.
              </p>
              <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm text-slate-200">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                  <span>{BUSINESS_INFO.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold-400" />
                  <span>WhatsApp / Phone: {BUSINESS_INFO.phone}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award & Recognition Section */}
      <section id="awards" className="scroll-mt-20 border-t border-slate-100 bg-ice-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="mx-auto w-full max-w-sm lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-gold-400/50 bg-white p-3 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tours/iita-dubai-award-certificate.jpeg"
                alt="IITA Awards Dubai Edition Certificate of Appreciation presented to Mahima Holidayz Tirunelveli"
                loading="lazy"
                className="aspect-[3/4] w-full rounded-2xl object-contain"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/20 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-navy-900 ring-1 ring-gold-500/40">
              <Award className="h-4 w-4 text-gold-500" />
              Recognised Excellence
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              IITA Awards — Dubai Edition Certificate of Appreciation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Presented to <strong className="font-bold text-navy-900">Mahima Holidayz – Tirunelveli</strong> on{" "}
              <strong className="font-semibold text-navy-900">12th August 2020</strong> by
              IITA Awards (Dubai Edition) in recognition of extraordinary service and
              dedication to the travel profession.
            </p>

            {/* Founder & Traveller moments */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  src: "/images/tours/misty-hill-viewpoint-group.jpeg",
                  caption: "Misty Hill Viewpoint Tour",
                },
                {
                  src: "/images/tours/founder-family-hotel-welcome.jpeg",
                  caption: "Personal Guest Hospitality",
                },
                {
                  src: "/images/tours/shirdi-sai-darshan-couple.jpeg",
                  caption: "Shirdi Pilgrimage Tours",
                },
                {
                  src: "/images/tours/tourist-coach-night-departure.jpeg",
                  caption: "Group Coach Coordination",
                },
              ].map((m) => (
                <div
                  key={m.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.src}
                    alt={m.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <p className="px-3 py-2 text-xs font-semibold text-navy-900">
                    {m.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full services quick list */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            11 Travel Services Under One Roof
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {SERVICES.map((s) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-900 shadow-sm transition-colors hover:border-sapphire-600 hover:text-sapphire-600"
              >
                {s.title}
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-bold text-white hover:bg-sapphire-600"
            >
              <span>Contact Our Office</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
