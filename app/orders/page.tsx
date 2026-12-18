"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { OrderStatus, useStore } from "@/context/StoreContext";

const STATUS_STEPS: OrderStatus[] = [
  "Order Placed",
  "Acoustic QA",
  "Shipped",
  "Delivered",
];

export default function OrdersPage() {
  const { orders, advanceOrderStatus } = useStore();

  return (
    <main className="min-h-dvh bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-4 pt-24 pb-24 sm:px-10 sm:pt-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#00D6FF]">
              Sony Fulfillment
            </p>
            <h1 className="text-gradient-headline mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
              Your Orders
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Track your audio hardware from acoustic calibration to delivery.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/85 hover:border-[#00D6FF]/50"
          >
            Shop More Gear
            <ArrowRight className="h-3.5 w-3.5 text-[#00D6FF]" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#0A0A0E] p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-white/35" />
            <p className="mt-4 text-base font-semibold">No orders yet</p>
            <p className="mt-1 text-xs text-white/50">
              Once you place an order, you can track it live here.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {orders.map((order, idx) => {
              const currentStepIdx = STATUS_STEPS.indexOf(order.status);
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0E] p-5 sm:p-8"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">
                          Order ID
                        </p>
                        <p className="font-mono text-sm font-semibold text-white">
                          {order.id}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">
                          Placed On
                        </p>
                        <p className="text-sm text-white/80">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">
                          Tracking
                        </p>
                        <p className="font-mono text-xs text-[#00D6FF]">
                          {order.trackingNumber}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-[#00D6FF]/35 bg-[#0050FF]/15 px-3 py-1 text-xs font-semibold text-[#00D6FF]">
                        {order.status}
                      </span>
                      {order.status !== "Delivered" && (
                        <button
                          onClick={() => advanceOrderStatus(order.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-white/75 hover:border-[#00D6FF]/50 hover:text-white"
                          title="Simulate next fulfillment step"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Simulate Progress
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="my-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {STATUS_STEPS.map((step, sIdx) => {
                      const done = sIdx <= currentStepIdx;
                      const icons = [Package, Sparkles, Truck, CheckCircle2];
                      const Icon = icons[sIdx];
                      return (
                        <div
                          key={step}
                          className={`rounded-2xl border p-3.5 transition-colors ${
                            done
                              ? "border-[#00D6FF]/40 bg-[#0050FF]/10"
                              : "border-white/[0.06] bg-white/[0.01] opacity-45"
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              done ? "text-[#00D6FF]" : "text-white/50"
                            }`}
                          />
                          <p className="mt-2 text-xs font-semibold text-white">
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Items & Total */}
                  <div className="flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-end">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={`${item.productId}-${item.colorway}`}
                          className="flex items-center gap-3.5"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-xl border border-white/10 object-cover"
                          />
                          <div>
                            <p className="text-xs font-semibold text-white">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-white/50">
                              {item.colorway} · Qty {item.quantity} · $
                              {item.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-[11px] text-white/50">
                        Ship to: {order.shippingAddress.fullName},{" "}
                        {order.shippingAddress.city}
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        Total: ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
