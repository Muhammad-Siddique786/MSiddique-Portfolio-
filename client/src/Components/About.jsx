import { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

import vscode from "../assets/vscode.png";
import firebase from "../assets/firebase.png";
import mongodb from "../assets/mongodb.png";
import figma from "../assets/figma.png";
import git from "../assets/git.png";

const TOOLS = [
  { name: "VS Code", icon: vscode },
  { name: "Firebase", icon: firebase },
  { name: "MongoDB", icon: mongodb },
  { name: "Figma", icon: figma },
  { name: "Git", icon: git },
];

const CARDS = [
  {
    title: "Core Skills",
    text: "React.js, JavaScript, Tailwind CSS, Node.js, MongoDB, Shopify and Liquid.",
    icon: (
      <>
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </>
    ),
  },
  {
    title: "Education",
    text: "BS Information Technology at GC University Faisalabad, currently continuing my degree.",
    icon: (
      <>
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
  {
    title: "Projects",
    text: "Parcel Flow Manager, Weather App, Shopify practice stores and Kissan Rent.",
    icon: (
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    ),
  },
  {
    title: "Development Focus",
    text: "MERN web applications and professional Shopify stores with responsive and user-friendly interfaces.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
  },
];

const TECH_STACK = ["React.js", "JavaScript", "Node.js", "MongoDB", "Shopify", "Liquid"];

// Saare rang dark: classes se (Header jaisa)
const MUTED = "text-gray-600 dark:text-white/60";
const CARD = "border-gray-200 bg-white dark:border-white/10 dark:bg-[#12121c]";
const CARD_HOVER =
  "hover:border-violet-300 hover:shadow-violet-500/15 dark:hover:border-violet-400/30 dark:hover:shadow-violet-500/10";

const Svg = ({ children, className = "h-5 w-5" }) => (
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

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function About() {
  // Header wala hi theme: ThemeContext se
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  return (
    <section
      id="about"
      className={`relative isolate min-h-[100svh] scroll-mt-20 overflow-hidden bg-[#f6f7fb] text-gray-950 transition-colors duration-500 lg:h-[100svh] dark:bg-[#07070d] dark:text-white ${
        dark ? "dark" : ""
      }`}
    >
      {/* ================= BACKGROUND ================= */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-60 dark:opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(124,58,237,0.22) 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 65% at 50% 45%, #000 20%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 70% 65% at 50% 45%, #000 20%, transparent 75%)",
          }}
        />

        {/* Purple glow */}
        <div className="about-orb absolute -left-64 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.18),transparent_65%)]" />

        {/* Blue glow */}
        <div className="about-orb-delayed absolute -bottom-72 -right-56 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.10),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(2,132,199,0.14),transparent_65%)]" />
      </div>

      {/* ================= MAIN ================= */}
      <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-5 py-16 sm:px-8 lg:px-10 lg:py-14">
        {/* ================= HEADING ================= */}
        <Reveal className="shrink-0 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-violet-700 shadow-sm dark:border-white/10 dark:bg-[#12121c] dark:text-violet-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
            Get to know me
          </span>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.7rem]">
            About Me
          </h2>

          <p className={`mx-auto mt-2 max-w-2xl text-sm leading-6 ${MUTED}`}>
            A BS IT student focused on modern web development, MERN applications and Shopify
            e-commerce.
          </p>

          <div className="mx-auto mt-3 h-0.5 w-14 overflow-hidden rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500">
            <div className="about-line h-full w-full origin-left animate-[aboutLine_2.5s_ease-in-out_infinite]" />
          </div>
        </Reveal>

        {/* ================= CONTENT ================= */}
        <div className="mt-8 grid items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* ================= LEFT ================= */}
          <Reveal delay={80}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
                Who I am
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
                Web Developer &amp; Shopify Developer
              </h3>

              <p className={`mt-4 text-sm leading-6 ${MUTED}`}>
                I&apos;m Muhammad Siddique, a BS Information Technology student from Faisalabad
                with a strong interest in web development and e-commerce.
              </p>

              <p className={`mt-3 text-sm leading-6 ${MUTED}`}>
                I work with React.js, JavaScript, Node.js, MongoDB, Shopify and Liquid to build
                responsive websites, full-stack applications and customized online stores.
              </p>

              {/* TECHNOLOGIES */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-white/50">
                  Main Technologies
                </p>

                <div className="flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="cursor-default rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:border-violet-300 hover:bg-violet-100 hover:shadow-lg hover:shadow-violet-500/10 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* INFO */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-white/10 dark:text-white/50">
                <span className="transition-transform duration-200 hover:translate-x-1">
                  📍 Faisalabad, Pakistan
                </span>
                <span className="transition-transform duration-200 hover:translate-x-1">
                  🎓 BS Information Technology
                </span>
              </div>
            </div>
          </Reveal>

          {/* ================= RIGHT ================= */}
          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CARDS.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={120 + index * 70} className="h-full">
                    <div
                      className={`group relative h-full overflow-hidden rounded-2xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${CARD} ${CARD_HOVER}`}
                    >
                      {/* Animated top line */}
                      <span className="absolute left-0 top-0 h-0.5 w-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 transition-all duration-500 group-hover:w-full" />

                      {/* Corner glow */}
                      <span className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-violet-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-violet-500/10" />

                      <div className="relative flex items-start gap-3">
                        {/* Icon */}
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-600 transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:group-hover:bg-violet-500/20">
                          <Svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110">
                            {item.icon}
                          </Svg>
                        </span>

                        <div>
                          <h4 className="text-sm font-semibold">{item.title}</h4>
                          <p className={`mt-1.5 text-xs leading-5 ${MUTED}`}>{item.text}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* ================= TOOLS ================= */}
            <Reveal delay={400}>
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-white/65">
                    Tools I Use
                  </h4>
                  <span className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {TOOLS.map((tool, index) => (
                    <div
                      key={tool.name}
                      style={{ transitionDelay: `${index * 25}ms` }}
                      className={`group flex cursor-default items-center gap-2 rounded-xl border px-3 py-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md ${CARD} ${CARD_HOVER}`}
                    >
                      <span className="grid h-6 w-6 place-items-center rounded-md bg-gray-50 transition-all duration-300 group-hover:rotate-6 dark:bg-white/5">
                        <img
                          src={tool.icon}
                          alt=""
                          loading="lazy"
                          className="h-5 w-5 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </span>

                      <span className="text-[11px] font-medium text-gray-600 transition-colors duration-300 group-hover:text-gray-900 dark:text-white/65 dark:group-hover:text-white">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ================= BOTTOM LINE ================= */}
        <Reveal delay={480} className="mt-7 shrink-0">
          <div className="mx-auto h-px max-w-4xl bg-gray-200 dark:bg-white/10" />
        </Reveal>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes aboutLine {
          0%, 100% { transform: scaleX(0.35); opacity: 0.5; }
          50% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes aboutFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(10px, -10px, 0); }
        }
        @keyframes aboutFloatDelayed {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-12px, 8px, 0); }
        }
        .about-orb { animation: aboutFloat 12s ease-in-out infinite; }
        .about-orb-delayed { animation: aboutFloatDelayed 15s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .about-orb, .about-orb-delayed, .about-line { animation: none !important; }
        }
      `}</style>
    </section>
  );
}