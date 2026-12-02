
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  video: string;
  thumbnail: string;
};

const projects: Project[] = [
  {
    number: "",
    title: "",
    category: "",
    description: "",
    video: "/media/Video/1 (1).mov",
    thumbnail: "/media/Video/1-Cover.jpg",
  },
  {
    number: "",
    title: "",
    category: "",
    description: "",
    video: "/media/Video/2.mov",
    thumbnail: "/media/Video/2-Cover.jpg",
  },
  {
    number: "",
    title: "",
    category: "",
    description: "",
    video: "/media/Video/3.mov",
    thumbnail: "/media/Video/3-Cover.jpg",
  },
  {
    number: "",
    title: "",
    category: "",
    description: "",
    video: "/media/Video/4.mov",
    thumbnail: "/media/Video/4-Cover.jpg",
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
            Long-form Form
          </span>
            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Stories Worth {" "}
              <span className="bg-gradient-to-r from-purple-400 via-white to-orange-200 bg-clip-text text-transparent">Watching.</span>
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
                key={project.video}
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion ? undefined : { y: -5 }
                }
                className="group min-w-0"
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#17131f] transition-colors duration-500 group-hover:border-purple-400/50">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/20" />

                  {/* Light Sweep */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-10 -left-1/2 z-[1] w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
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

                  {/* Project Number */}
                  <span className="absolute left-5 top-5 z-[2] font-mono text-[11px] tracking-wider text-white/75">
                    {project.number}
                  </span>

                  {/* Play Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Play ${project.title}`}
                    className="absolute inset-0 z-[3] flex items-center justify-center"
                  >
                    <motion.span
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
                      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/[0.12] text-white shadow-[0_0_30px_rgba(139,92,246,0.2)] backdrop-blur-xl transition-all duration-300 group-hover:border-purple-300/70 group-hover:bg-purple-500/30 group-hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]"
                    >
                      <Play
                        size={20}
                        fill="currentColor"
                        className="ml-1"
                      />
                    </motion.span>
                  </button>

                  {/* Bottom Label */}
                  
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
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${selectedProject.title}`}
        >
          <motion.div
            initial={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl"
          >
            {/* Player Header */}
            <div className="mx-auto mb-4 flex w-full max-w-4xl items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300">
                  {selectedProject.category}
                </p>

                <h3 className="mt-1 text-lg font-medium text-white sm:text-xl">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close video player"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all duration-300 hover:border-purple-400/60 hover:bg-purple-500/20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Smaller Centered Video Player */}
            <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_20px_100px_rgba(139,92,246,0.12)]">
              <video
                key={selectedProject.video}
                src={selectedProject.video}
                poster={selectedProject.thumbnail}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="block h-auto max-h-[70vh] w-full object-cover"
              />
            </div>

          
          </motion.div>
        </div>
      )}
    </>
  );
}
