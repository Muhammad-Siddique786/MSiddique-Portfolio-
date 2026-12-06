import { useContext, useEffect, useRef, useState } from "react";

import { ThemeContext } from "../context/ThemeContext";
import mailIcon from "../assets/mail_icon.png";
import mailIconDark from "../assets/mail_icon_dark.png";

// Apni details yahan badlein
const EMAIL = "muhammadsiddique6042@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const GITHUB_URL = "https://github.com/Muhammad-Siddique786";
const LINKEDIN_URL = "https://www.linkedin.com/in/muhammad-siddique-22a60930a/";
const INSTAGRAM_URL = "https://www.instagram.com/muhammadsiddique7416/";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07070d]";

const SOCIALS = [
  {
    name: "GitHub",
    href: GITHUB_URL,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.2 7.68 10.69.56.1.76-.24.76-.54v-1.9c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.78 2.14 2.95 1.52.1-.75.39-1.26.71-1.55-2.49-.28-5.11-1.25-5.11-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.13 5.55.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.77.54a11.26 11.26 0 0 0 7.67-10.69C23.25 5.48 18.27.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: LINKEDIN_URL,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.3ZM5.32 7.4a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.54 20.45h3.57V8.98H3.54v11.47ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: INSTAGRAM_URL,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

/* Halka reveal. Fallback timer ki wajah se content kabhi chhupa nahi rehta
   (phone par observer na chale to bhi 1.5 second baad nazar aa jata hai) */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const fallback = setTimeout(() => setVisible(true), 1500);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(element);

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-300 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Footer() {
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEmailClick = (e) => {
    // Phone par mailto (mail app) chalne dein
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;

    // Desktop par seedha Gmail compose naye tab mein
    e.preventDefault();
    window.open(GMAIL_COMPOSE, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      className={`relative isolate overflow-hidden border-t border-gray-200 bg-[#f6f7fb] text-gray-950 transition-colors duration-500 dark:border-white/[0.06] dark:bg-[#07070d] dark:text-white ${
        dark ? "dark" : ""
      }`}
    >
      {/* Upar patli violet line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-400/50 to-transparent"
      />

      {/* Background glows (blur ke bagair, hilte nahi) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-40 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(2,132,199,0.14),transparent_68%)]"
      />

      {/* Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] dark:opacity-[0.045]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        {/* Main content: phone par sab centre, laptop par left aur right */}
        <div className="grid gap-10 text-center lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:text-left">
          {/* Left */}
          <Reveal className="min-w-0">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold tracking-wide text-violet-700 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500 motion-reduce:animate-none" />
              Available for opportunities
            </div>

            <h2 className="mx-auto max-w-2xl wrap-words font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:mx-0 lg:text-5xl">
              Let&apos;s build something{" "}
              <span className="bg-linear-to-r from-violet-600 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-sky-400">
                great together.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base dark:text-white/60 lg:mx-0">
              I build modern web applications and professional e-commerce experiences using React,
              MERN, Shopify and modern UI technologies.
            </p>

            {/* Email: poori nazar aati hai, zaroorat par neeche wali line mein jati hai */}
            <div className="mt-6 flex justify-center lg:justify-start">
              <a
                href={`mailto:${EMAIL}`}
                onClick={handleEmailClick}
                className={`group inline-flex max-w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-[13px] font-medium text-gray-800 shadow-sm transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/85 dark:hover:border-violet-400/30 dark:hover:bg-white/[0.07] sm:text-sm ${focus}`}
              >
                <img
                  src={dark ? mailIconDark : mailIcon}
                  alt=""
                  className="h-5 w-5 shrink-0"
                />
                <span className="min-w-0 break-all text-left">{EMAIL}</span>
              </a>
            </div>
          </Reveal>

          {/* Right */}
          <Reveal delay={80} className="min-w-0 lg:justify-self-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-white/45">
              Connect with me
            </p>

            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              Muhammad Siddique
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-600 dark:text-white/60 lg:mx-0">
              MERN Stack &amp; Shopify Developer · BS IT Student
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`group flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30 transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/40 active:translate-y-0 ${focus}`}
                >
                  <span className="transition-transform duration-150 group-hover:rotate-6 group-hover:scale-110">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-linear-to-r from-transparent via-gray-200 to-transparent dark:via-white/10 sm:my-10" />

        {/* Bottom */}
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-gray-500 dark:text-white/45">
            © {new Date().getFullYear()} Muhammad Siddique. All rights reserved.
          </p>

          <p className="text-xs text-gray-500 dark:text-white/45">
            Designed &amp; developed with{" "}
            <span className="font-semibold text-violet-600 dark:text-violet-400">React.js</span>
          </p>
        </div>
      </div>

      {/* Scroll To Top: chhupa hone par tab ya tap se nahi mil sakta */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-violet-200 bg-white text-violet-600 shadow-lg shadow-violet-500/10 transition-[opacity,transform,visibility,background-color,color] duration-200 hover:-translate-y-1 hover:bg-violet-600 hover:text-white active:translate-y-0 dark:border-violet-400/20 dark:bg-[#11111a] dark:text-violet-300 dark:hover:bg-violet-500 dark:hover:text-white sm:right-6 ${
          showTop ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
        } ${focus}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12l7-7 7 7M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </footer>
  );
}