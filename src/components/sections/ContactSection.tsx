"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, Send, MessageCircle } from "lucide-react";
const services = [
  "Long-form Video Editing",
  "Short-form Video Editing",
  "Thumbnail Design",
  "Other / Not Sure Yet",
];

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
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

    const subject = encodeURIComponent(
      `Project Inquiry${service ? ` — ${service}` : ""}`,
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service || "Not specified"}\n\nProject Details:\n${message}`,
    );

    // Replace with the real email address.
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#09090d] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-purple-700/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-orange-500/[0.07] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-orange-400" />
            <span className="text-[10px] font-semibold tracking-[0.32em] text-orange-300">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Let&apos;s create
            <br />
            something <span className="text-purple-400">remarkable.</span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-7 text-white/45 sm:text-base">
            Have a property, a vision, or a project in mind? Let&apos;s talk
            about how thoughtful editing can bring it to life.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Contact information */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-white/35">
              CONTACT INFORMATION
            </span>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/[0.08] text-purple-300">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-white/35">Email</p>
                <p className="mt-1 text-sm text-white/80">
                  YOUR_EMAIL@example.com
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-xs font-bold tracking-wider text-white/60 transition-all hover:border-purple-400/40 hover:bg-purple-400/10 hover:text-white"
              >
                IG
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-xs font-bold tracking-wider text-white/60 transition-all hover:border-purple-400/40 hover:bg-purple-400/10 hover:text-white"
              >
                in
              </a>
            </div>

            <div className="mt-auto hidden pt-16 lg:block">
              <div className="flex items-center gap-3 text-white/30">
                <MessageCircle size={17} />
                <span className="text-xs tracking-wide">
                  Open to creative collaborations
                </span>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="rounded-2xl border border-white/10 bg-[#111116] p-6 sm:p-9"
          >
            <div className="mb-9">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-purple-300">
                PROJECT INQUIRY
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                Tell me about your project.
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-3 block text-xs text-white/55">
                  Your Name *
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-white/20 focus:border-purple-400/60"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-xs text-white/55">
                  Email Address *
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-white/20 focus:border-purple-400/60"
                />
              </label>
            </div>

            <label className="mt-6 block">
              <span className="mb-3 block text-xs text-white/55">
                Service Interested In
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#18181f] px-4 py-4 text-sm text-white/70 outline-none transition-colors focus:border-purple-400/60"
              >
                <option value="">Select a service</option>
                {services.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-6 block">
              <span className="mb-3 block text-xs text-white/55">
                Tell me about your project *
              </span>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your ideas, goals, and project details..."
                className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.035] px-4 py-4 text-sm leading-6 text-white outline-none transition-colors placeholder:text-white/20 focus:border-purple-400/60"
              />
            </label>

            {error && (
              <p role="alert" className="mt-5 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="group mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-purple-500 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-400 hover:shadow-[0_0_35px_rgba(139,92,246,0.25)]"
            >
              Prepare Email
              <Send
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <p className="mt-4 text-center text-[11px] leading-5 text-white/30">
              Your default email application will open with your project details
              ready to send.
            </p>
          </motion.form>
        </div>

        {/* Footer */}
       
      </div>
    </section>
  );
}
