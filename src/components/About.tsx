import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useContent } from "../context/LanguageContext";
import { SectionHeading } from "./ui/SectionHeading";

// Kamsale Entertainment brand artwork.
// Save the attached PNG to: public/images/about/kamsale-showcase.png
const SHOWCASE_IMAGE = {
  src: "/images/about/kamsale-showcase.jpeg",
  alt: "Kamsale Entertainment Showcase",
};

export function About() {
  const { content } = useContent();

  return (
    <section id="about" className="py-20 md:py-28 bg-white" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading title={content.about.title} />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <h3
              id="about-heading"
              className="font-display text-3xl md:text-4xl font-semibold text-charcoal leading-snug mb-6"
            >
              {content.about.heading}
            </h3>

            <p className="text-warm-gray text-lg leading-relaxed mb-8">
              {content.about.description}
            </p>

            <ul className="space-y-4 mb-10">
              {content.about.highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center">
                    <Check size={14} className="text-gold-600" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-charcoal/90 leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-8 border-t border-gold-100">
              <p className="font-display text-2xl italic text-gold-600">
                &ldquo;{content.about.quote}&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Single Premium Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[380px] lg:max-w-[440px] self-center"
          >
            {/* Ambient warm glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(198,154,74,0.28), rgba(198,154,74,0.08) 45%, transparent 70%)",
              }}
            />

            {/* Faint decorative frame offset */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-gold-200/60"
            />

            <div className="group relative rounded-[28px] p-[1.5px] bg-gradient-to-br from-gold-300/80 via-gold-100/40 to-gold-400/70 shadow-[0_30px_80px_-30px_rgba(120,85,20,0.45)] transition-all duration-700 hover:shadow-[0_40px_100px_-28px_rgba(120,85,20,0.55)] hover:-translate-y-1">
              <div className="relative overflow-hidden rounded-[27px] ring-1 ring-gold-200/50">
                {/* Square frame matches the artwork's native ratio — no crop, no stretch */}
                <div className="relative aspect-square w-full overflow-hidden rounded-[27px]">
                  <img
                    src={SHOWCASE_IMAGE.src}
                    alt={SHOWCASE_IMAGE.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                    width={1600}
                    height={1600}
                  />

                  {/* Soft warm lighting sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-gold-200/10 to-gold-100/15 opacity-70"
                  />

                  {/* Inner gold rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[27px] shadow-[inset_0_0_40px_rgba(198,154,74,0.22)]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
