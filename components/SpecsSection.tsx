"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  Headphones,
  Mic,
  Sparkles,
  BatteryCharging,
  Bluetooth,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

const SPECS = [
  {
    icon: Cpu,
    category: "Noise Cancelling Processor",
    title: "Dual-Chip QN3e + V2",
    description:
      "Ultra-low-latency acoustic processing samples ambient noise 700+ times per second for seamless isolation.",
  },
  {
    icon: Mic,
    category: "Microphone Architecture",
    title: "8-Microphone Beamforming Array",
    description:
      "Multi-directional MEMS microphones isolate voice frequencies while cancelling wind and cabin rumble.",
  },
  {
    icon: Headphones,
    category: "Acoustic Driver",
    title: "30mm Carbon Fiber Composite",
    description:
      "Precision-molded dome with high-compliance surround delivers deep sub-bass and crystalline highs.",
  },
  {
    icon: Sparkles,
    category: "AI Audio Upscaling",
    title: "DSEE Extreme™",
    description:
      "Edge-AI neural upscaling restores high-range harmonic detail lost during wireless compression.",
  },
  {
    icon: BatteryCharging,
    category: "Power & Endurance",
    title: "40 Hours + Rapid Charge",
    description:
      "Full 40-hour ANC playback with USB-PD fast charging: 3 minutes delivers 3 hours of listening.",
  },
  {
    icon: Bluetooth,
    category: "Wireless & Spatial",
    title: "Bluetooth 5.4 / LDAC / LE Audio",
    description:
      "Lossless-grade LDAC streaming, multipoint switching, and head-tracked 360 Reality Audio.",
  },
];

export default function SpecsSection() {
  const { addToCart, setCartOpen } = useStore();
  const flagship = PRODUCTS[0];

  const handleAddFlagship = () => {
    addToCart(flagship, flagship.colorways[0].name, 1);
    setCartOpen(true);
  };

  return (
    <section
      id="specs"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0C] py-20 sm:py-32 px-4 sm:px-10"
    >
      {/* Subtle radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-[720px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(0,80,255,0.12)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
            Technical Specifications
          </p>
          <h2 className="text-gradient-headline mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Built to disappear. Tuned to astound.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            Every millimeter inside the matte black chassis is engineered for
            acoustic purity and zero-fatigue ergonomics.
          </p>
        </motion.div>

        {/* Specs Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPECS.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-2xl border border-white/[0.07] bg-[#050505]/80 p-6 transition-colors duration-300 hover:border-[#00D6FF]/35"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#00D6FF] transition-colors group-hover:border-[#00D6FF]/40 group-hover:bg-[#0050FF]/15">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
                  {spec.category}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-white/95">
                  {spec.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {spec.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Buy / Pre-order Card */}
        <motion.div
          id="buy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#050815] via-[#050505] to-[#0A0A0C] p-6 sm:p-12 shadow-[0_32px_96px_rgba(0,0,0,0.65)]"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00D6FF]/30 bg-[#0050FF]/10 px-3 py-1 text-[11px] font-medium tracking-wider text-[#00D6FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D6FF]" />
                MATTE BLACK FLAGSHIP EDITION
              </div>
              <h3 className="text-gradient-headline mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
                Sony WH&#8209;1000XM6
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-white/60">
                Includes molded travel case, braided USB-C cable, and gold-plated
                3.5mm studio audio cable. Free priority shipping.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <div className="text-left lg:text-right">
                <span className="text-3xl font-bold tracking-tight text-white">
                  $449
                </span>
                <span className="ml-2 text-xs text-white/45">USD</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/products/wh-1000xm6"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/10"
                >
                  Configure Colorway
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  onClick={handleAddFlagship}
                  className="btn-sony-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide text-white"
                >
                  <ShoppingBag className="h-4 w-4 text-[#00D6FF]" />
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
