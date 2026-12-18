"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    promoCode,
    discountRate,
    applyPromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const discount = cartSubtotal * discountRate;
  const total = Math.max(0, cartSubtotal - discount);
  const freeShippingThreshold = 250;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - cartSubtotal
  );
  const progressPct = Math.min(
    100,
    (cartSubtotal / freeShippingThreshold) * 100
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoMsg({ ok: res.ok, text: res.message });
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[80] flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-[#08080A] text-white shadow-2xl"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#00D6FF]" />
                <h2 className="text-sm font-semibold tracking-wide uppercase">
                  Your Bag
                </h2>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/80">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="rounded-full p-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="border-b border-white/[0.06] bg-white/[0.02] px-6 py-3">
              <div className="flex items-center justify-between text-[11px] text-white/70">
                <span>
                  {remainingForFreeShipping === 0
                    ? "Complimentary Priority Shipping unlocked"
                    : `Add $${remainingForFreeShipping.toFixed(0)} more for free priority shipping`}
                </span>
                <span className="text-[#00D6FF] font-medium">
                  {Math.round(progressPct)}%
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0050FF] to-[#00D6FF] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                    <ShoppingBag className="h-6 w-6 text-white/40" />
                  </div>
                  <p className="text-base font-medium text-white/85">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs text-white/50">
                    Explore our flagship WH-1000XM6 headphones and studio audio
                    gear.
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setCartOpen(false)}
                    className="btn-sony-gradient mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Browse Lineup
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const product = PRODUCTS.find(
                      (p) => p.id === item.productId
                    );
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.colorway}`}
                        className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setCartOpen(false)}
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
                                onClick={() => setCartOpen(false)}
                                className="text-sm font-semibold text-white hover:text-[#00D6FF] transition-colors"
                              >
                                {product.name}
                              </Link>
                              <p className="mt-0.5 text-[11px] text-white/50">
                                {item.colorway}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                removeFromCart(item.productId, item.colorway)
                              }
                              className="text-white/35 transition-colors hover:text-red-400"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-white/10 bg-black/40">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.colorway,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1.5 text-white/60 hover:text-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[24px] text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.colorway,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1.5 text-white/60 hover:text-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-white">
                              ${(product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-white/[0.08] bg-[#050507] p-6 space-y-4">
                {/* Promo Code */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1 min-w-0">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Promo code (try SILENCE10)"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-9 pr-3 text-base sm:text-xs text-white placeholder:text-white/35 focus:border-[#00D6FF]/50 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/10"
                  >
                    Apply
                  </button>
                </form>
                {promoMsg && (
                  <p
                    className={`text-[11px] ${
                      promoMsg.ok ? "text-[#00D6FF]" : "text-amber-400"
                    }`}
                  >
                    {promoMsg.text}
                  </p>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#00D6FF]">
                      <span>Discount ({promoCode})</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white/60">
                    <span>Shipping</span>
                    <span>
                      {remainingForFreeShipping === 0 ? "FREE" : "$15.00"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold text-white">
                    <span>Estimated Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="btn-sony-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center justify-center gap-4 text-[10px] text-white/40">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-[#00D6FF]" />
                    2-Year Sony Warranty
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-[#00D6FF]" />
                    30-Day Studio Trial
                  </span>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
