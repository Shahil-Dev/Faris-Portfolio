"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  gradient: string;
  thumbnail: string;
  video: string;
};

const projects: Project[] = [
  {
    number: "",
    category: "",
    title: "",
    description: "",
    gradient:
      "radial-gradient(ellipse at 65% 25%, rgba(139,92,246,0.35), transparent 48%), linear-gradient(135deg, #21172d, #101015 65%, #2a1712)",
    thumbnail: "/media/Video/1-Cover.jpg",
    video:
      "https://www.youtube-nocookie.com/embed/mKn5_Tud8hw?autoplay=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&cc_load_policy=0",
  },
  {
    number: "",
    category: "",
    title: "",
    description: "",
    gradient:
      "radial-gradient(ellipse at 30% 35%, rgba(255,118,40,0.24), transparent 48%), linear-gradient(135deg, #261b18, #111116 65%, #21152b)",
    thumbnail: "/media/Video/2-Cover.jpg",
    video:
      "https://www.youtube-nocookie.com/embed/Vx317GSFKyE?autoplay=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&cc_load_policy=0",
  },
  {
    number: "",
    category: "",
    title: "",
    description: "",
    gradient:
      "radial-gradient(ellipse at 70% 30%, rgba(139,92,246,0.3), transparent 48%), linear-gradient(135deg, #17152b, #101015 65%, #252019)",
    thumbnail: "/media/Video/3-Cover.jpg",
    video:
      "https://www.youtube-nocookie.com/embed/IzuGkHcBMV0?autoplay=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&cc_load_policy=0",
  },
  {
    number: "",
    category: "",
    title: "",
    description: "",
    gradient:
      "radial-gradient(ellipse at 40% 25%, rgba(255,118,40,0.22), transparent 48%), linear-gradient(135deg, #291b19, #111116 65%, #1d1629)",
    thumbnail: "/media/Video/4-Cover.jpg",
    video:
      "https://www.youtube-nocookie.com/embed/QYsPpoBjAhc?autoplay=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&cc_load_policy=0",
  },
];

export default function LongFormSection() {
  const reduceMotion = useReducedMotion();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const reveal = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 };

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
          animate={reduceMotion ? undefined : { x: [0, 35, 0], y: [0, 25, 0] }}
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
            reduceMotion ? undefined : { x: [0, -30, 0], y: [0, -20, 0] }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative mx-auto max-w-[1440px]">
          {/* Section Heading */}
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
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-orange-300/90 sm:text-xs">
              Long Form
            </span>

            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Stories Worth{" "}
              <span className="bg-gradient-to-r from-purple-400 via-white to-orange-200 bg-clip-text text-transparent">
                Videos.
              </span>
            </h2>

            <p className="mx-auto max-w-lg pt-6 text-center text-sm leading-6 text-white/50 sm:text-base">
              Cinematic property films shaped through refined editing and visual
              storytelling.
            </p>
          </motion.div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:gap-x-9 lg:gap-y-14">
            {projects.map((project, index) => (
              <motion.article
                key={project.video}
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
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Play ${project.title}`}
                  className="relative block aspect-video w-full overflow-hidden rounded-xl border border-white/10 text-left transition-colors duration-500 group-hover:border-purple-400/50"
                  style={{ background: project.gradient }}
                >
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />

                  {/* Play Button */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-purple-300/60 group-hover:bg-purple-500/30">
                      <Play size={19} fill="currentColor" className="ml-0.5" />
                    </span>
                  </span>

                  <span className="absolute left-5 top-5 font-mono text-[11px] tracking-wider text-white/80">
                    {project.number}
                  </span>
                </button>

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

                  <div className="mt-5 h-px w-full bg-white/10 transition-colors duration-300 group-hover:bg-purple-400/60" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-purple-300">
                  {selectedProject.category}
                </p>
                <h3 className="mt-1 text-lg font-medium text-white sm:text-xl">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close video"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-purple-400 hover:bg-purple-500/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
              <iframe
                key={selectedProject.video}
                src={selectedProject.video}
                title={selectedProject.title}
                className="h-full w-full pointer-events-none"
                style={{ border: 0 }}
                allow="autoplay; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                tabIndex={-1}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
