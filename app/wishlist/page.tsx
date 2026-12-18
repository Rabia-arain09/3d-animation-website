"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard3D from "@/components/ProductCard3D";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="min-h-dvh bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-10 sm:pt-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
              Saved Collection
            </p>
            <h1 className="text-gradient-headline mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
              Your Wishlist
            </h1>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/85 hover:border-[#00D6FF]/50"
          >
            Browse All Products
            <ArrowRight className="h-3.5 w-3.5 text-[#00D6FF]" />
          </Link>
        </div>

        {saved.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#0A0A0E] p-14 text-center">
            <Heart className="mx-auto h-10 w-10 text-white/35" />
            <p className="mt-4 text-lg font-semibold">Your wishlist is empty</p>
            <p className="mt-1 text-xs text-white/50">
              Tap the heart icon on any headphone or accessory to save it here.
            </p>
            <Link
              href="/products"
              className="btn-sony-gradient mt-6 inline-flex rounded-full px-7 py-3 text-xs font-semibold text-white"
            >
              Explore Lineup
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saved.map((product, i) => (
              <ProductCard3D key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
