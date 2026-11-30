"use client";

import { useRef, useState, useCallback, type RefObject } from "react";
import {
  Maximize2,
  Monitor,
  ChevronDown,
  Volume2,
  VolumeX,
} from "lucide-react";

type CompositionViewerProps = {
  videoSrc: string;
  headerRef: RefObject<HTMLDivElement | null>;
  footerRef: RefObject<HTMLDivElement | null>;
};

export default function CompositionViewer({
  videoSrc,
  headerRef,
  footerRef,
}: CompositionViewerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    if (video.paused) {
      video.play().catch(() => {});
    }
  }, []);

  const openFullscreen = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      video.requestFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#0b0b10]">
      {/* ── Composition Header ── */}
      <div
        ref={headerRef}
        className="flex h-0 shrink-0 items-center justify-between overflow-hidden border-b border-white/[0.06] px-3"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Monitor size={12} className="shrink-0 text-white/30" />

          <span className="truncate text-[10px] tracking-wide text-white/50">
            Composition: Main_Showreel
          </span>

          <ChevronDown size={11} className="shrink-0 text-white/20" />
        </div>

        <div className="flex shrink-0 items-center gap-3 text-white/30">
          <span className="hidden text-[9px] tracking-wider sm:inline">
            FIT: 50%
          </span>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Unmute showreel" : "Mute showreel"}
            aria-pressed={!muted}
            title={muted ? "Sound on" : "Sound off"}
            className="transition-colors duration-200 hover:text-white/60"
          >
            {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>

          <button
            type="button"
            onClick={openFullscreen}
            aria-label="View showreel fullscreen"
            title="Fullscreen"
            className="transition-colors duration-200 hover:text-white/60"
          >
            <Maximize2 size={12} />
          </button>
        </div>
      </div>

      {/* ── Showreel Player ── */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          className="h-full w-full object-contain"
        />

        {/* Soft vignette — avoids heavy overlays on the showreel */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/[0.06]"
          aria-hidden="true"
        />

        {/* Sound control — compact, stays out of the way */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={
            muted ? "Turn showreel sound on" : "Turn showreel sound off"
          }
          aria-pressed={!muted}
          className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/50 px-3.5 py-2 text-[10px] font-medium tracking-[0.1em] text-white/70 transition-all duration-250 hover:border-white/[0.22] hover:text-white/90"
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          <span>{muted ? "Sound Off" : "Sound On"}</span>
        </button>

        {/* Video metadata — quiet, informational */}
        <div
          className="pointer-events-none absolute bottom-3.5 left-4 z-10 text-[9px] tracking-[0.08em] text-white/25"
          aria-hidden="true"
        >
          1920 × 1080 · 16:9
        </div>

        <div
          className="pointer-events-none absolute bottom-3.5 right-4 z-10 text-[9px] tracking-[0.08em] text-white/25"
          aria-hidden="true"
        >
          LIVE PREVIEW
        </div>
      </div>

      {/* ── Composition Footer ── */}
      <div
        ref={footerRef}
        className="flex h-0 shrink-0 items-center justify-between overflow-hidden border-t border-white/[0.06] px-3 text-[9px] tracking-wide text-white/25"
      >
        <span>Active Camera: Main Composition</span>
        <span>Full Resolution</span>
      </div>
    </main>
  );
}