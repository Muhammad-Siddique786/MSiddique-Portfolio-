import { useContext, useState } from "react";
import { motion } from "framer-motion";

import { ThemeContext } from "../context/ThemeContext";
import footerBg from "../assets/footer-bg-color.png";
import rightArrowWhite from "../assets/right-arrow-white.png";

const API = import.meta.env.VITE_API_URL || "";

// Apni details yahan badlein
const EMAIL = "muhammadsiddique7416@gmail.com";
const GITHUB_URL = "https://github.com/Muhammad-Siddique786";
const LINKEDIN_URL = "https://www.linkedin.com/in/muhammad-siddique-22a60930a/";
const INSTAGRAM_URL = "https://www.instagram.com/muhammadsiddique7416/";

const SKILLS = ["React.js", "MERN", "Shopify", "Liquid", "Tailwind CSS"];

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07070d]";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-[border-color,box-shadow] duration-150 " +
  "placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 disabled:opacity-60 " +
  "dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-white/35";

const labelClass = "mb-1.5 block text-xs font-medium text-gray-700 dark:text-white/70";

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
    label: "Instagram",
    href: INSTAGRAM_URL,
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

export default function Contact() {
  // Header wala hi theme: ThemeContext se
  const { theme } = useContext(ThemeContext);
  const dark = theme === "dark";

  // status: idle | loading | success | error
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const loading = status.type === "loading";

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus({ type: "loading", text: "Sending message..." });

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          message: String(data.get("message") || "").trim(),
        }),
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus({ type: "success", text: "Message sent successfully. I'll get back to you soon." });
        form.reset();
      } else {
        setStatus({ type: "error", text: json.error || "Something went wrong. Try again." });
      }
    } catch {
      setStatus({ type: "error", text: "Network error. Please try again later." });
    }
  };

  return (
    <section
      id="contact"
      className={`relative isolate min-h-100svh scroll-mt-20 overflow-hidden bg-[#f6f7fb] text-gray-950 transition-colors duration-500 lg:h-100svh dark:bg-[#07070d] dark:text-white ${
        dark ? "dark" : ""
      }`}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-center bg-no-repeat opacity-50 dark:opacity-20"
        style={{ backgroundImage: `url(${footerBg})`, backgroundSize: "cover" }}
      />

      {/* Dot Pattern */}
      <div aria-hidden="true" className="contact-dots pointer-events-none absolute inset-0" />

      {/* Glows (blur ke bagair) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-220px h-520px w-520px -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -right-40 h-480px w-480px rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.20),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(192,38,211,0.12),transparent_68%)]"
      />

      {/* Main */}
      <div className="relative z-10 mx-auto flex min-h-100svh max-w-7xl flex-col justify-center px-5 pb-8 pt-24 sm:px-8 lg:h-full lg:min-h-0 lg:px-10 lg:pb-4 lg:pt-72px">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300">
            Get In Touch
          </span>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.6rem]">
            Let’s Work Together
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-600 dark:text-white/60 [@media(max-height:760px)]:hidden">
            Have a project in mind? Let’s build something modern, useful and impactful together.
          </p>
        </motion.div>

        {/* Contact Area */}
        <div className="mx-auto mt-6 grid w-full max-w-5xl gap-4 lg:mt-5 lg:grid-cols-[0.72fr_1.28fr]">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex flex-col rounded-[22px] border border-gray-200 bg-white p-5 shadow-sm dark:border-white/0.08 dark:bg-[#11111a] dark:shadow-none sm:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">
              Contact Details
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Let’s start a conversation.
            </h3>

            <p className="mt-2 text-[13px] leading-6 text-gray-600 dark:text-white/55">
              Whether you need a Shopify store, MERN application or modern React website, I’d love
              to hear about it.
            </p>

            {/* Email */}
            <div className="mt-5">
              <p className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-white/40">
                Email
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className={`mt-1 inline-block break-all rounded text-sm font-medium text-gray-800 transition-colors duration-150 hover:text-violet-600 dark:text-white/85 dark:hover:text-violet-300 ${focus}`}
              >
                {EMAIL}
              </a>
            </div>

            {/* Specialization */}
            <div className="mt-4">
              <p className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-white/40">
                Specialization
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/65"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Social icons */}
            {/* <div className="mt-4">
              <p className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-white/40">
                Connect
              </p>

              <div className="mt-2 flex items-center gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`group flex h-8 w-8 mb-2 gap-4 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30 transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/40 active:translate-y-0 ${focus}`}
                  >
                    <Svg className="h-20px w-20px transition-transform duration-150 group-hover:rotate-6 group-hover:scale-110">
                      {s.icon}
                    </Svg>
                  </a>
                ))}
              </div>
            </div> */}
             <div className="mt-4">
              <p className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-white/40">
                Connect
              </p>

              <div className="mt-2 flex items-center gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`group flex h-8 w-8 mb-2 gap-4 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30 transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/40 active:translate-y-0 ${focus}`}
                  >
                    <Svg className="h-20px w-20px transition-transform duration-150 group-hover:rotate-6 group-hover:scale-110">
                      {s.icon}
                    </Svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 dark:border-emerald-400/15 dark:bg-emerald-500/0.08 lg:mt-auto">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                Available for new projects
              </span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-sm dark:border-white/0.08 dark:bg-[#11111a] dark:shadow-none sm:p-6"
          >
            <div className="mb-4">
              <h3 className="text-lg font-semibold tracking-tight">Send a Message</h3>

              <p className="mt-1 text-xs text-gray-600 dark:text-white/50">
                Fill in the details below and I’ll get back to you.
              </p>
            </div>

            {/* Name + Email */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Message */}
            <div className="mt-3">
              <label htmlFor="contact-message" className={labelClass}>
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Tell me about your project..."
                required
                maxLength={2000}
                disabled={loading}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Button */}
            <div className="mt-4 flex items-center justify-center">
              <button
                type="submit"
                disabled={loading}
                className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3 text-sm font-semibold text-white shadow-lg transition-[transform,box-shadow] duration-150 ${
                  loading
                    ? "cursor-not-allowed bg-gray-500 shadow-none"
                    : "bg-violet-600 shadow-violet-500/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/40 active:translate-y-0 dark:bg-violet-500"
                } ${focus}`}
              >
                {!loading && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-[250%]"
                  />
                )}

                {loading ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent motion-reduce:animate-none" />
                    Sending...
                  </>
                ) : (
                  <>
                    <span className="relative">Submit Message</span>
                    <img
                      src={rightArrowWhite}
                      alt=""
                      className="relative w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </div>

            {/* Result */}
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-1.25rem text-center text-xs font-medium ${
                status.type === "success"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : status.type === "error"
                  ? "text-red-600 dark:text-red-400"
                  : "text-gray-600 dark:text-white/60"
              }`}
            >
              {status.text}
            </p>
          </motion.form>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-4 text-center text-[11px] text-gray-500 dark:text-white/40 [@media(max-height:700px)]:hidden"
        >
          Open to Web Development • Shopify • MERN • React opportunities
        </motion.div>
      </div>

      <style>{`
        .contact-dots {
          background-image: radial-gradient(rgba(109, 40, 217, 0.09) 1px, transparent 1px);
          background-size: 26px 26px;
        }
        .dark .contact-dots {
          background-image: radial-gradient(rgba(167, 139, 250, 0.07) 1px, transparent 1px);
        }
      `}</style>
    </section>
  );
}