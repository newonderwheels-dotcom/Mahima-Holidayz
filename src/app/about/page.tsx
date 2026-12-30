import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MAHIMA HOLIDAYZ in Tirunelveli, Tamil Nadu, founded by V. Balaji Venkatraman. Domestic and international tour packages, flights, honeymoon trips, group tours & visa assistance.",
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
              MAHIMA HOLIDAYZ is dedicated to making every journey memorable. We provide
              domestic and international holiday packages, flight bookings, honeymoon
              trips, group tours, corporate travel and visa assistance. Our goal is to
              provide comfortable travel experiences, personalised services and
              unforgettable holiday memories.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Personalised domestic & international planning",
                "Specialised honeymoon & family itineraries",
                "School, college & corporate group coordination",
                "Doctors special tour packages",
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
            <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/gallery/group-tour.jpg"
                alt="Group holiday viewpoint with MAHIMA HOLIDAYZ"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {/* Founder Highlight Card */}
            <div className="rounded-3xl border border-ice-200 bg-gradient-to-br from-navy-900 to-navy-800 p-7 text-white shadow-xl">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl ring-2 ring-gold-400/70 shadow-lg">
                  <Image
                    src={BUSINESS_INFO.founderImage}
                    alt={`${BUSINESS_INFO.founder}, ${BUSINESS_INFO.founderTitle} of ${BUSINESS_INFO.name}`}
                    width={112}
                    height={112}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gold-400">
                    <UserCheck className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em]">
                      {BUSINESS_INFO.founderTitle}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight">
                    {BUSINESS_INFO.founder}
                  </h2>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-300">
                    {BUSINESS_INFO.name} • Tirunelveli
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-200">
                Under the dedicated leadership of Founder {BUSINESS_INFO.founder}, MAHIMA
                HOLIDAYZ serves families, honeymooners, students, doctors, and corporate
                groups from Palayamkottai, Tirunelveli and across Tamil Nadu with personal
                care and transparent guidance.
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

      {/* Full services quick list */}
      <section className="bg-ice-50 py-16">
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
