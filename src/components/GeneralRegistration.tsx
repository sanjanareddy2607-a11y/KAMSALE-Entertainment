import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

const FIELDS = [
  "Dance",
  "Art",
  "Theatre",
  "Acting",
  "Camera / Cinematography",
  "Content Writing",
  "Singing",
  "Other Creative Fields",
];

/**
 * General Kamsale Entertainment registration entry point.
 * Kept OUTSIDE the Upcoming Events section on purpose — Upcoming Events
 * lists individual events/competitions only.
 */
export function GeneralRegistration() {
  return (
    <section
      id="general-registration"
      className="py-20 md:py-28 bg-gradient-to-b from-cream to-white"
      aria-labelledby="general-registration-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          title="Register with Kamsale Entertainment"
          subtitle="Not an event registration — join our general talent database for ongoing cultural and entertainment opportunities."
          headingId="general-registration-heading"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto rounded-3xl bg-white p-8 md:p-12 card-border premium-shadow-lg"
        >
          <p className="text-warm-gray leading-relaxed mb-6">
            Fill in our standard all-in-one registration form once and we will
            contact you when suitable performances, auditions and projects come
            up across Karnataka.
          </p>

          <ul className="flex flex-wrap gap-2 mb-10" aria-label="Talent categories">
            {FIELDS.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold-50/80 border border-gold-200/50 px-3.5 py-1.5 text-sm text-gold-800"
              >
                <Users size={14} className="text-gold-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            to="/register/kamsale-entertainment"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-charcoal px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-gold-600 hover:shadow-lg hover:shadow-gold-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 w-full sm:w-auto"
          >
            Open Registration Form
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
