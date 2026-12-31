import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  Hotel,
  Mic,
  Presentation,
  Users,
  Utensils,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Corporate Tours & Conference Meetings",
  description:
    "Corporate Tours and Corporate Conference Meetings with all arrangements by MAHIMA HOLIDAYZ (direct supplier, past 17 years): conference hall & AV setup, hotel stays, catering, flights, coaches, team outings, and incentive tours across India and abroad.",
};

const ARRANGEMENTS = [
  {
    icon: Presentation,
    title: "Conference Hall & Venue Setup",
    description:
      "Fully arranged boardrooms, banquet halls, auditoriums, and resort conference venues tailored to your group size and agenda.",
  },
  {
    icon: Mic,
    title: "AV, Stage & Presentation Equipment",
    description:
      "Projectors, LED screens, sound systems, wireless microphones, stage backdrop, lighting, and technical support on-site.",
  },
  {
    icon: Hotel,
    title: "Executive & Group Accommodation",
    description:
      "Comfortable hotel and resort room blocks arranged near your venue with smooth group check-in and check-out.",
  },
  {
    icon: Utensils,
    title: "Catering, Breaks & Gala Dinners",
    description:
      "Breakfast, working lunches, tea/coffee & snack breaks, vegetarian/non-vegetarian menus, and themed gala dinner setups.",
  },
  {
    icon: Bus,
    title: "Flights, AC Coaches & Transfers",
    description:
      "Group flight ticket bookings, airport/station pickups, luxury AC tourist coaches, and punctual local transfers.",
  },
  {
    icon: Users,
    title: "Team Building & Outings",
    description:
      "Energising corporate retreats, team-building activities, curated sightseeing, and incentive tours for employees and dealers.",
  },
  {
    icon: Building2,
    title: "Dedicated Event & Tour Coordinator",
    description:
      "On-ground hospitality desk and experienced coordination from planning to safe return — backed by 17+ years of service.",
  },
  {
    icon: Compass,
    title: "Domestic & International Venues",
    description:
      "Host your corporate tour or conference in Goa, Kerala, Munnar, Mysore, Delhi, Kashmir, Dubai, Malaysia, Singapore, or Europe.",
  },
];

const CORPORATE_HIGHLIGHTS = [
  {
    src: "/images/tours/tea-estate-group-celebration.jpeg",
    title: "Large Group Outings & Retreats",
    desc: "Memorable hill-station escapes coordinated end to end",
  },
  {
    src: "/images/tours/tourist-coach-night-departure.jpeg",
    title: "Dedicated Coach & Fleet Travel",
    desc: "Safe, punctual AC tourist coach departures across South India",
  },
  {
    src: "/images/tours/tour-group-hotel-stop.jpeg",
    title: "Hotel & Dining Coordination",
    desc: "Smooth accommodation and group meal stops throughout the trip",
  },
  {
    src: "/images/tours/founder-family-hotel-welcome.jpeg",
    title: "Personalised Guest Hospitality",
    desc: "Hands-on care from our Founder and experienced tour team",
  },
];

export default function CorporateToursPage() {
  const waUrl = buildWhatsAppUrl("Corporate Tours & Conference Meetings");

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/gallery/luxury-hotel.jpg"
          alt="Luxury resort venue for corporate tours and conference meetings"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            17+ Years • Direct Supplier • Best Price &amp; Best Service
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Corporate Tours &amp; Conference Meetings
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Complete corporate tours and corporate conference meetings with all
            arrangements — venue &amp; conference hall, AV setup, hotel stays, catering,
            flights, AC coaches, and curated sightseeing across India and abroad.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Request Corporate Quote</span>
            </a>
            <Link
              href="/contact?package=Corporate%20Tours%20%26%20Conference%20Meetings"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy-900"
            >
              <span>Send Enquiry Form</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Complete Arrangements Grid */}
      <section className="bg-ice-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
              End-to-End Execution
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Conference Meetings With All Arrangements
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you are planning an annual dealer meet, executive board meeting,
              doctors conference, or company team outing, MAHIMA HOLIDAYZ handles every
              detail under one roof.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ARRANGEMENTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sapphire-500/30 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-sm">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal For & Why Choose Us */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sapphire-600">
                Built For Organisations
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900">
                Ideal For Every Business Event
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                As a direct supplier with 17+ years of experience, we provide transparent
                pricing, reliable logistics, and smooth coordination for groups of any
                size.
              </p>
              <ul className="mt-6 space-y-3 text-sm font-medium text-slate-800">
                {[
                  "Corporate Conference Meetings & Seminars",
                  "Annual General Meetings & Dealer Meets",
                  "Employee Team Outings & Offsites",
                  "Incentive Tours & Leadership Retreats",
                  "Doctors Association Conferences & Tours",
                  "Product Launches & Executive Hospitality",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sapphire-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {CORPORATE_HIGHLIGHTS.map((item) => (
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
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 p-8 text-white shadow-2xl md:flex-row md:items-center sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                Custom Pricing On Enquiry
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                Planning a Corporate Tour or Conference Meeting?
              </h2>
              <p className="mt-2 text-sm text-slate-200 sm:text-base">
                Share your headcount, destination, and dates — our team led by{" "}
                <strong className="font-black uppercase tracking-wide text-white">
                  FOUNDER
                </strong>{" "}
                V. Balaji Venkatraman will craft a complete proposal with the best price
                and best service.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Now</span>
              </a>
              <Link
                href="/contact?package=Corporate%20Tours%20%26%20Conference%20Meetings"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-navy-900 transition-colors hover:bg-ice-100"
              >
                <span>Get Proposal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
