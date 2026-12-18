"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight, Headphones } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.specs.driver.toLowerCase().includes(q) ||
        p.specs.anc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-4 sm:top-20 left-1/2 z-[90] w-[92%] max-w-2xl -translate-x-1/2 max-h-[calc(100dvh-2rem)] overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0C] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 sm:px-5 py-3.5 sm:py-4">
              <Search className="h-4 w-4 shrink-0 text-[#00D6FF]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Sony headphones, earbuds, QN3e, LDAC..."
                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60dvh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-white/50">
                  No audio gear matching &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center justify-between rounded-2xl p-3 transition-colors hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 rounded-xl border border-white/10 object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white group-hover:text-[#00D6FF] transition-colors">
                              {product.name}
                            </span>
                            {product.badge && (
                              <span className="rounded-full border border-[#00D6FF]/30 bg-[#0050FF]/15 px-2 py-0.5 text-[10px] text-[#00D6FF]">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-white/50">
                            {product.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-white">
                          ${product.price}
                        </span>
                        <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-[#00D6FF] transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-5 py-2.5 text-[11px] text-white/40">
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="h-3.5 w-3.5 text-[#00D6FF]" />
                Sony Audio Storefront
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
