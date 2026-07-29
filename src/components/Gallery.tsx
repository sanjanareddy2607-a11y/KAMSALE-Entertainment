import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { useContent } from "../context/LanguageContext";
import { SectionHeading } from "./ui/SectionHeading";

const SLIDE_INTERVAL = 4500;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 1.05,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    scale: 0.97,
  }),
};

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Gallery() {
  const { content } = useContent();
  const gallery = content.gallery;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  );
  const total = gallery.images.length;
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const filmstripRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number, dir: number = 1) => {
      setDirection(dir);
      setCurrent(((index % total) + total) % total);
    },
    [total]
  );

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  useEffect(() => {
    if (isPaused || lightboxOpen || prefersReducedMotion) return;
    const timer = setInterval(next, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, lightboxOpen, prefersReducedMotion, next]);

  // Keep the active thumbnail centered INSIDE the filmstrip only.
  // NOTE: never use scrollIntoView() here - it scrolls every scrollable
  // ancestor (including the document), which drags the whole page down to
  // the gallery on mount and on every autoplay tick.
  useEffect(() => {
    const strip = filmstripRef.current;
    const thumb = thumbRefs.current[current];
    if (!strip || !thumb) return;

    const target =
      thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    const maxScroll = strip.scrollWidth - strip.clientWidth;
    const left = Math.max(0, Math.min(target, maxScroll));

    if (Math.abs(strip.scrollLeft - left) < 1) return;

    strip.scrollTo({
      left,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [current, prefersReducedMotion]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, next, prev]);

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading title={gallery.title} subtitle={gallery.description} headingId="gallery-heading" />

        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="relative rounded-3xl overflow-hidden glow-gold card-border bg-charcoal/5">
            <div className="absolute inset-0 rounded-3xl ring-1 ring-gold-300/30 pointer-events-none z-10" />

            <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 overflow-hidden cursor-zoom-in"
                  onClick={() => setLightboxOpen(true)}
                >
                  <motion.img
                    src={gallery.images[current]}
                    alt={`Kamsale performance showcase ${current + 1} of ${total}`}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: prefersReducedMotion ? 1.08 : 1 }}
                    transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
                    className="w-full h-full object-cover"
                    loading={current < 2 ? "eager" : "lazy"}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-charcoal/10 z-10">
                {!isPaused && !lightboxOpen && !prefersReducedMotion && (
                  <motion.div
                    key={`progress-${current}`}
                    className="h-full bg-gradient-to-r from-gold-400 to-gold-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-charcoal hover:bg-white premium-shadow transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              aria-label="Open fullscreen gallery"
            >
              <Maximize2 size={18} />
            </button>

            <button
              type="button"
              onClick={prev}
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/90 text-charcoal hover:bg-white premium-shadow transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={next}
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/90 text-charcoal hover:bg-white premium-shadow transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div
            className="flex items-center justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Gallery navigation"
          >
            {gallery.images.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === current}
                aria-label={`Go to image ${index + 1}`}
                onClick={() => goTo(index, index > current ? 1 : -1)}
                className={`relative transition-all duration-300 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                  index === current
                    ? "w-8 h-2.5 bg-gold-500 glow-gold"
                    : "w-2.5 h-2.5 bg-gold-200 hover:bg-gold-300 hover:scale-125"
                }`}
              >
                {index === current && (
                  <motion.span
                    layoutId="gallery-dot-ring"
                    className="absolute -inset-1 rounded-full ring-1 ring-gold-400/50"
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                )}
              </button>
            ))}
          </div>

          <p className="text-center mt-3 text-sm text-warm-gray" aria-live="polite">
            {current + 1} / {total}
          </p>

          <style>{`.gallery-filmstrip::-webkit-scrollbar { display: none; }`}</style>
          <div
            ref={filmstripRef}
            className="gallery-filmstrip mt-6 -mx-1 flex gap-3 overflow-x-auto px-1 pb-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {gallery.images.map((src, index) => (
              <button
                key={index}
                type="button"
                ref={(el) => {
                  thumbRefs.current[index] = el;
                }}
                onClick={() => goTo(index, index > current ? 1 : -1)}
                aria-label={`View image ${index + 1}`}
                aria-current={index === current}
                className={`relative flex-shrink-0 snap-start w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden card-border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                  index === current
                    ? "ring-2 ring-gold-500 glow-gold scale-105 opacity-100"
                    : "opacity-60 hover:opacity-100 hover:scale-105"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {index === current && (
                  <span className="absolute inset-0 bg-gold-500/10" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 backdrop-blur-sm p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen gallery view"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Close fullscreen view"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <motion.img
              key={`lightbox-${current}`}
              src={gallery.images[current]}
              alt={`Kamsale performance ${current + 1}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg glow-gold"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
