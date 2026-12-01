"use client";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ShortFilm {
  id: number;
  video: string;
  title: string;
  description: string;
  gradient: string;
  accent: string;
  scene?: string;
}

const shortFilms: ShortFilm[] = [
  {
    id: 1,
    video: "/media/Video/1.mp4",
    title: "",
    description: "",
    gradient: "from-[#6d3c8c] via-[#382044] to-[#15121c]",
    accent: "#c084fc",
  },
  {
    id: 2,
    video: "/media/Video/2.mp4",
    title: "",
    description: "",
    gradient: "from-[#9b542c] via-[#512b27] to-[#191218]",
    accent: "#fdba74",
  },
  {
    id: 3,
    video: "/media/Video/3.mp4", 
    title: "",
    description: "",
    gradient: "from-[#354d72] via-[#202c45] to-[#11131d]",
    accent: "#93c5fd",
  },
  {
    id: 4,
    video: "/media/Video/5.mp4", 
    title: "",
    description: "",
    gradient: "from-[#66513a] via-[#3b3029] to-[#17131a]",
    accent: "#fde68a",
  },
];

/* Shared easing — long expo-out. One curve, everywhere. */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Parent orchestrates the entrance; children inherit. This creates one
   breathing ensemble instead of four cards each on their own clock. */
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

/* Opacity + transform only — no filter:blur (that's the #1 AI-motion tell
   and it forces raster re-generation across four cards). */
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE },
  },
};

const eyebrowVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* One shared ambient float. Same curve, same distance — only the duration
   differs slightly, so the four cards feel related, not random. */
const floatVariants = (index: number): Variants => ({
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 6.5 + index * 0.4,
      repeat: Infinity,
      ease: "easeInOut",
      delay: index * 0.25,
    },
  },
});

function FilmCard({
  film,
  index,
  reducedMotion,
  isPlaying,
  onTogglePlay,
  onEnded,
}: {
  film: ShortFilm;
  index: number;
  reducedMotion: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onEnded: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseY, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });
  const springY = useSpring(mouseX, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });

  const rotateX = useTransform(springX, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !film.video) return;

    if (isPlaying) {
      video.play().catch(() => {
        onEnded();
      });
    } else {
      video.pause();
    }
  }, [isPlaying, film.video, onEnded]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const tiltStyle = reducedMotion
    ? undefined
    : { rotateX, rotateY, transformPerspective: 1000 };

  const label = film.title || `Short ${index + 1}`;

  return (
    <motion.article
      variants={cardVariants}
      className="group/card min-w-0 text-center"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full max-w-[330px]"
      >
        <motion.div
          style={tiltStyle}
          animate={reducedMotion ? undefined : floatVariants(index).animate}
          className="relative"
        >
          <div
            className={`relative flex aspect-[9/16] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-br ${film.gradient} shadow-[0_2px_8px_rgba(0,0,0,0.25),0_24px_60px_-12px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow] duration-500 group-hover/card:border-white/25 group-hover/card:shadow-[0_2px_8px_rgba(0,0,0,0.3),0_32px_80px_-12px_rgba(0,0,0,0.7)]`}
          >
            {film.video && (
              <video
                ref={videoRef}
                src={encodeURI(film.video)}
                playsInline
                preload="metadata"
                onEnded={onEnded}
                onClick={onTogglePlay}
                className="absolute inset-0 z-0 h-full w-full cursor-pointer object-cover"
              />
            )}

            {/* Single, calm atmosphere — fades out while video is playing */}
            <motion.div
              aria-hidden="true"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      scale: [1, 1.15, 1],
                      opacity: isPlaying ? 0 : [0.18, 0.32, 0.18],
                    }
              }
              transition={{
                duration: 9 + index * 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -right-1/4 top-[12%] h-[65%] w-[85%] rounded-full blur-3xl"
              style={{ backgroundColor: film.accent }}
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.12),transparent_55%)] transition-opacity duration-300 ${
                isPlaying ? "opacity-0" : "opacity-100"
              }`}
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20 transition-opacity duration-300 ${
                isPlaying ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Scene label */}
            {film.scene && (
              <div
                className={`pointer-events-none absolute left-4 right-4 top-[46%] z-10 flex -translate-y-1/2 flex-col items-center text-center transition-opacity duration-300 ${
                  isPlaying ? "opacity-0" : "opacity-100"
                }`}
              >
                <p
                  aria-hidden="true"
                  className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: film.accent }}
                >
                  {film.scene}
                </p>
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.55 + index * 0.1,
                    ease: EASE,
                  }}
                  className="mt-3 h-px w-9 origin-left bg-white/50"
                />
              </div>
            )}

            {/* Play / Pause button */}
            {film.video && (
              <div
                className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${
                  isPlaying
                    ? "opacity-0 group-hover/card:opacity-100 focus-within:opacity-100"
                    : "opacity-100"
                }`}
              >
                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={`${isPlaying ? "Pause" : "Play"} short film: ${label}`}
                  className="group/play pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-[0_0_30px_rgba(255,255,255,0.1)] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-500 hover:scale-[1.12] hover:border-white hover:bg-white hover:text-[#0a090d] focus-visible:scale-[1.12] focus-visible:border-white focus-visible:bg-white focus-visible:text-[#0a090d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a090d] active:scale-95 motion-reduce:transition-none motion-reduce:transform-none ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {isPlaying ? (
                    <Pause size={18} fill="currentColor" aria-hidden="true" />
                  ) : (
                    <Play
                      size={18}
                      fill="currentColor"
                      className="ml-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-white/30 opacity-0 transition-[transform,opacity] duration-700 group-hover/play:scale-150 group-hover/play:opacity-100 group-focus-visible/play:scale-150 group-focus-visible/play:opacity-100 motion-reduce:hidden ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </button>
              </div>
            )}

            {/* Light sweep — hover only, hidden while playing or under reduced motion */}
            {!reducedMotion && !isPlaying && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/3 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-[transform,opacity] duration-700 group-hover/card:translate-x-[450%] group-hover/card:opacity-100 motion-reduce:hidden ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Card information */}
      {(film.title || film.description) && (
        <div className="mx-auto mt-6 flex max-w-[330px] flex-col items-center text-center">
          {film.title && (
            <h3 className="text-[18px] font-medium leading-snug tracking-[-0.015em] text-white transition-colors duration-300 group-hover/card:text-purple-200">
              {film.title}
            </h3>
          )}
          {film.description && (
            <p className="mt-3 text-[13px] leading-[1.8] text-white/55">
              {film.description}
            </p>
          )}
        </div>
      )}
    </motion.article>
  );
}

export default function ShortFormSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  return (
    <section
      id="short-form"
      aria-labelledby="short-form-heading"
      className="relative isolate overflow-hidden bg-[#0a090d] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Ambient lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 80, -25, 0],
                  y: [0, 45, -30, 0],
                  scale: [1, 1.18, 0.92, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/[0.09] blur-[120px]"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -65, 25, 0],
                  y: [0, -45, 30, 0],
                  scale: [1, 0.9, 1.15, 1],
                }
          }
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/[0.07] blur-[120px]"
        />
      </div>

      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={eyebrowVariants}
          className="mb-5 flex items-center justify-center gap-3"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-orange-300/90 sm:text-xs">
            Short Form
          </span>
        </motion.div>

        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="mb-14 flex flex-col items-center text-center md:mb-20"
        >
          <motion.h2
            id="short-form-heading"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.85, ease: EASE },
              },
            }}
            className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            Every Second{" "}
            <span className="bg-gradient-to-r from-purple-400 via-white to-orange-200 bg-clip-text text-transparent">
              Counts.
            </span>
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: EASE },
              },
            }}
            className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base"
          >
            I create high-energy vertical videos for TikTok, Reels, and Shorts,
            designed to grab attention from the first second and keep viewers
            watching till the end.
          </motion.p>
        </motion.div>

        {/* Video cards */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={gridVariants}
          className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10"
        >
          {shortFilms.map((film, index) => (
            <FilmCard
              key={film.id}
              film={film}
              index={index}
              reducedMotion={shouldReduceMotion}
              isPlaying={playingIndex === index}
              onTogglePlay={() =>
                setPlayingIndex((prev) => (prev === index ? null : index))
              }
              onEnded={() =>
                setPlayingIndex((prev) => (prev === index ? null : prev))
              }
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}