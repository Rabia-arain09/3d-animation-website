"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2, Sparkles } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "The WH-1000XM6 sets a new benchmark for transient precision and active noise cancellation. Nothing else in wireless audio comes close.",
    author: "What Hi-Fi?",
    role: "5/5 Editors' Choice 2026",
  },
  {
    quote:
      "Dual-chip QN3e + V2 processing eliminates cabin drone so completely that silence feels almost physical.",
    author: "Sound & Vision",
    role: "Flagship Headphone of the Year",
  },
  {
    quote:
      "Featherweight magnesium hinges and 40 hours of endurance make this our daily studio and travel reference.",
    author: "The Verge Audio Lab",
    role: "9.5 / 10 Award",
  },
];

export default function ReviewsAndVipSection() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <section className="relative border-t border-white/[0.06] bg-[#08080A] py-20 sm:py-24 px-4 sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Press Acclaim */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.07] bg-[#050507] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-[#00D6FF]/60" />
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#00D6FF] text-[#00D6FF]"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="text-xs font-semibold text-white">{t.author}</p>
                <p className="text-[11px] text-[#00D6FF]">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIP Drop Newsletter */}
        <div className="mt-14 sm:mt-16 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#050916] via-[#0A0A0E] to-[#050505] p-6 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00D6FF]">
                <Sparkles className="h-3.5 w-3.5" />
                Sony Sound Club
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Unlock 10% off & early studio drops.
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/60">
                Join for firmware updates, spatial audio releases, and instant
                access to code{" "}
                <span className="font-mono text-[#00D6FF]">SILENCE10</span>.
              </p>
            </div>

            {joined ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00D6FF]/40 bg-[#0050FF]/15 px-6 py-3.5 text-sm font-medium text-white">
                <CheckCircle2 className="h-4 w-4 text-[#00D6FF]" />
                Welcome to Sound Club — use code SILENCE10
              </div>
            ) : (
              <form
                onSubmit={handleJoin}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-white/15 bg-black/50 px-5 py-3 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#00D6FF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-sony-gradient rounded-full px-7 py-3 text-sm font-semibold text-white"
                >
                  Join Club
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
