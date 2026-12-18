"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard3D from "@/components/ProductCard3D";
import { PRODUCTS, Product } from "@/data/products";

const CATEGORIES: Array<"All" | Product["category"]> = [
  "All",
  "Over-Ear",
  "Earbuds",
  "Gaming",
  "Accessories",
];

type SortBy = "featured" | "price-asc" | "price-desc" | "rating";

export default function ProductsPage() {
  const [category, setCategory] = useState<"All" | Product["category"]>("All");
  const [sortBy, setSortBy] = useState<SortBy>("featured");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.specs.driver.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [category, sortBy, query]);

  const compareModels = PRODUCTS.slice(0, 3);

  return (
    <main className="min-h-dvh bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-10 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
            Sony Audio Catalog
          </p>
          <h1 className="text-gradient-headline mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
            Engineered for every frequency.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/60">
            Explore flagship over-ear ANC headphones, true wireless earbuds,
            spatial gaming headsets, and balanced studio cables.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="mt-10 flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                  category === cat
                    ? "border-[#00D6FF] bg-[#0050FF]/20 text-white shadow-[0_0_20px_rgba(0,80,255,0.25)]"
                    : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter models..."
                className="w-full sm:w-56 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-9 pr-4 text-base sm:text-xs text-white placeholder:text-white/35 focus:border-[#00D6FF] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#00D6FF]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="bg-transparent text-xs text-white/85 focus:outline-none"
                aria-label="Sort products"
              >
                <option value="featured" className="bg-[#0A0A0C]">
                  Sort: Featured
                </option>
                <option value="price-asc" className="bg-[#0A0A0C]">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-[#0A0A0C]">
                  Price: High to Low
                </option>
                <option value="rating" className="bg-[#0A0A0C]">
                  Highest Rated
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-base text-white/70">
              No products matched your filter.
            </p>
            <button
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-4 text-xs font-semibold text-[#00D6FF] hover:underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, i) => (
              <ProductCard3D key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        {/* Quick Compare Table */}
        <div className="mt-24 overflow-hidden rounded-3xl border border-white/10 bg-[#08080B]">
          <div className="border-b border-white/[0.08] px-6 py-6 sm:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00D6FF]">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-white">
              Compare Flagship Architecture
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.07] text-white/50">
                  <th className="py-4 px-6 font-medium">Specification</th>
                  {compareModels.map((m) => (
                    <th key={m.id} className="py-4 px-6 font-semibold text-white">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-white/75">
                <tr>
                  <td className="py-4 px-6 text-white/45">Price</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-4 px-6 font-semibold text-[#00D6FF]">
                      ${m.price}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white/45">Driver</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-4 px-6">
                      {m.specs.driver}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white/45">Noise Cancelling</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-4 px-6">
                      {m.specs.anc}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white/45">Battery Life</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-4 px-6">
                      {m.specs.battery}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white/45">LDAC Hi-Res</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-4 px-6">
                      <span className="inline-flex items-center gap-1 text-[#00D6FF]">
                        <Check className="h-3.5 w-3.5" />
                        Supported
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
