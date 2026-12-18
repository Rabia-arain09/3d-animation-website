"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plane, Building2, Music, Ear, Sliders } from "lucide-react";

type AncModeId = "studio" | "flight" | "city" | "ambient";

interface AncMode {
  id: AncModeId;
  label: string;
  icon: React.ElementType;
  reductionDb: string;
  noiseAmp: number;
  cancelGain: number;
  description: string;
}

const ANC_MODES: AncMode[] = [
  {
    id: "studio",
    label: "Studio Pure",
    icon: Music,
    reductionDb: "-46 dB",
    noiseAmp: 0.15,
    cancelGain: 0.96,
    description:
      "Ultra-low-distortion acoustic chamber mode for critical mastering and lossless LDAC playback.",
  },
  {
    id: "flight",
    label: "Flight Cabin",
    icon: Plane,
    reductionDb: "-42 dB",
    noiseAmp: 0.85,
    cancelGain: 0.94,
    description:
      "Dual QN3e + V2 processors phase-invert low-frequency jet engine drone 700+ times per second.",
  },
  {
    id: "city",
    label: "City Transit",
    icon: Building2,
    reductionDb: "-38 dB",
    noiseAmp: 0.65,
    cancelGain: 0.88,
    description:
      "8-microphone beamforming array suppresses traffic rumble and wind gusts while preserving spatial clarity.",
  },
  {
    id: "ambient",
    label: "Ambient Aware",
    icon: Ear,
    reductionDb: "0 dB Pass",
    noiseAmp: 0.45,
    cancelGain: 0.15,
    description:
      "Natural acoustic transparency lets voices and announcements through without removing your headphones.",
  },
];

const EQ_BANDS = ["60Hz", "250Hz", "1kHz", "4kHz", "16kHz"];

export default function AudioLabSection() {
  const [activeMode, setActiveMode] = useState<AncMode>(ANC_MODES[1]);
  const [eq, setEq] = useState<number[]>([72, 60, 68, 76, 82]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let t = 0;
    let isVisible = true;

    const drawWave = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (canvas.width !== Math.floor(rect.width * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let y = h * 0.25; y < h; y += h * 0.25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const midY = h / 2;
      const eqBoost = eq.reduce((a, b) => a + b, 0) / (eq.length * 100);

      // Layer 1: Raw Ambient Noise (dim red/amber dashed wave)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 110, 110, 0.32)";
      ctx.lineWidth = 1.5 * dpr;
      for (let x = 0; x <= w; x += 4) {
        const norm = x / w;
        const y =
          midY +
          Math.sin(norm * 14 + t * 2.1) *
            (h * 0.24 * activeMode.noiseAmp) +
          Math.cos(norm * 29 - t * 1.4) * (h * 0.1 * activeMode.noiseAmp);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Layer 2: QN3e Phase-Inverted Anti-Noise Wave (Sony Blue)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 80, 255, 0.55)";
      ctx.lineWidth = 1.8 * dpr;
      for (let x = 0; x <= w; x += 4) {
        const norm = x / w;
        const y =
          midY -
          (Math.sin(norm * 14 + t * 2.1) *
            (h * 0.24 * activeMode.noiseAmp) +
            Math.cos(norm * 29 - t * 1.4) * (h * 0.1 * activeMode.noiseAmp)) *
            activeMode.cancelGain;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Layer 3: Pure Resultant Studio Audio (Glowing Sony Cyan)
      ctx.beginPath();
      ctx.strokeStyle = "#00D6FF";
      ctx.shadowColor = "rgba(0, 214, 255, 0.65)";
      ctx.shadowBlur = 12 * dpr;
      ctx.lineWidth = 2.4 * dpr;
      const residual = activeMode.noiseAmp * (1 - activeMode.cancelGain);
      for (let x = 0; x <= w; x += 3) {
        const norm = x / w;
        const envelope = Math.sin(norm * Math.PI);
        const y =
          midY +
          Math.sin(norm * 10 - t * 2.6) * (h * 0.18 * eqBoost * envelope) +
          Math.sin(norm * 14 + t * 2.1) * (h * 0.2 * residual);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const render = () => {
      if (isVisible) {
        drawWave();
        t += 0.025;
      }
      animId = requestAnimationFrame(render);
    };

    if (prefersReducedMotion) {
      drawWave();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [activeMode, eq, prefersReducedMotion]);

  return (
    <section className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-24 px-4 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
              Interactive Acoustic Lab
            </p>
            <h2 className="text-gradient-headline mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
              Hear the phase inversion.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60">
              Test how the Dual-Chip QN3e + V2 cancels ambient environments in
              real time while keeping your 5-band EQ curve untouched.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
            <span className="text-[11px] uppercase tracking-wider text-white/50">
              Attenuation
            </span>
            <span className="text-lg font-bold text-[#00D6FF]">
              {activeMode.reductionDb}
            </span>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Mode Selector + Canvas */}
          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#0A0A0E] p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {ANC_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = activeMode.id === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => setActiveMode(mode)}
                    className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                      active
                        ? "border-[#00D6FF]/60 bg-[#0050FF]/15 text-white shadow-[0_0_24px_rgba(0,80,255,0.2)]"
                        : "border-white/[0.07] bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#00D6FF]" : "text-white/45"
                      }`}
                    />
                    <span className="truncate">{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-5 h-56 w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#050505]">
              <canvas ref={canvasRef} className="h-full w-full" />
              <div className="pointer-events-none absolute bottom-3 left-4 flex flex-wrap items-center gap-4 text-[10px] text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400/70" />
                  Ambient Noise
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0050FF]" />
                  QN3e Anti-Noise
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#00D6FF]" />
                  Pure Signal
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/60">
              {activeMode.description}
            </p>
          </div>

          {/* Right: 5-Band EQ */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0A0A0E] p-4 sm:p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85">
                  <Sliders className="h-3.5 w-3.5 text-[#00D6FF]" />
                  Custom 5-Band EQ
                </span>
                <button
                  onClick={() => setEq([72, 60, 68, 76, 82])}
                  className="text-[11px] text-[#00D6FF] hover:underline"
                >
                  Reset Studio
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-white/45">
                Drag sliders to sculpt the 30mm carbon fiber driver response.
              </p>
            </div>

            <div className="my-6 space-y-4">
              {EQ_BANDS.map((band, idx) => (
                <div key={band} className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-mono text-white/65">{band}</span>
                    <span className="font-mono text-[#00D6FF]">
                      {((eq[idx] - 50) / 5).toFixed(1)} dB
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={eq[idx]}
                    aria-label={`${band} EQ band`}
                    onChange={(e) => {
                      const next = [...eq];
                      next[idx] = Number(e.target.value);
                      setEq(next);
                    }}
                    className="eq-slider w-full cursor-pointer bg-white/10 accent-[#00D6FF]"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3 text-[11px] text-white/55">
              Active Codec:{" "}
              <span className="font-semibold text-white">
                LDAC 990 kbps · 24-bit/96kHz
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
