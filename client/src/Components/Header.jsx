
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import myImage from "../assets/my.jpeg";
import cvFile from "../assets/CV/Muhammad_Siddique_CV (1).pdf";

// Personal details
const EMAIL = "muhammadsiddique7416@gmail.com";
const GITHUB_URL = "https://github.com/Muhammad-Siddique786";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/muhammad-siddique-22a60930a/";

// PDF file client/public folder mein rakhein
// const CV_URL = "../assets/CV/Muhammad_Siddique_CV (1).pdf";
const CV_URL = cvFile;

const TECH = [
  { name: "Shopify", dot: "bg-emerald-500" },
  { name: "Liquid", dot: "bg-sky-500" },
  { name: "React.js", dot: "bg-cyan-500" },
  { name: "Node.js", dot: "bg-green-500" },
  { name: "MongoDB", dot: "bg-lime-500" },
  { name: "JavaScript", dot: "bg-amber-500" },
];

const STATS = [
  { value: "1.5+", label: "Years" },
  { value: "MERN", label: "Full Stack" },
  { value: "Shopify", label: "E-commerce" },
];

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07070d]";

const lift = "transition-[transform,box-shadow] duration-150";

const delay = (ms) => ({
  animationDelay: `${Math.round(ms * 0.3)}ms`,
});

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const SOCIALS = [
  {
    label: "GitHub",
    href: GITHUB_URL,
    external: true,
    icon: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    external: true,
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    external: false,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
  },
];

const FULL = "MERN Stack & Shopify Developer";
const SPLIT = 13;

function TypingHeading() {
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    setReduce(mediaQuery.matches);

    const handleChange = (event) => {
      setReduce(event.matches);
    };

    mediaQuery.addEventListener?.("change", handleChange);

    return () => {
      mediaQuery.removeEventListener?.("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (reduce) return;

    let timer;

    if (!deleting && count < FULL.length) {
      timer = setTimeout(() => setCount((current) => current + 1), 65);
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), 2200);
    } else if (count > 0) {
      timer = setTimeout(() => setCount((current) => current - 1), 35);
    } else {
      timer = setTimeout(() => setDeleting(false), 500);
    }

    return () => clearTimeout(timer);
  }, [count, deleting, reduce]);

  const n = reduce ? FULL.length : count;

  return (
    <span className="relative block whitespace-nowrap">
      <span className="sr-only">{FULL}</span>

      <span aria-hidden="true" className="invisible block">
        {FULL}
      </span>

      <span aria-hidden="true" className="absolute inset-0 block">
        {FULL.slice(0, Math.min(n, SPLIT))}

        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-sky-400">
          {n > SPLIT ? FULL.slice(SPLIT, n) : ""}
        </span>

        {!reduce && (
          <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full bg-violet-500 motion-reduce:hidden dark:bg-violet-400" />
        )}
      </span>
    </span>
  );
}

export default function Header() {
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  return (
    <section
      id="top"
      className={`relative isolate min-h-[100svh] overflow-hidden bg-[#f6f7fb] text-gray-900 lg:min-h-[100svh] dark:bg-[#07070d] dark:text-white ${
        dark ? "dark" : ""
      }`}
    >
      <style>{`
        @keyframes hdr-up {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: none; }
        }

        @keyframes hdr-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes hdr-spin {
          to { transform: rotate(360deg); }
        }

        .hdr-up {
          animation: hdr-up .3s ease-out both;
        }

        .hdr-float {
          animation: hdr-float 6s ease-in-out infinite;
        }

        .hdr-spin {
          animation: hdr-spin 28s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hdr-up, .hdr-float, .hdr-spin {
            animation: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-70 dark:opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(124,58,237,0.28) 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 25%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 25%, transparent 75%)",
          }}
        />

        <div className="absolute left-[50%] top-[260px] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.30),transparent_65%)]" />

        <div className="absolute bottom-[280px] left-[200px] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(2,132,199,0.20),transparent_65%)]" />

        <div className="absolute right-[260px] top-[28%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.14),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(192,38,211,0.18),transparent_65%)]" />

        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f6f7fb] to-transparent dark:from-[#07070d]" />
      </div>

      {/* MAIN */}
      <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-5 pb-8 pt-20 sm:px-8 lg:h-full lg:min-h-0 lg:px-10 lg:pt-16">
        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10 xl:gap-14">
          {/* RIGHT */}
          <div
            className="hdr-up relative order-first flex flex-col items-center justify-center lg:order-last"
            style={delay(250)}
          >
            <div className="relative my-6 sm:my-9 lg:my-10">
              <div
                aria-hidden="true"
                className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.35),transparent_65%)]"
              />

              <div
                aria-hidden="true"
                className="hdr-spin absolute -inset-5 rounded-full border border-dashed border-violet-400/40 sm:-inset-8 lg:-inset-10"
              />

              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-full border border-gray-300/70 dark:border-white/[0.08] sm:-inset-4 lg:-inset-5"
              />

              <div className="hdr-float relative">
                <div className="relative box-border h-40 w-40 rounded-full border border-white bg-white p-1.5 shadow-xl shadow-violet-400/40 ring-4 ring-violet-500/20 dark:border-white/10 dark:bg-[#15151d] dark:shadow-violet-950/60 dark:ring-violet-400/25 sm:h-56 sm:w-56 sm:p-2 lg:h-[clamp(180px,36vh,320px)] lg:w-[clamp(180px,36vh,320px)]">
                  <img
                    src={myImage}
                    alt="Muhammad Siddique"
                    width="320"
                    height="320"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* STATS */}
            <dl className="relative hidden w-full max-w-xs items-center divide-x divide-gray-200 rounded-2xl border border-gray-200 bg-white px-2 py-3 shadow-sm dark:divide-white/10 dark:border-white/10 dark:bg-[#12121c] dark:shadow-none lg:flex">
              {STATS.map((s) => (
                <div key={s.label} className="flex-1 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-base font-bold text-gray-900 dark:text-white">
                    {s.value}
                  </dd>
                  <p
                    aria-hidden="true"
                    className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-500 dark:text-white/45"
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>

            {/* SOCIALS */}
            <div className="mt-3 flex items-center gap-2.5 lg:mt-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className={`group flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30 ${lift} hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/40 active:translate-y-0 ${focus}`}
                >
                  <Svg className="h-[18px] w-[18px] transition-transform duration-150 group-hover:rotate-6 group-hover:scale-110">
                    {s.icon}
                  </Svg>
                </a>
              ))}
            </div>
          </div>

          {/* LEFT */}
          <div className="min-w-0 text-center lg:text-left">
            <div
              className="hdr-up mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-medium text-gray-700 shadow-sm dark:border-white/10 dark:bg-[#12121c] dark:text-white/75"
              style={delay(0)}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for freelance &amp; full-time work
            </div>

            <p
              className="hdr-up mb-2 text-sm font-medium text-gray-600 dark:text-white/65 sm:text-base"
              style={delay(100)}
            >
              Hi, I&apos;m{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                Muhammad Siddique
              </span>{" "}
              <span aria-hidden="true">👋</span>
            </p>

            {/* HEADING */}
            <h1
              className="hdr-up whitespace-nowrap font-display text-[clamp(1.2rem,5.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.035em] text-gray-950 sm:text-[clamp(1.9rem,4.6vw,2.6rem)] lg:text-[clamp(1.6rem,2.9vw,2.35rem)] dark:text-white"
              style={delay(200)}
            >
              <TypingHeading />
            </h1>

            <div
              className="hdr-up mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-gray-600 dark:text-white/55 lg:justify-start"
              style={delay(300)}
            >
              <span aria-hidden="true">📍</span>
              <span>Faisalabad, Pakistan</span>
              <span
                aria-hidden="true"
                className="text-gray-400 dark:text-white/25"
              >
                •
              </span>
              <span className="text-violet-700 dark:text-violet-300">
                Available worldwide
              </span>
            </div>

            <p
              className="hdr-up mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 dark:text-white/65 lg:mx-0 lg:leading-7"
              style={delay(380)}
            >
              I build fast Shopify stores and modern full-stack web
              applications with clean code, strong performance and seamless
              user experiences.
            </p>

            {/* BUTTONS */}
            <div
              className="hdr-up mt-5 flex flex-row flex-wrap justify-center gap-3 lg:justify-start"
              style={delay(460)}
            >
              <a
                href="#contact"
                className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 ${lift} hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/40 active:translate-y-0 dark:bg-violet-500 sm:px-7 ${focus}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-[250%]"
                />
                <span className="relative">
                  Let&apos;s work together
                </span>
                <Svg className="relative h-4 w-4 transition-transform duration-150 group-hover:translate-x-1">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </Svg>
              </a>

              <a
                href={CV_URL}
                download="Muhammad_Siddique_CV.pdf"
                className={`group inline-flex items-center justify-center gap-2 rounded-full border border-violet-300 bg-violet-50 px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-md shadow-violet-500/10 ${lift} hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20 active:translate-y-0 dark:border-violet-400/40 dark:bg-violet-500/15 dark:text-white sm:px-7 ${focus}`}
              >
                Download CV
                <Svg className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </Svg>
              </a>
            </div>

            {/* TECHNOLOGIES */}
            <div className="hdr-up mt-5" style={delay(540)}>
              <p className="mb-2 hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-white/45 sm:block">
                Technologies I work with
              </p>

              <ul
                className="flex flex-wrap justify-center gap-2 lg:justify-start"
                aria-label="Technologies"
              >
                {TECH.map((t) => (
                  <li
                    key={t.name}
                    className={`group inline-flex cursor-default items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 shadow-md shadow-violet-500/10 ${lift} hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/20 dark:border-violet-400/40 dark:bg-violet-500/15 dark:text-violet-100 dark:shadow-none`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${t.dot} transition-transform duration-150 group-hover:scale-150`}
                    />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
