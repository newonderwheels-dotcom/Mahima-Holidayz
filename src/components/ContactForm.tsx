"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ContactFormProps {
  packageOptions: { slug: string; title: string }[];
  defaultPackage?: string;
}

export function ContactForm({ packageOptions, defaultPackage = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [packageName, setPackageName] = useState(defaultPackage);
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          packageName,
          travelDate,
          travelers,
          message,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while sending your enquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText = `Hello MAHIMA HOLIDAYZ, my name is ${name}. ${
      packageName ? `I am interested in your ${packageName}. ` : ""
    }${message}`;

    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
          Thank you, {name}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-700">
          Your travel enquiry has been received by MAHIMA HOLIDAYZ. Our team will contact
          you soon with the best itinerary and pricing details.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl(undefined, waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setEmail("");
              setTravelDate("");
              setTravelers("");
              setMessage("");
            }}
            className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-ice-50"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="form-field w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          />
          <p className="field-error mt-1 text-xs text-red-600">
            Please enter your full name.
          </p>
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            minLength={7}
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 7010988165"
            className="form-field w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          />
          <p className="field-error mt-1 text-xs text-red-600">
            Please enter a valid phone or WhatsApp number.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Email Address
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="form-field w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          />
          <p className="field-error mt-1 text-xs text-red-600">
            Please enter a valid email address.
          </p>
        </div>

        <div>
          <label
            htmlFor="enquiry-package"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Interested Package / Service
          </label>
          <select
            id="enquiry-package"
            name="packageName"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          >
            <option value="">Select a package or service</option>
            {packageOptions.map((pkg) => (
              <option key={pkg.slug} value={pkg.title}>
                {pkg.title}
              </option>
            ))}
            <option value="Honeymoon Trips">Honeymoon Trips</option>
            <option value="Family Tour Packages">Family Tour Packages</option>
            <option value="School and College Tour Packages">
              School and College Tour Packages
            </option>
            <option value="Corporate Tours & Conference Meetings">
              Corporate Tours &amp; Conference Meetings
            </option>
            <option value="Doctors Special Tour">Doctors Special Tour</option>
            <option value="Flight Ticket Booking">Flight Ticket Booking</option>
            <option value="Visa Assistance">Visa Assistance</option>
            <option value="Custom Holiday Package">Custom Holiday Package</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-date"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Preferred Travel Month / Date
          </label>
          <input
            id="enquiry-date"
            name="travelDate"
            type="text"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            placeholder="e.g. May 2027"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-travelers"
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Number of Travellers
          </label>
          <input
            id="enquiry-travelers"
            name="travelers"
            type="text"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            placeholder="e.g. 2 Adults, 1 Child"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Your Travel Requirements <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          minLength={5}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your preferred destinations, duration, departure city, or any special requests..."
          className="form-field w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sapphire-600 focus:ring-2 focus:ring-sapphire-600/20"
        />
        <p className="field-error mt-1 text-xs text-red-600">
          Please share a short message about your trip.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-navy-900/20 transition-all hover:bg-sapphire-600 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(packageName || undefined)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp Instead</span>
        </a>
      </div>
    </form>
  );
}
