import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  type LucideIcon,
} from "lucide-react";
import { useContent } from "../context/LanguageContext";

type ContactMethod = {
  icon: LucideIcon;
  label: string;
  value: string;
  note?: string;
  href: string | null;
  accent?: "gold" | "green";
};

type SocialLink = {
  label: string;
  href: string;
  path: string;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/kamsale.entertainment?igsh=cnJ4NzljeGpqMHZq",
    path: "M12 2.2c3.2 0 3.584.012 4.85.07 1.17.053 1.805.249 2.227.415.56.217.96.477 1.38.896.42.42.68.82.896 1.38.166.422.362 1.057.415 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.053 1.17-.249 1.805-.415 2.227a3.72 3.72 0 0 1-.896 1.38 3.72 3.72 0 0 1-1.38.896c-.422.166-1.057.362-2.227.415-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.053-1.805-.249-2.227-.415a3.72 3.72 0 0 1-1.38-.896 3.72 3.72 0 0 1-.896-1.38c-.166-.422-.362-1.057-.415-2.227C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.053-1.17.249-1.805.415-2.227.217-.56.477-.96.896-1.38.42-.42.82-.68 1.38-.896.422-.166 1.057-.362 2.227-.415C8.416 2.212 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.012-4.74.07-1.07.05-1.65.227-2.04.377-.51.2-.88.44-1.27.83-.39.39-.63.76-.83 1.27-.15.39-.327.97-.377 2.04C4.012 8.5 4 8.85 4 12s.012 3.5.07 4.74c.05 1.07.227 1.65.377 2.04.2.51.44.88.83 1.27.39.39.76.63 1.27.83.39.15.97.327 2.04.377 1.24.058 1.59.07 4.74.07s3.5-.012 4.74-.07c1.07-.05 1.65-.227 2.04-.377.51-.2.88-.44 1.27-.83.39-.39.63-.76.83-1.27.15-.39.327-.97.377-2.04.058-1.24.07-1.59.07-4.74s-.012-3.5-.07-4.74c-.05-1.07-.227-1.65-.377-2.04a3.42 3.42 0 0 0-.83-1.27 3.42 3.42 0 0 0-1.27-.83c-.39-.15-.97-.327-2.04-.377C15.5 4.012 15.15 4 12 4Zm0 3.03A4.97 4.97 0 1 1 12 17a4.97 4.97 0 0 1 0-9.94Zm0 1.8a3.17 3.17 0 1 0 0 6.34 3.17 3.17 0 0 0 0-6.34Zm5.17-2.9a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32Z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1EViYuxcew/",
    path: "M13.5 22v-8h2.7l.4-3.13H13.5V8.87c0-.9.25-1.52 1.55-1.52h1.66V4.55c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.04 1.46-4.04 4.15v2.3H7.55V14h2.7v8h3.25Z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@kamsaleentertainment.official?si=R5gS1ekmiw3uQ-RG",
    path: "M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.2C2 8.76 2 12 2 12s0 3.24.42 4.8a2.51 2.51 0 0 0 1.77 1.79C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3-5.2 3Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kamsale-entertainment-509631423/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BJIHxM%2BwQRQu%2FiCXiZI1XzA%3D%3D",
    path: "M4.98 3.5A2.5 2.5 0 1 1 4.97 8.5a2.5 2.5 0 0 1 .01-5ZM3 9.5h4V21H3V9.5Zm7 0h3.83v1.57h.05a4.2 4.2 0 0 1 3.78-2.07c4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21H10V9.5Z",
  },
];

const VENUE_OPTIONS = [
  "Bangalore",
  "Mysuru",
  "Mangaluru",
  "Hubballi",
  "Belagavi",
  "Other city",
];

const WHATSAPP_NUMBER = "919876543210";

function SocialIcon({ path, label }: { path: string; label: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="currentColor"
      aria-label={label}
      role="img"
    >
      <path d={path} />
    </svg>
  );
}

export function Contact() {
  const { content } = useContent();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");
  const [notes, setNotes] = useState("");

  const contactMethods: ContactMethod[] = [
    {
      icon: MapPin,
      label: "Location",
      value: "Bangalore, Karnataka",
      note: "Available across India",
      href: null,
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@kamsaleentertainment.com",
      href: "mailto:info@kamsaleentertainment.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat Now",
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      accent: "green",
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      "Booking request",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Event date: ${eventDate}`,
      `Venue / City: ${venue}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-gold-300/40 bg-white px-4 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-colors duration-300 focus:border-gold-300";

  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold-300/60" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-300">
              Kamsale Entertainment
            </span>
            <span className="h-px w-10 bg-gold-300/60" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-charcoal md:text-4xl">
            {content.contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/60">
            Reserve your date now and connect directly on WhatsApp for fast
            booking and planning support.
          </p>
        </motion.div>

        {/* Two columns */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 md:mt-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14">
          {/* LEFT — Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-semibold text-charcoal">
              Contact Details
            </h3>

            <div className="mt-8 space-y-6">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                const isGreen = method.accent === "green";
                return (
                  <div key={method.label} className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border ${
                        isGreen
                          ? "border-emerald-500/30 bg-emerald-50 text-emerald-600"
                          : "border-gold-300/40 bg-gold-100/30 text-gold-300"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-charcoal">
                        {method.label}
                      </p>
                      {method.href ? (
                        <a
                          href={method.href}
                          target={
                            method.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            method.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className={`text-sm transition-colors duration-300 ${
                            isGreen
                              ? "text-emerald-600 hover:text-emerald-700"
                              : "text-charcoal/70 hover:text-gold-300"
                          }`}
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-sm text-charcoal/70">{method.value}</p>
                      )}
                      {method.note ? (
                        <p className="mt-0.5 text-xs text-gold-300">
                          {method.note}
                        </p>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Follow Us — small circular icons, right below WhatsApp */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-charcoal">Follow Us</p>
              <div className="mt-3 flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-white text-charcoal/70 transition-colors duration-300 hover:border-gold-300 hover:text-gold-300"
                  >
                    <SocialIcon path={social.path} label={social.label} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Booking form card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-gold-300/35 bg-white p-6 shadow-[0_18px_45px_-25px_rgba(0,0,0,0.28)] md:p-8"
          >
            <p className="text-sm leading-relaxed text-charcoal/60">
              Tell us your event date, venue and audience size so we can plan the
              perfect performance.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Name"
                  className={inputClass}
                />
                <input
                  type="tel"
                  required
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className={inputClass}
                />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="relative">
                  <label
                    htmlFor="event-date"
                    className="absolute -top-2 left-3 bg-white px-1 text-[11px] text-charcoal/50"
                  >
                    Event Date
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <select
                  required
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  aria-label="Venue / City"
                  className={`${inputClass} appearance-none pr-10 ${
                    venue ? "text-charcoal" : "text-charcoal/40"
                  }`}
                >
                  <option value="" disabled>
                    Venue / City
                  </option>
                  {VENUE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 3 */}
              <textarea
                rows={5}
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional Notes"
                aria-label="Additional Notes"
                className="w-full resize-none rounded-xl border border-gold-300/40 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-colors duration-300 focus:border-gold-300"
              />

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors duration-300 hover:bg-emerald-600 hover:shadow-lg"
              >
                <Send size={16} />
                Send Booking Request
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
