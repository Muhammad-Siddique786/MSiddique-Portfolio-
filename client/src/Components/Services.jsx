import { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

import webIcon from "../assets/web-icon.png";
import mobileIcon from "../assets/mobile-icon.png";
import uiIcon from "../assets/ui-icon.png";
import rightArrow from "../assets/right-arrow.png";

const SERVICES = [
  {
    number: "01",
    label: "Frontend",
    title: "Web Development",
    icon: webIcon,
    description: "Responsive and modern websites with clean interfaces and smooth interactions.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    link: "#projects",
  },
  {
    number: "02",
    label: "E-Commerce",
    title: "Shopify Development",
    icon: webIcon,
    description:
      "Professional Shopify stores with responsive themes, Liquid development and modern layouts.",
    technologies: ["Shopify", "Liquid", "E-Commerce"],
    link: "#projects",
  },
  {
    number: "03",
    label: "Full Stack",
    title: "MERN Development",
    icon: mobileIcon,
    description:
      "Full-stack applications with modern frontend, backend, APIs and database integration.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    link: "#projects",
  },
  {
    number: "04",
    label: "Interface",
    title: "UI / UX Design",
    icon: uiIcon,
    description:
      "Clean and intuitive interfaces with responsive layouts and user-focused experiences.",
    technologies: ["Figma", "Responsive UI", "UX"],
    link: "#projects",
  },
];

const STATS = [
  { value: "04", label: "Core Services" },
  { value: "06+", label: "Tech Skills" },
  { value: "100%", label: "Responsive" },
];

// Saare rang dark: classes se (Header aur About jaisa)
const MUTED = "text-gray-600 dark:text-white/60";
const CARD = "border-gray-200 bg-white dark:border-white/10 dark:bg-[#11111a]";
const CARD_HOVER =
  "hover:border-violet-300 hover:shadow-violet-500/10 dark:hover:border-violet-400/30 dark:hover:shadow-violet-500/10";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07070d]";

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
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-300 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Services() {
  // Header wala hi theme: ThemeContext se
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  return (
    <section
      id="services"
      className={`relative isolate min-h-[100svh] scroll-mt-20 overflow-hidden bg-[#f6f7fb] text-gray-950 transition-colors duration-500 lg:h-[100svh] dark:bg-[#07070d] dark:text-white ${
        dark ? "dark" : ""
      }`}
    >
      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Dot Pattern */}
        <div
          className="absolute inset-0 opacity-60 dark:opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(124,58,237,0.20) 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #000 15%, transparent 78%)",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #000 15%, transparent 78%)",
          }}
        />

        {/* Purple Glow */}
        <div className="services-orb absolute -left-64 -top-44 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.09),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.15),transparent_68%)]" />

        {/* Blue Glow */}
        <div className="services-orb-delayed absolute -bottom-64 -right-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.07),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(2,132,199,0.12),transparent_68%)]" />
      </div>

      {/* Main Container */}
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 py-12 sm:px-8 lg:px-10 lg:py-8">
        {/* Heading */}
        <Reveal className="shrink-0 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-sm dark:border-white/10 dark:bg-[#12121c] dark:text-violet-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-500" />
            </span>
            What I Do
          </span>

          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-[2.5rem]">
            Services I Offer
          </h2>

          <p className={`mx-auto mt-2 max-w-2xl text-xs leading-5 sm:text-sm ${MUTED}`}>
            Modern digital solutions combining clean development, responsive design and practical
            business-focused results.
          </p>

          <div className="mx-auto mt-2.5 h-0.5 w-14 overflow-hidden rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500">
            <div className="services-line h-full w-full origin-left" />
          </div>
        </Reveal>

        {/* Services */}
        <div className="mt-6 grid shrink-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={70 + index * 60} className="h-full">
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 shadow-sm transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-1.5 hover:shadow-xl ${CARD} ${CARD_HOVER}`}
              >
                {/* Gradient Line */}
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 transition-[width] duration-200 group-hover:w-full" />

                {/* Top */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 dark:text-white/30">
                      Service
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold tracking-widest text-violet-500/80 dark:text-violet-300/70">
                      {service.number}
                    </span>
                  </div>

                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-violet-100 bg-violet-50 transition-transform duration-150 group-hover:rotate-6 group-hover:scale-110 dark:border-violet-400/10 dark:bg-violet-500/10">
                    <img src={service.icon} alt="" className="h-5 w-5 object-contain" />
                  </div>
                </div>

                {/* Text */}
                <div className="mt-4 flex flex-1 flex-col">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-gray-500 dark:text-white/35">
                    {service.label}
                  </span>

                  <h3 className="mt-1 font-display text-base font-semibold tracking-[-0.02em] sm:text-lg">
                    {service.title}
                  </h3>

                  <p className={`mt-2 text-[11px] leading-5 sm:text-xs ${MUTED}`}>
                    {service.description}
                  </p>

                  {/* Tech */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[9px] font-semibold text-violet-700 dark:border-violet-400/15 dark:bg-violet-500/10 dark:text-violet-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={service.link}
                    className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-full text-[10px] font-semibold text-violet-600 transition-[gap,color] duration-150 hover:text-violet-700 group-hover:gap-2.5 dark:text-violet-300 dark:hover:text-violet-200 ${focus}`}
                  >
                    View related work
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-violet-300/50 dark:border-violet-300/30">
                      <img
                        src={rightArrow}
                        alt=""
                        className="h-2.5 w-2.5 object-contain dark:brightness-0 dark:invert"
                      />
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Stats */}
        <Reveal delay={350} className="mt-4 shrink-0">
          <div className="mx-auto flex max-w-2xl items-center justify-center divide-x divide-gray-200 dark:divide-white/10">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-1 flex-col items-center px-3 py-1.5">
                <span className="font-display text-sm font-semibold sm:text-base">{stat.value}</span>
                <span className="mt-0.5 text-[9px] font-medium uppercase tracking-wider text-gray-500 dark:text-white/40">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={420} className="mt-4 shrink-0">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="min-w-0">
              <h3 className="text-xs font-semibold sm:text-sm">Have a project in mind?</h3>
              <p className={`mt-0.5 truncate text-[10px] sm:text-[11px] ${MUTED}`}>
                Let&apos;s turn your idea into a modern digital experience.
              </p>
            </div>

            <a
              href="#contact"
              className={`group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-[11px] font-semibold text-white shadow-lg shadow-violet-500/20 transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 ${focus}`}
            >
              Let&apos;s Talk
              <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>

        {/* Bottom Line */}
        <div className="mx-auto mt-4 h-px w-full max-w-5xl bg-gray-200 dark:bg-white/10" />
      </div>

      {/* Animations */}
      <style>{`
        @keyframes servicesFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(12px, -10px, 0); }
        }
        @keyframes servicesFloatDelayed {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-12px, 8px, 0); }
        }
        @keyframes servicesLine {
          0%, 100% { transform: scaleX(0.35); opacity: 0.45; }
          50% { transform: scaleX(1); opacity: 1; }
        }
        .services-orb { animation: servicesFloat 13s ease-in-out infinite; }
        .services-orb-delayed { animation: servicesFloatDelayed 16s ease-in-out infinite; }
        .services-line { animation: servicesLine 2.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .services-orb, .services-orb-delayed, .services-line { animation: none !important; }
        }
      `}</style>
    </section>
  );
}