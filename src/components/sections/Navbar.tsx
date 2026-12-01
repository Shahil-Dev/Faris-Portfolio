"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowUpRight, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Long-form", href: "#long-form", id: "long-form" },
  { label: "Short-form", href: "#short-form", id: "short-form" },
  { label: "About", href: "#about", id: "about" },
  { label: "Thumbnails", href: "#thumbnails", id: "thumbnails" },
  { label: "Workflow", href: "#workflow", id: "workflow" },
  { label: "Services", href: "#services", id: "services" },
];

/* One shared easing: a long expo-out, so things settle instead of stopping. */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STAGGER = 0.055;
const EASE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* Mobile panel choreography. Transform + opacity only. */
const panelVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "easeIn" } },
};

// Link labels rise out of a mask.
const rise: Variants = {
  hidden: { y: "108%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + i * STAGGER },
  }),
};

// Dividers draw in from the left.
const draw: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number = 0) => ({
    scaleX: 1,
    transition: { duration: 1, ease: EASE, delay: 0.14 + i * STAGGER },
  }),
};

const settle: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * STAGGER },
  }),
};

const iconButtonClass =
  "group flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-white transition-colors duration-300 hover:border-purple-400/40 hover:bg-purple-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70";

/* -------------------------------------------------------------------------- */
/*  Brand                                                                     */
/* -------------------------------------------------------------------------- */

function Brand({
  onNavigate,
  reduceMotion,
}: {
  onNavigate: () => void;
  reduceMotion: boolean;
}) {
  return (
    <a
      href="#home"
      onClick={onNavigate}
      aria-label="Go to homepage"
      className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/15 bg-white/[0.03] transition-colors duration-500 group-hover:border-purple-300/50 group-hover:bg-purple-400/[0.08]">
        <span className="font-mono text-[15px] font-semibold leading-none text-white">
          F{/* The period breathes, like an on-air light. */}
          <motion.span
            aria-hidden
            className="ml-[2px] inline-block h-1 w-1 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]"
            animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
          />
        </span>
      </span>

      <span className="flex flex-col">
        <span className="text-[12px] font-semibold tracking-[0.19em] text-white">
          FILM<span className="text-purple-400">.</span>STUDIO
        </span>
        <span className="mt-1 text-[10px] tracking-[0.2em] text-white/55">
          REAL ESTATE VISUALS
        </span>
      </span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navbar                                                                    */
/* -------------------------------------------------------------------------- */

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(shouldReduceMotion);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // While a clicked link is scrolling into view, the observer stays quiet so
  // the indicator goes straight to the destination instead of flickering
  // through every section on the way.
  const lockUntil = useRef(0);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  const handleNavigate = useCallback((id: string) => {
    lockUntil.current = performance.now() + 1100;
    setActiveSection(id);
    setMenuOpen(false);
  }, []);

  /* Navbar visibility: show from Long-form section onward */
  useEffect(() => {
    const longFormSection = document.getElementById("long-form");

    if (!longFormSection) return;

    const updateVisibility = () => {
      const sectionTop =
        longFormSection.getBoundingClientRect().top + window.scrollY;

      setIsVisible(window.scrollY >= sectionTop - 72);
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, {
      passive: true,
    });

    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  /* Active section tracking ------------------------------------------------ */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < lockUntil.current) return;

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* Mobile panel: scroll lock, focus, Escape, focus trap ------------------- */
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, closeMenu]);

  /* Close the panel if the viewport grows into the desktop layout ---------- */
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          y: isVisible ? 0 : -18,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          ease: EASE,
        }}
        aria-hidden={!isVisible}
        inert={!isVisible}
        style={{
          pointerEvents: isVisible ? "auto" : "none",
        }}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#09090d]/80 shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl"
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[72px] max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <Brand
            reduceMotion={reduceMotion}
            onNavigate={() => handleNavigate("home")}
          />

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex 2xl:gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => handleNavigate(link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative block rounded-md px-3 py-3 text-[13px] font-medium transition-colors duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-purple-300/70 2xl:px-4 ${
                      isActive ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {link.label}

                    {/* Hover preview: a faint line starts to draw. */}
                    {!isActive && (
                      <span
                        aria-hidden
                        className={`absolute inset-x-3 bottom-1.5 h-px origin-left scale-x-0 bg-white/25 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none 2xl:inset-x-4 ${EASE_CLASS}`}
                      />
                    )}

                    {/* Active indicator: one line that glides between links. */}
                    {isActive && (
                      <motion.span
                        aria-hidden
                        layoutId="nav-indicator"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-x-3 bottom-1.5 h-px bg-gradient-to-r from-purple-400/0 via-purple-300 to-purple-400/0 shadow-[0_0_10px_rgba(168,85,247,0.55)] 2xl:inset-x-4"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop contact */}
          <a
            href="#contact"
            className="group hidden items-center gap-3 rounded-full border border-purple-300/25 bg-purple-400/[0.08] py-2 pl-5 pr-2 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,box-shadow] duration-500 hover:border-purple-300/50 hover:bg-purple-400/[0.16] hover:shadow-[0_0_28px_rgba(139,92,246,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70 xl:inline-flex"
          >
            Let&apos;s talk
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] transition-colors duration-500 group-hover:bg-purple-300 group-hover:text-[#09090d]">
              <ArrowUpRight
                size={14}
                className={`transition-transform duration-500 group-hover:-translate-y-px group-hover:translate-x-px motion-reduce:transition-none ${EASE_CLASS}`}
              />
            </span>
          </a>

          {/* Mobile toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            className={`${iconButtonClass} xl:hidden`}
          >
            <span
              aria-hidden
              className="flex w-[18px] flex-col items-end gap-[6px]"
            >
              <span className="h-[1.5px] w-full rounded-full bg-current" />
              <span
                className={`h-[1.5px] w-full origin-right scale-x-[0.6] rounded-full bg-current transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none ${EASE_CLASS}`}
              />
            </span>
          </button>
        </nav>

        {/* Hairline that fades out at both ends */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
        />
      </motion.header>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            variants={panelVariants}
            initial={reduceMotion ? "show" : "hidden"}
            animate="show"
            exit="exit"
            className="fixed inset-0 z-[120] flex flex-col overflow-y-auto overscroll-contain bg-[#09090d] xl:hidden"
          >
            {/* Soft light from the top-left, echoing the hero */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
              style={{
                backgroundImage:
                  "radial-gradient(60% 80% at 12% 0%, rgba(139,92,246,0.16), transparent 70%)",
              }}
            />

            {/* Top bar: sits exactly where the header sits, so it reads as
                the same bar opening up. The close control lives here because
                this panel covers the header's toggle. */}
            <div className="relative mx-auto flex h-[72px] w-full max-w-[1800px] shrink-0 items-center justify-between px-5 sm:px-8 lg:px-12">
              <Brand
                reduceMotion={reduceMotion}
                onNavigate={() => handleNavigate("home")}
              />

              <button
                ref={closeRef}
                type="button"
                onClick={() => closeMenu(true)}
                aria-label="Close navigation menu"
                className={iconButtonClass}
              >
                <X size={19} />
              </button>

              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
              />
            </div>

            <div className="relative mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-10 pt-6">
              <nav aria-label="Mobile navigation">
                <ul>
                  {navLinks.map((link, index) => {
                    const isActive = activeSection === link.id;

                    return (
                      <li key={link.id} className="relative">
                        <a
                          href={link.href}
                          onClick={() => handleNavigate(link.id)}
                          aria-current={isActive ? "location" : undefined}
                          className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70"
                        >
                          <span className="block overflow-hidden py-0.5">
                            <motion.span
                              variants={rise}
                              custom={index}
                              className={`block text-[1.65rem] font-medium leading-[1.2] tracking-tight transition-colors duration-300 ${
                                isActive
                                  ? "text-white"
                                  : "text-white/55 group-hover:text-white"
                              }`}
                            >
                              {link.label}
                            </motion.span>
                          </span>

                          <ArrowUpRight
                            size={18}
                            aria-hidden
                            className={`shrink-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none ${
                              isActive
                                ? "text-purple-300"
                                : "text-white/25 group-hover:text-white/70"
                            }`}
                          />
                        </a>

                        <motion.span
                          aria-hidden
                          variants={draw}
                          custom={index}
                          className="absolute bottom-0 left-0 h-px w-full origin-left bg-white/[0.09]"
                        />
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                variants={settle}
                custom={navLinks.length + 1}
                className="mt-9"
              >
                <a
                  href="#contact"
                  onClick={() => closeMenu()}
                  className="flex items-center justify-center gap-3 rounded-full bg-purple-600 px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-200/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090d]"
                >
                  Let&apos;s work together
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </motion.div>

              <motion.p
                variants={settle}
                custom={navLinks.length + 2}
                className="mt-auto pt-10 text-center text-[11px] tracking-[0.12em] text-white/45"
              >
                Real estate film portfolio
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
