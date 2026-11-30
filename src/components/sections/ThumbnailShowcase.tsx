"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import FlexCarousel from "./FlexCarousel";

const thumbnailItems = [
  {
    src: "media/thumbnails/thumbnail-01.jpg",
    alt: "Real estate thumbnail design 01",
    title: "Property Showcase 01",
  },
  {
    src: "media/thumbnails/thumbnail-02.jpg",
    alt: "Real estate thumbnail design 02",
    title: "Property Showcase 02",
  },
  {
    src: "media/thumbnails/thumbnail-03.jpg",
    alt: "Real estate thumbnail design 03",
    title: "Property Showcase 03",
  },
  {
    src: "media/thumbnails/thumbnail-04.jpg",
    alt: "Real estate thumbnail design 04",
    title: "Property Showcase 04",
  },
  {
    src: "media/thumbnails/thumbnail-05.jpg",
    alt: "Real estate thumbnail design 05",
    title: "Property Showcase 05",
  },
  {
    src: "media/thumbnails/thumbnail-06.jpg",
    alt: "Real estate thumbnail design 06",
    title: "Property Showcase 06",
  },
  {
    src: "media/thumbnails/thumbnail-07.jpg",
    alt: "Real estate thumbnail design 07",
    title: "Property Showcase 07",
  },
  {
    src: "media/thumbnails/thumbnail-08.jpg",
    alt: "Real estate thumbnail design 08",
    title: "Property Showcase 08",
  },
];

/* One shared easing. Long expo-out — things settle, they don't stop. */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Heading entrance — orchestrates eyebrow, title, and paragraph together
   instead of hard-coded per-element delays. */
const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const eyebrowVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const titleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export default function ThumbnailShowcase() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="thumbnails"
      aria-labelledby="thumbnails-heading"
      className="relative isolate overflow-hidden bg-[#08080b] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Ambient background — quieter, cheaper blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 55, -20, 0],
                  y: [0, 38, -18, 0],
                  scale: [1, 1.15, 0.94, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/[0.10] blur-[120px]"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -48, 22, 0],
                  y: [0, -30, 18, 0],
                  scale: [1, 0.92, 1.12, 1],
                }
          }
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/[0.07] blur-[120px]"
        />
      </div>

      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={headingVariants}
          className="mb-12 flex flex-col items-center text-center sm:mb-16 lg:mb-20"
        >
          {/* Eyebrow */}
          <motion.div
            variants={eyebrowVariants}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-10 bg-orange-400/70" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-orange-300/90 sm:text-xs">
              Thumbnail Showcase
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-orange-400/70" />
          </motion.div>

          {/* One heading, gradient accent inline on the second word */}
          <motion.h2
            id="thumbnails-heading"
            variants={titleVariants}
            className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl"
          >
            First Impressions{" "}
            <span className="bg-gradient-to-r from-purple-300 via-white to-orange-200 bg-clip-text text-transparent">
              Matter.
            </span>
          </motion.h2>

          <motion.p
            variants={paragraphVariants}
            className="mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base"
          >
            Bold visual compositions crafted to make every property stand out.
            Explore a collection of thumbnail designs created to capture
            attention.
          </motion.p>
        </motion.div>

        {/* Interactive WebGL carousel.
            Wrapper is deliberately "transparent" to the compositor — no
            transform, no filter, no will-change. A parent transform on a
            WebGL canvas forces a full re-composite per frame. */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          role="region"
          aria-label="Thumbnail carousel"
          className="relative mx-auto w-full"
        >
          {/* Stage edges — hairline gradient fades, no blur */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />

          <div className="relative h-[340px] overflow-hidden sm:h-[430px] lg:h-[540px]">
            <FlexCarousel
              items={thumbnailItems}
              preset="liquid"
              intro="rise"
              cardHeight={0.5}
              gap={12}
              squeeze={0.2}
              focusOnClick
              captions
              fit="natural"
              radius={0}
              lensWidth={0.74}
              lensHeight={1.18}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay={false}
              interval={4}
              captureWheel={false}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
        </motion.div>

        {/* Bottom hint — legible, hierarchy intact, actionable verbs emphasized */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="mt-8 flex items-center justify-center gap-3 text-center"
        >
          <span aria-hidden="true" className="h-px w-6 bg-white/15" />
          <p className="text-[11px] font-medium tracking-[0.2em] text-white/45 sm:text-xs">
            <span className="font-semibold text-white/65">Drag</span> to
            browse{" "}
            <span aria-hidden="true" className="mx-1 text-white/25">
              ·
            </span>{" "}
            <span className="font-semibold text-white/65">Click</span> a card
            to focus
          </p>
          <span aria-hidden="true" className="h-px w-6 bg-white/15" />
        </motion.div>
      </div>
    </section>
  );
}