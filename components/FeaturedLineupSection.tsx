"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard3D from "@/components/ProductCard3D";

export default function FeaturedLineupSection() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <section className="relative border-t border-white/[0.06] bg-[#050505] py-20 sm:py-24 px-4 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
              The 2026 Audio Lineup
            </p>
            <h2 className="text-gradient-headline mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
              Choose your silence.
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-[#00D6FF]/50 hover:text-white"
          >
            View All {PRODUCTS.length} Products
            <ArrowRight className="h-3.5 w-3.5 text-[#00D6FF]" />
          </Link>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <ProductCard3D key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
