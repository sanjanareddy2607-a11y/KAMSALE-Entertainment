import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { SITE, NAV_ITEMS } from "../data/content";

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

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const scrollTo = (id: string) => {
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal py-12 text-white/80 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <img
              src="/kamsale_logo_nobg_hd.png"
              alt=""
              className="h-12 w-12 object-contain opacity-90 brightness-0 invert"
              width={48}
              height={48}
            />
            <div>
              <p className="font-display text-xl font-semibold text-white">
                {SITE.name}
              </p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-white/50">
                {SITE.tagline}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="text-sm text-white/60 transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/10" />

        {/* Bottom row: copyright + small Follow Us icons + address */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/40 sm:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.15em] text-white/50">
              Follow Us
            </span>
            {SOCIAL_LINKS.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-300 hover:border-gold-300/60 hover:text-gold-300"
              >
                <SocialIcon path={social.path} label={social.label} />
              </motion.a>
            ))}
          </div>

          <p>
            {SITE.location} · {SITE.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
