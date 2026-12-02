
"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Mail,
  MessageCircle,
  Send,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

const contactLinks = [
  {
    label: "Email Us",
    icon: Mail,
    href: "mailto:farisuljihan@gmail.com?subject=Project%20Inquiry",
    external: false,
    disabled: false,
  },
  {
    label: "WhatsApp Us",
    icon: MessageCircle,
    href: "https://wa.me/8801862292376",
    external: true,
    disabled: false,
  },
  {
    label: "Telegram",
    icon: Send,
    href: undefined,
    external: false,
    disabled: true,
  },
  {
    label: "Book a Call",
    icon: CalendarDays,
    href: "https://calendly.com/farisuljihan/30min",
    external: true,
    disabled: false,
  },
];

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent("New Project Inquiry");

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`
    );

    window.location.href =
      `mailto:farisuljihan@gmail.com?subject=${subject}&body=${body}`;
  };

  const reveal = reduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 25 };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#09090d] px-5 py-24 text-white sm:px-8 lg:px-16 lg:py-32"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-purple-600/[0.09] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-orange-500/[0.07] blur-[140px]"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <motion.div
          initial={reveal}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 flex flex-col items-center text-center md:mb-16"
        >
          <span className="text-[10px] font-semibold tracking-[0.32em] text-orange-300 sm:text-xs">
            Contact Us
          </span>

          <h2 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Have a Project?
            <br />
            <span className="bg-gradient-to-r from-purple-500 via-white to-orange-200 bg-clip-text text-transparent">
              Let&apos;s Talk.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            Tell me about your footage and your goals. I&apos;ll get back to you
            fast with the best way to move forward.
          </p>
        </motion.div>

        {/* Contact Container */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#111116]/95 p-6 shadow-[0_25px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9 lg:p-14 xl:p-16"
        >
          {/* Inner Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-purple-600/[0.06] blur-[110px]"
          />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            {/* Left: Contact Links */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col justify-center gap-5"
            >
              {contactLinks.map((item) => {
                const Icon = item.icon;

                const buttonContent = (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-300/20 bg-gradient-to-br from-purple-500/30 to-purple-700/20 text-purple-200 shadow-[0_0_25px_rgba(139,92,246,0.12)] transition-all duration-300 group-hover:border-purple-300/40 group-hover:from-purple-500/40 group-hover:to-purple-700/30">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>

                      <span className="text-sm font-semibold text-white/85 transition-colors duration-300 group-hover:text-white sm:text-base">
                        {item.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300"
                    />
                  </>
                );

                const commonClass =
                  "group flex min-h-[86px] items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.025] px-5 py-4 transition-all duration-300 sm:px-6";

                if (item.disabled) {
                  return (
                    <div
                      key={item.label}
                      aria-disabled="true"
                      title="Coming soon"
                      className={`${commonClass} cursor-not-allowed opacity-65`}
                    >
                      {buttonContent}
                    </div>
                  );
                }

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    whileHover={
                      reduceMotion ? undefined : { y: -3, x: 3 }
                    }
                    whileTap={
                      reduceMotion ? undefined : { scale: 0.985 }
                    }
                    transition={{
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    className={`${commonClass} hover:border-purple-400/40 hover:bg-purple-500/[0.06] hover:shadow-[0_8px_35px_rgba(139,92,246,0.08)]`}
                  >
                    {buttonContent}
                  </motion.a>
                );
              })}
            </motion.div>

            {/* Right: Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col"
            >
              {/* Full Name */}
              <label className="mb-5 block">
                <span className="mb-3 block text-sm font-medium text-white/65">
                  Full Name
                </span>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-[62px] w-full rounded-xl border border-white/[0.07] bg-white/[0.035] px-5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-purple-400/50 focus:bg-purple-500/[0.035] focus:ring-2 focus:ring-purple-500/10"
                />
              </label>

              {/* Email */}
              <label className="mb-5 block">
                <span className="mb-3 block text-sm font-medium text-white/65">
                  Email
                </span>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-[62px] w-full rounded-xl border border-white/[0.07] bg-white/[0.035] px-5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-purple-400/50 focus:bg-purple-500/[0.035] focus:ring-2 focus:ring-purple-500/10"
                />
              </label>

              {/* Message */}
              <label className="mb-6 block">
                <span className="mb-3 block text-sm font-medium text-white/65">
                  Message
                </span>

                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className="min-h-[145px] w-full resize-y rounded-xl border border-white/[0.07] bg-white/[0.035] px-5 py-4 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-purple-400/50 focus:bg-purple-500/[0.035] focus:ring-2 focus:ring-purple-500/10"
                />
              </label>

              {/* Error */}
              {error && (
                <p role="alert" className="mb-4 text-sm text-red-400">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <div className="flex justify-center pt-1">
                <motion.button
                  type="submit"
                  whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  className="group flex min-h-[58px] min-w-[210px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 px-8 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(139,92,246,0.2)] transition-all duration-300 hover:from-purple-500 hover:to-purple-400 hover:shadow-[0_10px_40px_rgba(139,92,246,0.32)]"
                >
                  Send Message
                  <Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </motion.button>
              </div>

              <p className="mt-5 text-center text-[11px] leading-5 text-white/30">
                Your default email application will open with your project
                details ready to send.
              </p>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
