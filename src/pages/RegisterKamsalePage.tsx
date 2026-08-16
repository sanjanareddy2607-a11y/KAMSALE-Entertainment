import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { RegistrationWizard } from "../registration/RegistrationWizard";

/**
 * General Kamsale Entertainment talent registration.
 * Uses the EXISTING all-in-one registration form (RegistrationWizard) unchanged.
 * This is intentionally separate from the Upcoming Events / Vinothana flow.
 */
export function RegisterKamsalePage() {
  return (
    <>
      <section
        className="relative pt-28 pb-14 md:pt-36 md:pb-20 bg-gradient-to-b from-cream to-white overflow-hidden"
        aria-labelledby="kamsale-register-heading"
      >
        <div
          className="absolute inset-0 opacity-30"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(184,134,46,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(184,134,46,0.06) 0%, transparent 40%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-gold-600 transition-colors mb-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-lg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-gold-50 border border-gold-200/60 text-xs font-medium tracking-wider uppercase text-gold-700">
              General Registration
            </span>
            <h1
              id="kamsale-register-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-charcoal tracking-tight"
            >
              Kamsale Entertainment Talent Registration
            </h1>
            <p className="mt-6 text-warm-gray text-lg leading-relaxed">
              Register once for all cultural and entertainment opportunities —
              dance, art, theatre, acting, camera and cinematography, content
              writing, singing and other creative fields.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        id="general-registration-form"
        className="py-14 md:py-20 bg-white"
        aria-labelledby="kamsale-form-heading"
      >
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <h2 id="kamsale-form-heading" className="sr-only">
            Registration Form
          </h2>
          {/* Existing all-in-one registration form — unchanged */}
          <RegistrationWizard />
        </div>
      </section>
    </>
  );
}
