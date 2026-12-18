"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Heart, ShoppingBag, Star, ArrowUpRight } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

interface ProductCard3DProps {
  product: Product;
  index?: number;
}

export default function ProductCard3D({
  product,
  index = 0,
}: ProductCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState(
    product.colorways[0]?.name || "Standard"
  );
  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useStore();
  const wishlisted = isInWishlist(product.id);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const enableTilt = canHover && !prefersReducedMotion;

  // 3D perspective tilt motion values (desktop pointer only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 22 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeColorway =
    product.colorways.find((c) => c.name === selectedColor) ||
    product.colorways[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0D0D11] to-[#050507] p-4 sm:p-5 transition-colors duration-300 hover:border-[#00D6FF]/40 hover:shadow-[0_24px_64px_rgba(0,80,255,0.16)]"
      >
        {/* Top Row: Badge + Wishlist */}
        <div className="relative z-10 flex items-center justify-between">
          {product.badge ? (
            <span className="rounded-full border border-[#00D6FF]/30 bg-[#0050FF]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#00D6FF]">
              {product.badge}
            </span>
          ) : (
            <span className="text-[10px] font-medium uppercase tracking-widest text-white/40">
              {product.category}
            </span>
          )}

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
              wishlisted
                ? "border-[#00D6FF]/60 bg-[#0050FF]/20 text-[#00D6FF]"
                : "border-white/10 bg-white/[0.03] text-white/50 hover:border-white/25 hover:text-white"
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              fill={wishlisted ? "currentColor" : "none"}
            />
          </button>
        </div>

        {/* 3D Floating Image */}
        <Link
          href={`/products/${product.slug}`}
          className="relative my-4 block aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.06] bg-[#050505]"
          style={enableTilt ? { transform: "translateZ(24px)" } : undefined}
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-70"
            style={{
              background: `radial-gradient(circle at 50% 100%, ${activeColorway?.accentHex || "#00D6FF"}26, transparent 65%)`,
            }}
          />
          <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/75 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/products/${product.slug}`}
                className="text-base font-semibold tracking-tight text-white transition-colors group-hover:text-[#00D6FF]"
              >
                {product.name}
              </Link>
              <div className="flex items-center gap-1 text-xs text-white/70">
                <Star className="h-3 w-3 fill-[#00D6FF] text-[#00D6FF]" />
                <span>{product.rating}</span>
              </div>
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-white/55">
              {product.subtitle}
            </p>
          </div>

          {/* Colorway Swatches */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {product.colorways.map((cw) => {
                const isSelected = cw.name === selectedColor;
                return (
                  <button
                    key={cw.name}
                    onClick={() => setSelectedColor(cw.name)}
                    title={cw.name}
                    aria-label={`Select ${cw.name}`}
                    className={`h-4 w-4 rounded-full border transition-transform ${
                      isSelected
                        ? "scale-125 border-[#00D6FF] ring-2 ring-[#00D6FF]/30"
                        : "border-white/25 hover:scale-110"
                    }`}
                    style={{ backgroundColor: cw.hex }}
                  />
                );
              })}
              <span className="ml-1 text-[10px] text-white/45">
                {selectedColor}
              </span>
            </div>
          </div>

          {/* Price + Add to Bag */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
            <div>
              <span className="text-lg font-bold text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-xs text-white/40 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <button
              onClick={() => {
                addToCart(product, selectedColor, 1);
                setCartOpen(true);
              }}
              className="btn-sony-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#00D6FF]" />
              Add to Bag
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
