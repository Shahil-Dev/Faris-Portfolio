
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";

const projects = [
  {
    gradient:
      "radial-gradient(ellipse at 65% 25%, rgba(139,92,246,0.35), transparent 48%), linear-gradient(135deg, #21172d, #101015 65%, #2a1712)",
  },
  {

    gradient:
      "radial-gradient(ellipse at 30% 35%, rgba(255,118,40,0.24), transparent 48%), linear-gradient(135deg, #261b18, #111116 65%, #21152b)",
  },
  {

    gradient:
      "radial-gradient(ellipse at 70% 30%, rgba(139,92,246,0.3), transparent 48%), linear-gradient(135deg, #17152b, #101015 65%, #252019)",
  },
  {
    gradient:
      "radial-gradient(ellipse at 40% 25%, rgba(255,118,40,0.22), transparent 48%), linear-gradient(135deg, #291b19, #111116 65%, #1d1629)",
  },
];

export default function LongFormSection() {
  const reduceMotion = useReducedMotion();

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const reveal = reduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 30 };

  // Close player with Escape key
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <>
      <section
        id="long-form"
        className="relative overflow-hidden bg-[#09090d] px-5 py-20 text-white sm:px-8 lg:px-16 lg:py-28"
      >
        {/* Ambient Lighting */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/[0.07] blur-[130px]"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 35, 0], y: [0, 25, 0] }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/[0.05] blur-[130px]"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, -30, 0], y: [0, -20, 0] }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Centered Section Heading */}
        <motion.div
  initial={reveal}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.25 }}
  transition={{
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="mb-12 flex flex-col items-center text-center md:mb-16"
>
  <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
    Long-form{" "}
    <span className="text-purple-400">Videos.</span>
  </h2>

            <p className="mx-auto max-w-lg pt-6 text-center text-sm leading-6 text-white/50 sm:text-base">
              Cinematic property films shaped through refined
              editing and visual storytelling.
            </p>
          </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:gap-x-9 lg:gap-y-14">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: reduceMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="group min-w-0"
            >
              {/* Video Preview */}
              <div
                className="relative aspect-video overflow-hidden rounded-xl border border-white/10 transition-colors duration-500 group-hover:border-purple-400/50"
                style={{ background: project.gradient }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/[0.03]"
                  whileHover={
                    reduceMotion ? undefined : { scale: 1.04 }
                  }
                  transition={{ duration: 0.8 }}
                />

                {/* Light Sweep */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-10 -left-1/2 z-[1] w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
                  initial={{ x: 0, opacity: 0 }}
                  whileInView={
                    reduceMotion
                      ? undefined
                      : { x: "430%", opacity: [0, 1, 0] }
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.5,
                    delay: 0.3 + index * 0.12,
                    ease: "easeInOut",
                  }}
                />

                {/* Play Button */}
                <div className="absolute inset-0 z-[2] flex items-center justify-center">
                  <motion.div
                    whileHover={
                      reduceMotion ? undefined : { scale: 1.12 }
                    }
                    whileTap={
                      reduceMotion ? undefined : { scale: 0.94 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 18,
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white shadow-[0_0_25px_rgba(139,92,246,0.12)] backdrop-blur-md transition-all duration-300 group-hover:border-purple-300/60 group-hover:bg-purple-500/20 group-hover:shadow-[0_0_35px_rgba(139,92,246,0.3)]"
                  >
                    <Play
                      size={17}
                      fill="currentColor"
                      className="ml-0.5"
                    />
                  </motion.div>
                </div>

                {/* Project Number */}
                <span className="absolute left-5 top-5 z-[3] font-mono text-[11px] tracking-wider text-white/65">
                  {project.number}
                </span>
              </div>

                {/* Project Details */}
                <div className="pt-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300">
                    {project.category}
                  </span>

                  <h3 className="mt-2 max-w-xl font-heading text-lg font-medium leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-purple-200 sm:text-xl">
                    {project.title}
                  </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
                  {project.description}
                </p>

                <motion.div
                  className="mt-5 h-px w-full origin-left bg-white/10"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          scaleX: 1,
                          backgroundColor: "rgba(167,139,250,0.65)",
                        }
                  }
                  transition={{ duration: 0.35 }}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
