import { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

import work1 from "../assets/work-1.png";
import work2 from "../assets/work-2.png";
import work3 from "../assets/work-3.png";
import work4 from "../assets/work-4.png";

import sendIcon from "../assets/send-icon.png";
import rightArrow from "../assets/right-arrow-bold.png";

/* Har project ka link yahan likhein (live demo ya GitHub).
   Khali "" chhorenge to card par click kuch nahi karega. */
const WORKS = [
  {
    category: "Web Application",
    name: "Parcel Flow Manager",
    image: work1,
    description:
      "A practical parcel management system for tracking pending, dispatched and returned shipments through a clean workflow.",
    technologies: ["React.js", "Firebase", "Tailwind CSS"],
    link: "",
  },
  {
    category: "Task Management",
    name: "TaskFlow",
    image: work2,
    description:
      "A modern task management application designed to organize tasks, users and project workflows efficiently.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    link: "https://taskmanegment-app.vercel.app/",
  },
  {
    category: "Weather Application",
    name: "Weather App",
    image: work3,
    description:
      "A responsive weather application that displays location-based weather information through a simple modern interface.",
    technologies: ["React.js", "JavaScript", "API"],
    link: "",
  },
  {
    category: "E-Commerce",
    name: "Shopify Store",
    image: work4,
    description:
      "A customized Shopify e-commerce experience focused on responsive layouts, product presentation and conversion-friendly design.",
    technologies: ["Shopify", "Liquid", "E-Commerce"],
    link: "",
  },
  {
    category: "Full Stack",
    name: "Kissan Rent",
    image: work1,
    description:
      "A machinery rental platform concept connecting farmers with machinery owners through search, booking and management features.",
    technologies: ["MERN", "MongoDB", "Node.js"],
    link: "",
  },
  {
    category: "Web Development",
    name: "Personal Brand Website",
    image: work2,
    description:
      "A professional personal brand website featuring responsive layouts, modern sections and a polished user-focused experience.",
    technologies: ["React.js", "Tailwind CSS", "Responsive UI"],
    link: "",
  },
];

// Saare rang dark: classes se (Header, About aur Services jaisa)
const MUTED = "text-gray-600 dark:text-white/60";

// Chhoti screen height par kuch cheezein chhupti hain, taake cards ke liye jagah bache
const HIDE_SHORT = "[@media(max-height:760px)]:hidden";
const HIDE_VERY_SHORT = "[@media(max-height:700px)]:hidden";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07070d]";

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

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-300 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        } ${className}`}
    >
      {children}
    </div>
  );
}

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-4 w-4 ${direction === "left" ? "rotate-180" : ""}`}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

// 3 copies: beech wali copy se shuru, taake dono taraf seamless loop ho
const COPIES = 3;

export default function Work() {
  // Header wala hi theme: ThemeContext se
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  const sliderRef = useRef(null);
  const posRef = useRef(0);
  const manualUntil = useRef(0);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const looped = Array.from({ length: COPIES }, () => WORKS).flat();

  /* =======================================================
     AUTO SCROLL
  ======================================================= */
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Ek poore set ki asli lambai (gap samet), cards ki position se
    const setLen = () =>
      slider.children[WORKS.length].offsetLeft - slider.children[0].offsetLeft;

    // Beech wali copy se shuru
    slider.scrollLeft = setLen();
    posRef.current = slider.scrollLeft;

    let frame;
    let last = performance.now();
    const speed = 38; // px per second

    const tick = (now) => {
      const dt = now - last;
      last = now;

      const S = setLen();
      const manual = now < manualUntil.current;

      if (pausedRef.current || manual || reduce) {
        posRef.current = slider.scrollLeft;
      } else {
        posRef.current += (speed * dt) / 1000;
        slider.scrollLeft = posRef.current;
      }

      // Seamless wrap (arrow ya swipe ke dauran nahi)
      if (!manual && S > 0) {
        let p = slider.scrollLeft;
        if (p >= 2 * S) {
          p -= S;
          slider.scrollLeft = p;
          posRef.current = p;
        } else if (p < S) {
          p += S;
          slider.scrollLeft = p;
          posRef.current = p;
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  /* =======================================================
     MANUAL ARROWS
  ======================================================= */
  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    manualUntil.current = performance.now() + 900; // auto scroll thori der ruke
    const amount = slider.clientWidth * 0.82;
    slider.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const arrowBtn = `grid h-9 w-9 place-items-center rounded-full border border-gray-200 bg-white text-gray-600 transition-[transform,background-color,border-color,color] duration-150 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/70 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/10 dark:hover:text-white ${focus}`;

  return (
    <section
      id="work"
      className={`relative isolate min-h-[100svh] scroll-mt-20 overflow-hidden bg-[#f6f7fb] text-gray-950 transition-colors duration-500 lg:h-[100svh] dark:bg-[#07070d] dark:text-white ${dark ? "dark" : ""
        }`}
    >
      {/* BACKGROUND */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-45 dark:opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(124,58,237,0.20) 1px, transparent 1.2px)",
            backgroundSize: "30px 30px",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 80%)",
          }}
        />
        <div className="work-glow-one absolute -left-64 -top-64 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.10),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_68%)]" />
        <div className="work-glow-two absolute -bottom-72 -right-64 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(14,165,233,0.13),transparent_68%)]" />
      </div>

      {/* MAIN: laptop par poora 100svh, cards bachi hui jagah lete hain */}
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-6 pt-20 sm:px-8 lg:h-full lg:min-h-0 lg:px-10 lg:pb-4 lg:pt-[72px]">
        {/* HEADING */}
        <Reveal className="shrink-0 text-center">
          <div className={`mx-auto mb-2 h-px w-12 bg-violet-500/40 dark:bg-violet-400/50 ${HIDE_SHORT}`} />

          <h2 className="font-display text-3xl font-semibold tracking-[-0.05em] sm:text-4xl lg:text-[2.4rem] lg:leading-tight">
            Featured Projects
          </h2>

          <p className={`mx-auto mt-1.5 max-w-2xl text-xs leading-5 sm:text-sm ${MUTED} ${HIDE_SHORT}`}>
            A showcase of web applications, e-commerce experiences and digital products built with
            modern technologies.
          </p>

          <div className="mx-auto mt-2 h-1 w-20 overflow-hidden rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500">
            <div className="work-heading-line h-full w-full" />
          </div>
        </Reveal>

        {/* LABEL + CONTROLS */}
        <Reveal delay={60} className="mt-4 shrink-0 lg:mt-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-white/40">
                Recent Work
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-white/40">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${paused ? "bg-gray-400" : "animate-pulse bg-violet-500 motion-reduce:animate-none"
                    }`}
                />
                {paused ? "Paused" : "Auto scrolling. Hover to pause"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => moveSlider("left")}
                aria-label="Previous projects"
                className={`${arrowBtn} hover:-translate-x-0.5`}
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => moveSlider("right")}
                aria-label="Next projects"
                className={`${arrowBtn} hover:translate-x-0.5`}
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        </Reveal>

        {/* SLIDER: laptop par bachi hui poori jagah lega (flex-1) */}
        <Reveal delay={100} className="mt-2 lg:min-h-0 lg:flex-1">
          <div
            ref={sliderRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => {
              manualUntil.current = performance.now() + 2000;
              setPaused(false);
            }}
            className="scrollbar-hide flex items-stretch gap-5 overflow-x-auto overflow-y-hidden pb-4 pt-3 lg:h-full"
          >
            {looped.map((project, index) => {
              const isCopy = index < WORKS.length || index >= WORKS.length * 2;
              const Wrapper = project.link ? "a" : "div";
              const wrapperProps = project.link
                ? {
                  href: project.link,
                  target: "_blank",
                  rel: "noreferrer",
                  tabIndex: isCopy ? -1 : 0,
                }
                : {};

              return (
                <Wrapper
                  key={`${project.name}-${index}`}
                  {...wrapperProps}
                  aria-hidden={isCopy ? "true" : undefined}
                  className={`group relative flex h-[430px] w-[82vw] max-w-[390px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-gray-200 bg-white shadow-md shadow-gray-900/5 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/15 sm:w-[52vw] lg:h-auto lg:w-[calc((100%-40px)/3)] lg:max-w-none dark:border-white/[0.09] dark:bg-[#11111a] dark:shadow-none dark:hover:border-violet-400/30 dark:hover:shadow-violet-500/10 ${project.link ? "cursor-pointer" : "cursor-default"
                    } ${focus}`}
                >
                  {/* Top line */}
                  <div className="absolute inset-x-0 top-0 z-30 h-[2px] overflow-hidden">
                    <div className="h-full w-full -translate-x-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 transition-transform duration-300 group-hover:translate-x-0" />
                  </div>

                  {/* IMAGE: content ke baad bachi hui saari jagah leti hai */}
                  <div className="relative min-h-[110px] flex-1 overflow-hidden">
                    <img
                      src={project.image}
                      alt={isCopy ? "" : project.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent dark:from-black/80 dark:via-black/15 dark:to-black/5" />

                    {/* Category */}
                    <div className="absolute bottom-3 left-4">
                      <span className="inline-flex rounded-full border border-white/25 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 group-hover:border-violet-300/50 group-hover:bg-violet-600/60">
                        {project.category}
                      </span>
                    </div>

                    {/* Open icon (sirf jab link ho) */}
                    {project.link && (
                      <div className="absolute right-4 top-4">
                        <span className="grid h-10 w-10 translate-y-3 place-items-center rounded-full border border-white/25 bg-black/55 opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <img src={sendIcon} alt="" className="h-4 w-4 brightness-0 invert" />
                        </span>
                      </div>
                    )}

                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.35),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>

                  {/* CONTENT: apni natural height, kabhi khali nahi */}
                  <div className="shrink-0 p-4 sm:p-5">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.03em] sm:text-xl">
                      {project.name}
                    </h3>

                    <p className={`mt-1.5 line-clamp-3 text-[13px] leading-6 ${MUTED}`}>
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:border-violet-400/15 dark:bg-violet-500/[0.08] dark:text-violet-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Bottom action */}
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-white/[0.08]">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 dark:text-white/40">
                        {project.link ? "Explore Project" : ""}
                      </span>

                      <span className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 bg-gray-50 transition-[transform,background-color] duration-300 group-hover:translate-x-1 group-hover:bg-violet-50 dark:border-white/10 dark:bg-white/[0.04] dark:group-hover:bg-violet-500/10">
                        <img
                          src={rightArrow}
                          alt=""
                          className="h-3 w-3 object-contain dark:brightness-0 dark:invert"
                        />
                      </span>
                    </div>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </Reveal>

        {/* CTA (bohat chhoti height par chhup jata hai) */}
        <Reveal delay={140} className={`mt-1 shrink-0 ${HIDE_VERY_SHORT}`}>
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
            <div className="min-w-0">
              <h3 className="text-xs font-semibold sm:text-sm">Have a project in mind?</h3>
              <p className={`mt-0.5 truncate text-[10px] sm:text-[11px] ${MUTED}`}>
                Let&apos;s build something modern and meaningful.
              </p>
            </div>

            <a
              href="#contact"
              className={`group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-[11px] font-semibold text-white shadow-lg shadow-violet-500/20 transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 ${focus}`}
            >
              Let&apos;s Talk
              <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes workGlowOne {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(22px, -18px, 0); }
        }
        @keyframes workGlowTwo {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-20px, 16px, 0); }
        }
        @keyframes workHeadingLine {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .work-glow-one { animation: workGlowOne 12s ease-in-out infinite; }
        .work-glow-two { animation: workGlowTwo 15s ease-in-out infinite; }
        .work-heading-line { animation: workHeadingLine 3s ease-in-out infinite; }

        .scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }

        @media (prefers-reduced-motion: reduce) {
          .work-glow-one, .work-glow-two, .work-heading-line { animation: none !important; }
        }
      `}</style>
    </section>
  );
}