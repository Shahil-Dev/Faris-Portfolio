
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import CompositionViewer from "./CompositionViewer";
import EditingToolbar from "./EditingToolbar";
import ProjectPanel from "./ProjectPanel";
import Timeline from "./Timeline";
import TransformPanel from "./TransformPanel";
import WorkspaceMenu from "./WorkspaceMenu";

gsap.registerPlugin(ScrollTrigger);

const SHOWREEL_SRC = "/media/showreel/showreel.mp4";
const WORKSPACE_SCALE = 0.8;
const WORKSPACE_HEIGHT = "115svh";

export default function HeroWorkspace() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const workspaceShellRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLDivElement>(null);
  const transformRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const viewerHeaderRef = useRef<HTMLDivElement>(null);
  const viewerFooterRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const shell = workspaceShellRef.current;
    const frame = frameRef.current;

    const menu = menuRef.current;
    const toolbar = toolbarRef.current;
    const project = projectRef.current;
    const transform = transformRef.current;
    const timeline = timelineRef.current;
    const footer = footerRef.current;

    const viewerHeader = viewerHeaderRef.current;
    const viewerFooter = viewerFooterRef.current;

    if (
      !section ||
      !stage ||
      !shell ||
      !frame ||
      !menu ||
      !toolbar ||
      !project ||
      !transform ||
      !timeline ||
      !footer ||
      !viewerHeader ||
      !viewerFooter
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        tablet: "(min-width: 640px) and (max-width: 1023px)",
        mobile: "(max-width: 639px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as {
          desktop: boolean;
          tablet: boolean;
          mobile: boolean;
          reduceMotion: boolean;
        };

        const { desktop, tablet, mobile, reduceMotion } = conditions;

        const panelWidths = desktop
          ? { toolbar: 48, project: 270, transform: 318 }
          : { toolbar: 0, project: 0, transform: 0 };

        const timelineHeight = desktop ? 280 : 250;
        const menuHeight = mobile ? 42 : 48;
        const stagePadding = desktop ? 20 : tablet ? 12 : 6;

        const elements = [
          menu,
          toolbar,
          project,
          transform,
          timeline,
          footer,
          viewerHeader,
          viewerFooter,
        ];

        // Initial workspace dimensions.
        gsap.set(shell, {
          height: "100svh",
          scale: 1,
          transformOrigin: "center center",
        });

        // Reduced motion: show the completed workspace.
        if (reduceMotion) {
          gsap.set(shell, {
            height: WORKSPACE_HEIGHT,
            scale: WORKSPACE_SCALE,
          });

          gsap.set(stage, { padding: stagePadding });

          gsap.set(frame, {
            borderRadius: 10,
            borderColor: "rgba(255,255,255,0.08)",
          });

          gsap.set(menu, {
            height: menuHeight,
            autoAlpha: 1,
          });

          gsap.set(toolbar, {
            width: panelWidths.toolbar,
            autoAlpha: panelWidths.toolbar ? 1 : 0,
          });

          gsap.set(project, {
            width: panelWidths.project,
            autoAlpha: panelWidths.project ? 1 : 0,
          });

          gsap.set(transform, {
            width: panelWidths.transform,
            autoAlpha: panelWidths.transform ? 1 : 0,
          });

          gsap.set(timeline, {
            height: timelineHeight,
            autoAlpha: 1,
          });

          gsap.set(footer, { autoAlpha: 1 });

          gsap.set(viewerHeader, {
            height: 40,
            autoAlpha: 1,
          });

          gsap.set(viewerFooter, {
            height: 32,
            autoAlpha: 1,
          });

          return () => {
            elements.forEach((el) =>
              gsap.set(el, { clearProps: "all" }),
            );

            gsap.set(stage, { clearProps: "padding" });
            gsap.set(frame, {
              clearProps: "borderRadius,borderColor",
            });
            gsap.set(shell, { clearProps: "transform,height" });
          };
        }

        // Fullscreen showreel initial state.
        gsap.set(stage, { padding: 0 });

        gsap.set(frame, {
          borderRadius: 0,
          borderColor: "rgba(255,255,255,0)",
        });

        gsap.set(menu, { height: 0, autoAlpha: 0 });
        gsap.set(toolbar, { width: 0, autoAlpha: 0 });
        gsap.set(project, { width: 0, autoAlpha: 0 });
        gsap.set(transform, { width: 0, autoAlpha: 0 });
        gsap.set(timeline, { height: 0, autoAlpha: 0 });
        gsap.set(footer, { autoAlpha: 0 });
        gsap.set(viewerHeader, { height: 0, autoAlpha: 0 });
        gsap.set(viewerFooter, { height: 0, autoAlpha: 0 });

        // Scroll-driven transition.
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.inOut",
          },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        // Workspace grows vertically and scales down.
        // Width remains unchanged from the previous design.
        tl.to(
          shell,
          {
            height: WORKSPACE_HEIGHT,
            scale: WORKSPACE_SCALE,
            duration: 1,
          },
          0,
        );

        // Stage padding.
        tl.to(
          stage,
          {
            padding: stagePadding,
            duration: 1,
          },
          0,
        );

        // Frame border.
        tl.to(
          frame,
          {
            borderRadius: 10,
            borderColor: "rgba(255,255,255,0.08)",
            duration: 0.85,
          },
          0.06,
        );

        // Application menu.
        tl.to(
          menu,
          {
            height: menuHeight,
            autoAlpha: 1,
            duration: 0.6,
          },
          0.14,
        );

        // Editing toolbar.
        if (panelWidths.toolbar > 0) {
          tl.to(
            toolbar,
            {
              width: panelWidths.toolbar,
              autoAlpha: 1,
              duration: 0.7,
            },
            0.2,
          );
        }

        // Project panel.
        if (panelWidths.project > 0) {
          tl.to(
            project,
            {
              width: panelWidths.project,
              autoAlpha: 1,
              duration: 0.75,
            },
            0.24,
          );
        }

        // Transform panel.
        if (panelWidths.transform > 0) {
          tl.to(
            transform,
            {
              width: panelWidths.transform,
              autoAlpha: 1,
              duration: 0.75,
            },
            0.24,
          );
        }

        // Composition viewer controls.
        tl.to(
          viewerHeader,
          {
            height: 40,
            autoAlpha: 1,
            duration: 0.5,
          },
          0.3,
        );

        tl.to(
          viewerFooter,
          {
            height: 32,
            autoAlpha: 1,
            duration: 0.5,
          },
          0.3,
        );

        // Expanded timeline.
        tl.to(
          timeline,
          {
            height: timelineHeight,
            autoAlpha: 1,
            duration: 0.75,
          },
          0.4,
        );

        // Workspace footer.
        tl.to(
          footer,
          {
            autoAlpha: 1,
            duration: 0.5,
          },
          0.55,
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();

          elements.forEach((el) =>
            gsap.set(el, { clearProps: "all" }),
          );

          gsap.set(stage, { clearProps: "padding" });

          gsap.set(frame, {
            clearProps: "borderRadius,borderColor",
          });

          gsap.set(shell, {
            clearProps: "transform,height",
          });
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[220vh] bg-[#09090d]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#09090d]"
      >
        {/* Ambient lighting */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-purple-900/[0.06] blur-[180px]" />

          <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-orange-900/[0.03] blur-[180px]" />
        </div>

        {/* Workspace shell */}
        <div
          ref={workspaceShellRef}
          className="relative mx-auto flex h-[100svh] w-full max-w-[1800px] flex-none flex-col"
        >
          {/* Editor frame */}
          <div
            ref={frameRef}
            className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden border border-transparent bg-[#101014] shadow-2xl shadow-black/50"
          >
            {/* Application menu */}
            <div
              ref={menuRef}
              className="shrink-0 overflow-hidden"
            >
              <WorkspaceMenu />
            </div>

            {/* Editor workspace */}
            <div className="flex min-h-0 flex-1 overflow-hidden">
              {/* Editing toolbar */}
              <div
                ref={toolbarRef}
                className="hidden h-full shrink-0 overflow-hidden lg:flex"
              >
                <EditingToolbar />
              </div>

              {/* Project panel */}
              <div
                ref={projectRef}
                className="hidden h-full shrink-0 overflow-hidden lg:flex"
              >
                <ProjectPanel />
              </div>

              {/* Composition viewer */}
              <CompositionViewer
                videoSrc={SHOWREEL_SRC}
                headerRef={viewerHeaderRef}
                footerRef={viewerFooterRef}
              />

              {/* Transform panel */}
              <div
                ref={transformRef}
                className="hidden h-full shrink-0 overflow-hidden lg:flex"
              >
                <TransformPanel />
              </div>
            </div>

            {/* Timeline */}
            <div
              ref={timelineRef}
              className="shrink-0 overflow-hidden"
            >
              <Timeline />
            </div>
          </div>

          {/* Workspace footer */}
          <div
            ref={footerRef}
            className="relative flex w-full shrink-0 items-center justify-between overflow-hidden px-1.5 pt-3 text-[10px] tracking-[0.15em] text-white/20"
          >
            <span>Creative Workspace</span>
            <span>Real Estate Film Production</span>
          </div>
        </div>
      </div>
    </section>
  );
}
