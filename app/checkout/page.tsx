"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Order, useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    promoCode,
    discountRate,
    applyPromoCode,
    placeOrder,
  } = useStore();

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "United States",
    cardNumber: "4242 •••• •••• 4242",
    expiry: "09/28",
    cvc: "842",
  });

  const discount = cartSubtotal * discountRate;
  const shippingCost =
    shippingMethod === "express" ? 25 : cartSubtotal >= 250 ? 0 : 15;
  const tax = (cartSubtotal - discount) * 0.08;
  const total = Math.max(0, cartSubtotal - discount + shippingCost + tax);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder({
      shippingAddress: {
        fullName: form.fullName,
        email: form.email,
        address: form.address,
        city: form.city,
        postalCode: form.postalCode,
        country: form.country,
      },
      shippingMethod,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <main className="min-h-dvh bg-[#050505] text-white">
        <Navbar />
        <section className="mx-auto max-w-2xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-[#00D6FF]/30 bg-[#0A0A0E] p-10 shadow-[0_32px_96px_rgba(0,80,255,0.18)]"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#00D6FF]/40 bg-[#0050FF]/20 text-[#00D6FF]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00D6FF]">
              Order Confirmed
            </p>
            <h1 className="text-gradient-headline mt-2 text-3xl sm:text-4xl font-bold">
              Thank you, {confirmedOrder.shippingAddress.fullName}.
            </h1>
            <p className="mt-3 text-sm text-white/65">
              Order <span className="font-mono text-white">{confirmedOrder.id}</span>{" "}
              is queued for acoustic quality assurance. Confirmation sent to{" "}
              <span className="text-white">
                {confirmedOrder.shippingAddress.email}
              </span>
              .
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-5 text-left text-xs space-y-2">
              <div className="flex justify-between text-white/60">
                <span>Tracking Number</span>
                <span className="font-mono text-[#00D6FF]">
                  {confirmedOrder.trackingNumber}
                </span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Estimated Delivery</span>
                <span className="text-white">
                  {confirmedOrder.estimatedDelivery}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold text-white">
                <span>Total Paid</span>
                <span>${confirmedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/orders"
                className="btn-sony-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
              >
                <Package className="h-4 w-4 text-[#00D6FF]" />
                Track Order Live
              </Link>
              <Link
                href="/products"
                className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-medium text-white/80 hover:bg-white/10"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-10 sm:pt-28">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-[#00D6FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Store
        </Link>

        <h1 className="text-gradient-headline mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#0A0A0E] p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-white/35" />
            <p className="mt-4 text-lg font-semibold">Your bag is empty</p>
            <p className="mt-1 text-xs text-white/50">
              Add headphones or accessories before checking out.
            </p>
            <Link
              href="/products"
              className="btn-sony-gradient mt-6 inline-flex rounded-full px-7 py-3 text-xs font-semibold text-white"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Shipping */}
              <div className="rounded-3xl border border-white/10 bg-[#0A0A0E] p-6 sm:p-8">
                <h2 className="text-base font-semibold">1. Shipping Details</h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] text-white/55">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Jordan Vance"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] text-white/55">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="jordan@studio.io"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] text-white/55">
                      Street Address
                    </label>
                    <input
                      required
                      type="text"
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="450 Mission St, Apt 9C"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-white/55">City</label>
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      placeholder="San Francisco"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-white/55">
                      Postal Code
                    </label>
                    <input
                      required
                      type="text"
                      value={form.postalCode}
                      onChange={(e) =>
                        setForm({ ...form, postalCode: e.target.value })
                      }
                      placeholder="94105"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Speed */}
              <div className="rounded-3xl border border-white/10 bg-[#0A0A0E] p-6 sm:p-8">
                <h2 className="text-base font-semibold">2. Delivery Speed</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("standard")}
                    className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                      shippingMethod === "standard"
                        ? "border-[#00D6FF] bg-[#0050FF]/15"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Priority Ground
                      </p>
                      <p className="mt-1 text-[11px] text-white/50">
                        4–5 business days
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#00D6FF]">
                      {cartSubtotal >= 250 ? "FREE" : "$15"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod("express")}
                    className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                      shippingMethod === "express"
                        ? "border-[#00D6FF] bg-[#0050FF]/15"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Express Air
                      </p>
                      <p className="mt-1 text-[11px] text-white/50">
                        2 business days
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#00D6FF]">
                      $25
                    </span>
                  </button>
                </div>
              </div>

              {/* Payment */}
              <div className="rounded-3xl border border-white/10 bg-[#0A0A0E] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">3. Payment</h2>
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/50">
                    <Lock className="h-3 w-3 text-[#00D6FF]" />
                    256-bit Encrypted
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] text-white/55">
                      Card Number
                    </label>
                    <div className="relative mt-1.5">
                      <CreditCard className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input
                        required
                        type="text"
                        value={form.cardNumber}
                        onChange={(e) =>
                          setForm({ ...form, cardNumber: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/10 bg-black/50 py-2.5 pl-10 pr-4 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] text-white/55">Expiry</label>
                    <input
                      required
                      type="text"
                      value={form.expiry}
                      onChange={(e) =>
                        setForm({ ...form, expiry: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-white/55">CVC</label>
                    <input
                      required
                      type="text"
                      value={form.cvc}
                      onChange={(e) =>
                        setForm({ ...form, cvc: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-[#00D6FF] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Summary */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24 rounded-3xl border border-white/10 bg-[#0A0A0E] p-5 sm:p-8">
                <h2 className="text-base font-semibold">Order Summary</h2>
                <div className="mt-5 space-y-3.5 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => {
                    const p = PRODUCTS.find((pr) => pr.id === item.productId);
                    if (!p) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.colorway}`}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-12 w-12 rounded-xl border border-white/10 object-cover"
                          />
                          <div>
                            <p className="text-xs font-semibold text-white">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-white/50">
                              {item.colorway} · Qty {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold">
                          ${(p.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Promo */}
                <div className="mt-5 flex gap-2 border-t border-white/10 pt-5">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (SILENCE10)"
                    className="flex-1 min-w-0 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-base sm:text-xs text-white placeholder:text-white/35 focus:border-[#00D6FF] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const res = applyPromoCode(promoInput);
                      setPromoMsg(res.message);
                    }}
                    className="rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium hover:bg-white/10"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p className="mt-1.5 text-[11px] text-[#00D6FF]">
                    {promoMsg}
                  </p>
                )}

                {/* Totals */}
                <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs">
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
                      {shippingCost === 0
                        ? "FREE"
                        : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Estimated Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-sony-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-semibold text-white"
                >
                  <Truck className="h-4 w-4 text-[#00D6FF]" />
                  Complete Order — ${total.toFixed(2)}
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      <Footer />
    </main>
  );
}
