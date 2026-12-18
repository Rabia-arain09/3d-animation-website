"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export default function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[80] flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-[#08080A] text-white shadow-2xl"
            aria-label="Wishlist"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-[#00D6FF]" />
                <h2 className="text-sm font-semibold tracking-wide uppercase">
                  Saved Gear
                </h2>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/80">
                  {savedProducts.length}
                </span>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="rounded-full p-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close wishlist"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                    <Heart className="h-6 w-6 text-white/40" />
                  </div>
                  <p className="text-base font-medium text-white/85">
                    No saved headphones yet
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs text-white/50">
                    Tap the heart on any model to save it for later comparison.
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setWishlistOpen(false)}
                    className="btn-sony-gradient mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Explore Products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#050505]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={() => setWishlistOpen(false)}
                              className="text-sm font-semibold text-white hover:text-[#00D6FF]"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] text-white/50">
                              ${product.price} · {product.category}
                            </p>
                          </div>
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="text-white/35 hover:text-red-400"
                            aria-label="Remove from wishlist"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            onClick={() => {
                              addToCart(product, product.colorways[0]?.name);
                              setWishlistOpen(false);
                              setCartOpen(true);
                            }}
                            className="btn-sony-gradient inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11px] font-semibold text-white"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-white/[0.08] p-5">
              <Link
                href="/wishlist"
                onClick={() => setWishlistOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-2.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/10"
              >
                Open Full Wishlist Page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
