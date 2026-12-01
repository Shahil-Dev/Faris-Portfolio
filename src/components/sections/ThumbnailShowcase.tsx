
"use client";

import { motion, useReducedMotion } from "motion/react";
import CircularCarousel from "./CircularCarousel";

const thumbnailItems = [
  {
    src: "/media/thumbnails/thumbnail-01.jpg",
    alt: "Real estate video thumbnail design 01",
    title: "Thumbnail 01",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-02.jpg",
    alt: "Real estate video thumbnail design 02",
    title: "Thumbnail 02",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-03.jpg",
    alt: "Real estate video thumbnail design 03",
    title: "Thumbnail 03",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-04.jpg",
    alt: "Real estate video thumbnail design 04",
    title: "Thumbnail 04",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-05.jpg",
    alt: "Real estate video thumbnail design 05",
    title: "Thumbnail 05",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-06.jpg",
    alt: "Real estate video thumbnail design 06",
    title: "Thumbnail 06",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-07.jpg",
    alt: "Real estate video thumbnail design 07",
    title: "Thumbnail 07",
    subtitle: "Real Estate Visual",
  },
  {
    src: "/media/thumbnails/thumbnail-08.jpg",
    alt: "Real estate video thumbnail design 08",
    title: "Thumbnail 08",
    subtitle: "Real Estate Visual",
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ThumbnailShowcase() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="thumbnails"
      aria-labelledby="thumbnails-heading"
      className="relative isolate overflow-hidden bg-[#08080b] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[42%] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-purple-600/[0.12] blur-[160px]" />

        <div className="absolute -left-40 top-1/2 h-80 w-80 rounded-full bg-purple-700/[0.08] blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/[0.07] blur-[140px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,65,180,0.055),transparent_65%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,11,0.1),transparent_25%,transparent_75%,rgba(8,8,11,0.4))]" />
      </div>

      <div className="mx-auto max-w-[1500px]">
        {/* Section heading */}
        <motion.div
          variants={reveal}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 flex flex-col items-center text-center sm:mb-16"
        >
          {/* Eyebrow */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="text-[10px] font-semibold tracking-[0.32em] text-orange-300 sm:text-xs">
              THUMBNAIL SHOWCASE
            </span>
          </div>

          {/* Heading */}
          <div className="overflow-hidden">
            <motion.h2
              id="thumbnails-heading"
              variants={titleVariants}
              className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl"
            >
              First Impressions{" "}
              <span className="bg-gradient-to-r from-purple-400 via-white to-orange-200 bg-clip-text text-transparent">
                Matter.
              </span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/45 sm:text-base"
          >
            Every thumbnail has a purpose. Explore a collection of visual
            concepts designed to capture attention and make every property
            stand out.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full"
        >
          {/* Carousel stage */}
          <div className="relative h-[440px] w-full sm:h-[540px] lg:h-[640px]">
            <CircularCarousel
              items={thumbnailItems}
              preset="orbit"
              intro="rise"
              cardWidth={400}
              aspectRatio={16 / 9}
              gap={24}
              tilt={-8}
              perspective={2200}
              autoplay="drift"
              speed={8}
              interval={4}
              direction="left"
              draggable
              momentum={0.55}
              snap
              pauseOnHover
              focusOnClick
              parallax={0.12}
              stretch={0.15}
              depthFade={0.28}
              innerShade={0.25}
              captions={false}
              fadeColor="#08080b"
              cornerRadius={14}
              className="h-full w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
