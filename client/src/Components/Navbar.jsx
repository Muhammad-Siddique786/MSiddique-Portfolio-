import {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ThemeContext } from "../context/ThemeContext";

// Apni details yahan badlein
const GITHUB_URL = "https://github.com/yourusername";
const LINKEDIN_URL = "https://linkedin.com/in/yourusername";
const CV_URL = "/cv.pdf"; // cv.pdf file client/public mein rakhein

// Scroll rukne ke itni der baad navbar chhup jata hai (milliseconds)
const HIDE_AFTER = 1500;

const NAV_ITEMS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Svg = ({ children, size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    {children}
  </svg>
);
const MenuIcon = () => <Svg size={22}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>;
const CloseIcon = () => <Svg size={22}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
const ArrowIcon = () => <Svg size={16}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
const DownloadIcon = () => <Svg size={16}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></Svg>;
const GithubIcon = () => <Svg><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></Svg>;
const LinkedinIcon = () => <Svg><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></Svg>;

/* Sirf ek icon dikhta hai. `key` badalne se mode badalte hi naya icon
   mount hota hai aur ghoom kar aata hai (pakka badlav nazar aata hai). */
function ThemeIcon({ dark }) {
  return dark ? (
    <Svg key="sun" size={20} className="nav-theme-icon text-amber-400">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </Svg>
  ) : (
    <Svg key="moon" size={20} className="nav-theme-icon text-violet-600">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </Svg>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const dark = theme === "dark";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  const linkRefs = useRef({});
  const hideTimer = useRef(null);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const menuRef = useRef(false);

  /* Scroll ruke HIDE_AFTER ke baad chhupao (top par, hover, focus ya menu khula ho to nahi) */
  const scheduleHide = useCallback(() => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (
        window.scrollY > 100 &&
        !hoverRef.current &&
        !focusRef.current &&
        !menuRef.current
      ) {
        setHidden(true);
      }
    }, HIDE_AFTER);
  }, []);

  const showNav = useCallback(() => {
    clearTimeout(hideTimer.current);
    setHidden(false);
  }, []);

  // Scroll: capsule + show/hide
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 100) setActive("top");

      setHidden(false); // scroll hote hi nazar aaye
      if (y > 100) scheduleHide();
      else clearTimeout(hideTimer.current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(hideTimer.current);
    };
  }, [scheduleHide]);

  // Active section
  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Sliding pill position
  useLayoutEffect(() => {
    const measure = () => {
      const el = linkRefs.current[active];
      if (el && el.offsetWidth) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Mobile menu behaviour
  useEffect(() => {
    menuRef.current = menuOpen;
    if (menuOpen) showNav();
    else scheduleHide();

    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [menuOpen, scheduleHide, showNav]);

  const closeMenu = () => setMenuOpen(false);

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500";
  const iconBtn = `grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-gray-100 dark:hover:bg-white/10 lg:h-9 lg:w-9 ${focus}`;

  return (
    <>
      <style>{`
        @keyframes navThemeIn {
          from { opacity: 0; transform: rotate(-90deg) scale(0.5); }
          to { opacity: 1; transform: rotate(0deg) scale(1); }
        }
        .nav-theme-icon { animation: navThemeIn 0.35s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .nav-theme-icon { animation: none; }
        }
      `}</style>

      {/* Header: scroll par aata hai, rukne ke baad slide + fade ho kar chhup jata hai */}
      <header
        inert={hidden}
        onMouseEnter={() => {
          hoverRef.current = true;
          showNav();
        }}
        onMouseLeave={() => {
          hoverRef.current = false;
          scheduleHide();
        }}
        onFocusCapture={(e) => {
          if (e.target.matches?.(":focus-visible")) {
            focusRef.current = true;
            showNav();
          }
        }}
        onBlurCapture={() => {
          focusRef.current = false;
          scheduleHide();
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-[padding,transform,opacity] ease-in-out motion-reduce:transition-none ${
          hidden ? "duration-700" : "duration-500"
        } ${scrolled ? "px-3 sm:px-5" : "px-0"} ${
          hidden ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
        } ${dark ? "dark" : ""}`}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex items-center justify-between gap-2 border border-t-0 text-gray-800 backdrop-blur-xl transition-all duration-500 ease-in-out motion-reduce:transition-none dark:text-white
          ${
            scrolled
              ? "max-w-6xl rounded-b-[2rem] border-gray-200 bg-white/90 py-1.5 pl-3 pr-2 shadow-lg shadow-black/10 dark:border-white/10 dark:bg-gray-950/90 dark:shadow-black/40 sm:pl-4"
              : "max-w-full rounded-b-none border-transparent border-b-gray-200 bg-white px-5 py-2 shadow-none dark:border-b-white/10 dark:bg-[#07070d] lg:px-8 xl:px-[8%]"
          }`}
        >
          {/* Logo: naam mobile par bhi nazar aata hai */}
          <a
            href="#top"
            className={`flex min-w-0 items-center gap-2.5 rounded-full pr-2 ${focus}`}
            aria-label="Muhammad Siddique, go to top"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-purple-600 text-xs font-bold text-white">
              MS
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-bold">Muhammad Siddique</span>
              <span className="hidden text-[11px] text-gray-500 dark:text-gray-400 sm:block">
                Web &amp; Shopify Developer
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="relative hidden items-center font-Ovo lg:flex">
            <span
              aria-hidden="true"
              className={`absolute bottom-0 top-0 rounded-full bg-purple-100 transition-[left,width] duration-300 ease-out dark:bg-white/10 ${
                pill.ready ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: pill.left, width: pill.width }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={(el) => (linkRefs.current[item.id] = el)}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative inline-block rounded-full px-3.5 py-1.5 text-sm transition-colors ${focus} ${
                      isActive
                        ? "text-purple-700 dark:text-white"
                        : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right end: theme + Let's talk */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={iconBtn}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
            >
              <ThemeIcon dark={dark} />
            </button>

            <a
              href="#contact"
              className={`hidden items-center gap-2 rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 sm:inline-flex ${focus}`}
            >
              Let&apos;s talk <ArrowIcon />
            </a>

            <button
              type="button"
              className={`${iconBtn} lg:hidden`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[55] bg-black/50 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        className={`fixed right-0 top-0 z-[60] flex h-dvh w-[85%] max-w-sm flex-col bg-white pb-[env(safe-area-inset-bottom)] text-gray-800 shadow-2xl transition-transform duration-300 dark:bg-[#12121c] dark:text-white lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } ${dark ? "dark" : ""}`}
      >
        <div className="flex h-14 items-center justify-between border-b border-gray-200 px-5 dark:border-white/10">
          <span className="font-bold">Menu</span>
          <button type="button" className={iconBtn} onClick={closeMenu} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        <ul className="flex flex-1 flex-col overflow-y-auto px-3 py-3">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex min-h-14 items-center rounded-xl px-4 font-Ovo text-lg transition-colors ${focus} ${
                    isActive
                      ? "bg-purple-50 text-purple-700 dark:bg-white/10 dark:text-white"
                      : "hover:bg-gray-100 dark:text-white/80 dark:hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-3 border-t border-gray-200 p-5 dark:border-white/10">
          <a
            href="#contact"
            onClick={closeMenu}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple-600 font-medium text-white transition-colors hover:bg-purple-700"
          >
            Let&apos;s talk <ArrowIcon />
          </a>
          <a
            href={CV_URL}
            download
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-gray-300 font-medium transition-colors hover:bg-gray-100 dark:border-white/25 dark:hover:bg-white/10"
          >
            <DownloadIcon /> Download CV
          </a>
          <div className="flex items-center justify-center gap-2 pt-1">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}>
              <GithubIcon />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}>
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}