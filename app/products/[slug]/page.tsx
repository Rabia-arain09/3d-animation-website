"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Star,
  Check,
  ShieldCheck,
  Truck,
  PackageCheck,
  Minus,
  Plus,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProductBySlug } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const [selectedColor, setSelectedColor] = useState(
    product.colorways[0]?.name || "Standard"
  );
  const [qty, setQty] = useState(1);

  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useStore();
  const wishlisted = isInWishlist(product.id);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const enableTilt = canHover && !prefersReducedMotion;

  // 3D interactive showcase tilt (desktop pointer only)
  const boxRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });

  const activeColor =
    product.colorways.find((c) => c.name === selectedColor) ||
    product.colorways[0];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <main className="min-h-dvh bg-[#050505] text-white">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs text-white/55 transition-colors hover:text-[#00D6FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Products
        </Link>

        {/* Hero Split */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: 3D Tilt Visual */}
          <div className="lg:col-span-6" style={{ perspective: 1200 }}>
            <motion.div
              ref={boxRef}
              onMouseMove={handleMove}
              onMouseLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              style={
                enableTilt
                  ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                  : undefined
              }
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0E] p-4 shadow-[0_32px_96px_rgba(0,0,0,0.75)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#050505]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 50% 90%, ${
                      activeColor?.accentHex || "#00D6FF"
                    }2A, transparent 65%)`,
                  }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between px-2 text-[11px] text-white/50">
                <span className="hidden sm:inline">
                  Interactive 3D Perspective — Move cursor to inspect
                </span>
                <span className="sm:hidden">Product Showcase</span>
                <span className="text-[#00D6FF]">{selectedColor}</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Configurator */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                {product.badge && (
                  <span className="rounded-full border border-[#00D6FF]/35 bg-[#0050FF]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#00D6FF]">
                    {product.badge}
                  </span>
                )}
                <div className="flex items-center gap-1 text-xs text-white/75">
                  <Star className="h-3.5 w-3.5 fill-[#00D6FF] text-[#00D6FF]" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-white/45">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <h1 className="text-gradient-headline mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-white/60">{product.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-white">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-white/40 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                <span className="text-xs text-[#00D6FF]">
                  In Stock · Ships Today
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/70">
                {product.description}
              </p>

              {/* Colorway Picker */}
              <div className="mt-7">
                <p className="text-xs font-medium text-white/80">
                  Finish:{" "}
                  <span className="text-[#00D6FF]">{selectedColor}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colorways.map((cw) => {
                    const active = cw.name === selectedColor;
                    return (
                      <button
                        key={cw.name}
                        onClick={() => setSelectedColor(cw.name)}
                        className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs transition-all ${
                          active
                            ? "border-[#00D6FF] bg-[#0050FF]/15 text-white"
                            : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25"
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: cw.hex }}
                        />
                        {cw.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-2 py-1.5">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-1.5 text-white/60 hover:text-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[32px] text-center text-sm font-semibold">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="p-1.5 text-white/60 hover:text-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(product, selectedColor, qty);
                    setCartOpen(true);
                  }}
                  className="btn-sony-gradient flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white"
                >
                  <ShoppingBag className="h-4 w-4 text-[#00D6FF]" />
                  Add to Bag — ${(product.price * qty).toFixed(0)}
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all ${
                    wishlisted
                      ? "border-[#00D6FF] bg-[#0050FF]/20 text-[#00D6FF]"
                      : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <Heart
                    className="h-4 w-4"
                    fill={wishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </div>

            {/* Guarantees */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 text-[11px] text-white/60 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#00D6FF]" />
                Free Express Shipping
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#00D6FF]" />
                2-Year Warranty
              </div>
              <div className="flex items-center gap-2">
                <PackageCheck className="h-4 w-4 text-[#00D6FF]" />
                30-Day Returns
              </div>
            </div>
          </div>
        </div>

        {/* Acoustic Profile + Specs + In Box */}
        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Acoustic Profile */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0A0A0E] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D6FF]">
              Acoustic Signature
            </p>
            <h2 className="mt-2 text-xl font-bold">Measured Performance</h2>
            <div className="mt-6 space-y-4">
              {Object.entries(product.acousticProfile).map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between text-xs capitalize">
                    <span className="text-white/70">{key}</span>
                    <span className="font-mono text-[#00D6FF]">{val}/100</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0050FF] to-[#00D6FF]"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Specs */}
          <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-[#0A0A0E] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D6FF]">
              Architecture
            </p>
            <h2 className="mt-2 text-xl font-bold">Technical Specs</h2>
            <dl className="mt-5 space-y-3 text-xs">
              {Object.entries(product.specs).map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col border-b border-white/[0.06] pb-2.5"
                >
                  <dt className="uppercase tracking-wider text-white/40 text-[10px]">
                    {k}
                  </dt>
                  <dd className="mt-0.5 text-white/90">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* In The Box */}
          <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-[#0A0A0E] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D6FF]">
              Included
            </p>
            <h2 className="mt-2 text-xl font-bold">In the Box</h2>
            <ul className="mt-5 space-y-3 text-xs text-white/75">
              {product.inBox.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D6FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold">Verified Studio Reviews</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-3xl border border-white/10 bg-[#0A0A0E] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#00D6FF] text-[#00D6FF]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-white/40">
                      {rev.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-white">
                    {rev.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/65">
                    {rev.body}
                  </p>
                  <p className="mt-4 text-[11px] text-white/45">
                    {rev.author} · {rev.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
