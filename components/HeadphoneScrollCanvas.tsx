"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";

const TOTAL_FRAMES = 121;

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${num}.jpg`;
}

/**
 * Maps normalized scroll progress [0..1] to frame index [0..120].
 * 0.00 - 0.12: Hero beauty shot (subtle motion 0 -> 8)
 * 0.12 - 0.72: Exploding disassembly (8 -> 120)
 * 0.72 - 0.84: Peak exploded view linger (120 -> 108)
 * 0.84 - 1.00: Graceful reassembly back to hero pose (108 -> 0)
 */
function progressToFrameIndex(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  let frame = 0;
  if (clamped <= 0.12) {
    frame = (clamped / 0.12) * 8;
  } else if (clamped <= 0.72) {
    frame = 8 + ((clamped - 0.12) / 0.6) * 112;
  } else if (clamped <= 0.84) {
    frame = 120 - ((clamped - 0.72) / 0.12) * 12;
  } else {
    frame = 108 * (1 - (clamped - 0.84) / 0.16);
  }
  return Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frame)));
}

interface StoryBeatProps {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  children: React.ReactNode;
  className?: string;
  slideX?: number;
  slideY?: number;
}

function StoryBeat({
  progress,
  range,
  children,
  className = "",
  slideX = 0,
  slideY = 18,
}: StoryBeatProps) {
  const [inStart, inEnd, outStart, outEnd] = range;
  const opacity = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    inStart === 0 ? [1, 1, 1, 0] : outEnd === 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );
  const x = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    inStart === 0
      ? [0, 0, 0, -slideX]
      : outEnd === 1
      ? [slideX, 0, 0, 0]
      : [slideX, 0, 0, -slideX * 0.5]
  );
  const y = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    inStart === 0
      ? [0, 0, 0, -slideY]
      : outEnd === 1
      ? [slideY, 0, 0, 0]
      : [slideY, 0, 0, -slideY * 0.6]
  );
  const pointerEvents = useTransform(opacity, (v) =>
    v > 0.25 ? "auto" : "none"
  );

  return (
    <motion.div
      style={{ opacity, x, y, pointerEvents }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HeadphoneScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.0005,
  });

  // Subtle ambient glow intensity driven by explosion progress
  const glowOpacity = useTransform(
    smoothProgress,
    [0, 0.45, 0.75, 1],
    [0.35, 0.65, 0.75, 0.4]
  );

  // Draw a specific frame onto the high-DPI canvas, centered & aspect-fitted
  const drawFrame = (frameIndex: number, progressValue = 0) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fallback to nearest loaded frame if the exact frame is still loading
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Fill with seamless #050505 void
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    // Compute contain-fit dimensions leaving breathing room for editorial copy
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewRatio = width / height;

    let drawW: number;
    let drawH: number;

    if (viewRatio > imgRatio) {
      drawH = height * 0.84;
      drawW = drawH * imgRatio;
    } else {
      drawW = width * (width < 768 ? 0.92 : 0.88);
      drawH = drawW / imgRatio;
    }

    // Subtle horizontal counter-shift on desktop so text & headphones sit side-by-side
    let shiftX = 0;
    if (width >= 768) {
      if (progressValue > 0.14 && progressValue < 0.41) {
        // Beat 2 (left text) -> nudge product slightly right
        const t = Math.sin(Math.min(1, Math.max(0, (progressValue - 0.14) / 0.27)) * Math.PI);
        shiftX = width * 0.11 * t;
      } else if (progressValue >= 0.41 && progressValue < 0.66) {
        // Beat 3 (right text) -> nudge product slightly left
        const t = Math.sin(Math.min(1, Math.max(0, (progressValue - 0.41) / 0.25)) * Math.PI);
        shiftX = -width * 0.11 * t;
      } else if (progressValue >= 0.66 && progressValue < 0.86) {
        // Beat 4 (left text) -> nudge product slightly right
        const t = Math.sin(Math.min(1, Math.max(0, (progressValue - 0.66) / 0.20)) * Math.PI);
        shiftX = width * 0.11 * t;
      }
    }

    // On mobile, nudge headphones slightly upward during story beats so bottom copy stays legible
    const shiftY = width < 768 && progressValue > 0.12 && progressValue < 0.86 ? -height * 0.1 : 0;

    const drawX = (width - drawW) / 2 + shiftX;
    const drawY = (height - drawH) / 2 + shiftY;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // Feather outer edges into #050505 so frame borders are 100% invisible
    const centerX = width / 2 + shiftX;
    const edgeFade = ctx.createRadialGradient(
      centerX,
      height / 2,
      Math.min(drawW, drawH) * 0.34,
      centerX,
      height / 2,
      Math.max(drawW, drawH) * 0.62
    );
    edgeFade.addColorStop(0, "rgba(5, 5, 5, 0)");
    edgeFade.addColorStop(0.75, "rgba(5, 5, 5, 0.35)");
    edgeFade.addColorStop(1, "rgba(5, 5, 5, 1)");
    ctx.fillStyle = edgeFade;
    ctx.fillRect(0, 0, width, height);

    ctx.restore();
  };

  // Lazy background frame preloading without blocking initial render
  useEffect(() => {
    let isMounted = true;

    const loadFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (!isMounted || imagesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getFramePath(idx);
        img.onload = () => {
          if (!isMounted) {
            resolve();
            return;
          }
          imagesRef.current[idx] = img;
          if (idx === 0 || idx === currentFrameRef.current) {
            drawFrame(currentFrameRef.current, smoothProgress.get());
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const preloadInBackground = async () => {
      // Load hero frame immediately
      await loadFrame(0);
      if (!isMounted || prefersReducedMotion) return;

      const isMobile = window.innerWidth < 768;
      // On mobile, load every 2nd frame first for instant scrubbing without memory spikes, then fill gaps
      const keyFrames = [30, 60, 90, 120];
      await Promise.all(keyFrames.map((idx) => loadFrame(idx)));

      const order: number[] = [];
      const step = isMobile ? 2 : 1;
      for (let i = 1; i < TOTAL_FRAMES; i += step) {
        if (!keyFrames.includes(i)) order.push(i);
      }
      if (isMobile) {
        for (let i = 2; i < TOTAL_FRAMES; i += 2) {
          if (!keyFrames.includes(i)) order.push(i);
        }
      }

      const batchSize = isMobile ? 3 : 6;
      for (let i = 0; i < order.length; i += batchSize) {
        if (!isMounted) break;
        const batch = order.slice(i, i + batchSize);
        await Promise.all(batch.map((idx) => loadFrame(idx)));
      }
    };

    preloadInBackground();

    return () => {
      isMounted = false;
    };
  }, [prefersReducedMotion]);

  // Sync canvas rendering with smooth scroll progress
  useEffect(() => {
    if (prefersReducedMotion) {
      drawFrame(0, 0);
      return;
    }

    const unsubscribe = smoothProgress.on("change", (latest) => {
      const nextFrame = progressToFrameIndex(latest);
      currentFrameRef.current = nextFrame;
      requestAnimationFrame(() => drawFrame(nextFrame, latest));
    });

    const handleResize = () => {
      requestAnimationFrame(() =>
        drawFrame(currentFrameRef.current, smoothProgress.get())
      );
    };

    window.addEventListener("resize", handleResize);
    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [smoothProgress, prefersReducedMotion]);

  const scrollToSpecs = () => {
    const el = document.getElementById("specs");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBuy = () => {
    const el = document.getElementById("buy");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="scrollytelling"
      ref={containerRef}
      className="relative h-[360svh] md:h-[460vh] w-full bg-[#050505]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-[#050505]">
        {/* Subtle Sony deep blue radial ambient glow behind product */}
        <motion.div
          style={{ opacity: glowOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(5,14,42,0.75)_0%,rgba(5,5,5,0)_75%)]"
        />

        {/* Ultra-subtle architectural grid hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage:
              "radial-gradient(circle at 50% 50%, black 15%, transparent 72%)",
          }}
        />

        {/* 121-frame Hardware-Accelerated HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="h-full w-full block"
        />

        {/* ============================================================
            BEAT 1: HERO / INTRO (0% – 15% scroll)
           ============================================================ */}
        <StoryBeat
          progress={smoothProgress}
          range={[0, 0.02, 0.11, 0.16]}
          slideY={20}
          className="absolute inset-0 z-20 flex flex-col items-center justify-between pt-20 pb-10 sm:pb-14 px-5 sm:px-6 text-center pointer-events-none"
        >
          <div className="max-w-3xl">
            <p className="mb-2.5 sm:mb-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#00D6FF]/85">
              Flagship Wireless Noise Cancelling
            </p>
            <h1 className="text-gradient-headline text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              Sony WH&#8209;1000XM6
            </h1>
            <p className="mt-3 sm:mt-4 text-lg sm:text-2xl font-medium tracking-tight text-white/90">
              Silence, perfected.
            </p>
            <p className="mx-auto mt-2.5 sm:mt-3 max-w-lg text-xs sm:text-base font-normal leading-relaxed text-white/60">
              Flagship wireless noise cancelling, re&#8209;engineered for a world
              that never stops.
            </p>
          </div>

          {/* Scroll cue */}
          <div className="flex flex-col items-center gap-2.5">
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/45">
              Scroll to explore
            </span>
            <div className="h-9 w-px overflow-hidden bg-white/15">
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: ["-100%", "100%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  ease: "easeInOut",
                }}
                className="h-1/2 w-full bg-gradient-to-b from-transparent via-[#00D6FF] to-transparent"
              />
            </div>
          </div>
        </StoryBeat>

        {/* ============================================================
            BEAT 2: ENGINEERING REVEAL (15% – 40% scroll)
           ============================================================ */}
        <StoryBeat
          progress={smoothProgress}
          range={[0.16, 0.22, 0.35, 0.41]}
          slideX={-36}
          slideY={0}
          className="absolute inset-y-0 left-0 right-0 md:right-auto z-20 flex items-end pb-8 md:pb-0 md:items-center px-5 sm:px-10 md:px-14 bg-gradient-to-t from-[#050505]/95 via-[#050505]/55 to-transparent md:bg-none pointer-events-none"
        >
          <div className="max-w-full sm:max-w-[340px]">
            <div className="mb-2.5 sm:mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-gradient-to-r from-[#0050FF] to-[#00D6FF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00D6FF]">
                01 / Engineering Reveal
              </span>
            </div>
            <h2 className="text-gradient-headline text-2xl sm:text-4xl font-bold tracking-tight leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Precision-engineered for silence.
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-[15px] leading-relaxed text-white/75 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              Custom drivers, sealed acoustic chambers, and optimized airflow
              deliver studio-grade clarity.
            </p>
            <p className="mt-2 sm:mt-3 hidden sm:block text-sm sm:text-[15px] leading-relaxed text-white/70 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              Every component is tuned for balance, power, and comfort—hour after
              hour.
            </p>
          </div>
        </StoryBeat>

        {/* ============================================================
            BEAT 3: NOISE CANCELLING & MICROPHONES (40% – 65% scroll)
           ============================================================ */}
        <StoryBeat
          progress={smoothProgress}
          range={[0.41, 0.47, 0.60, 0.66]}
          slideX={36}
          slideY={0}
          className="absolute inset-y-0 left-0 md:left-auto right-0 z-20 flex items-end pb-8 md:pb-0 md:items-center md:justify-end px-5 sm:px-10 md:px-14 bg-gradient-to-t from-[#050505]/95 via-[#050505]/55 to-transparent md:bg-none pointer-events-none"
        >
          <div className="max-w-full sm:max-w-[340px]">
            <div className="mb-2.5 sm:mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-gradient-to-r from-[#0050FF] to-[#00D6FF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00D6FF]">
                02 / Adaptive Isolation
              </span>
            </div>
            <h2 className="text-gradient-headline text-2xl sm:text-4xl font-bold tracking-tight leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Adaptive noise cancelling, redefined.
            </h2>
            <ul className="mt-3.5 sm:mt-5 space-y-2 sm:space-y-3 text-xs sm:text-[15px] text-white/75 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D6FF] shadow-[0_0_8px_#00D6FF]" />
                <span>Multi-microphone array listens in every direction.</span>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0050FF] shadow-[0_0_8px_#0050FF]" />
                <span>Real-time noise analysis adjusts to your environment.</span>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D6FF] shadow-[0_0_8px_#00D6FF]" />
                <span>
                  Your music stays pure—planes, trains, and crowds fade away.
                </span>
              </li>
            </ul>
          </div>
        </StoryBeat>

        {/* ============================================================
            BEAT 4: SOUND & UPSCALING (65% – 85% scroll)
           ============================================================ */}
        <StoryBeat
          progress={smoothProgress}
          range={[0.66, 0.72, 0.81, 0.86]}
          slideX={-36}
          slideY={0}
          className="absolute inset-y-0 left-0 right-0 md:right-auto z-20 flex items-end pb-8 md:pb-0 md:items-center px-5 sm:px-10 md:px-14 bg-gradient-to-t from-[#050505]/95 via-[#050505]/55 to-transparent md:bg-none pointer-events-none"
        >
          <div className="max-w-full sm:max-w-[340px]">
            <div className="mb-2.5 sm:mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-gradient-to-r from-[#0050FF] to-[#00D6FF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00D6FF]">
                03 / Acoustic Fidelity
              </span>
            </div>
            <h2 className="text-gradient-headline text-2xl sm:text-4xl font-bold tracking-tight leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Immersive, lifelike sound.
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-[15px] leading-relaxed text-white/75 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              High-performance drivers unlock detail, depth, and texture in
              every track.
            </p>
            <p className="mt-2 sm:mt-3 hidden sm:block text-sm sm:text-[15px] leading-relaxed text-white/70 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              AI-enhanced upscaling restores clarity to compressed audio, so
              every note feels alive.
            </p>
          </div>
        </StoryBeat>

        {/* ============================================================
            BEAT 5: REASSEMBLY & CTA (85% – 100% scroll)
           ============================================================ */}
        <StoryBeat
          progress={smoothProgress}
          range={[0.86, 0.92, 1, 1]}
          slideY={24}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-10 sm:pb-16 px-5 sm:px-6 text-center"
        >
          <div className="max-w-xl">
            <h2 className="text-gradient-headline text-2xl sm:text-5xl font-bold tracking-tight leading-[1.08] drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)]">
              Hear everything. Feel nothing else.
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-lg font-normal text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              WH&#8209;1000XM6. Designed for focus, crafted for comfort.
            </p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={scrollToBuy}
                className="btn-sony-gradient rounded-full px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-sm"
              >
                Experience WH&#8209;1000XM6
              </button>
              <button
                onClick={scrollToSpecs}
                className="rounded-full border border-white/15 bg-[#050505]/70 px-5 sm:px-6 py-3 text-xs sm:text-sm font-medium text-white/85 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
              >
                See full specs
              </button>
            </div>

            <p className="mt-4 sm:mt-5 text-[11px] sm:text-xs tracking-wide text-white/50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Engineered for airports, offices, and everything in between.
            </p>
          </div>
        </StoryBeat>
      </div>
    </section>
  );
}
