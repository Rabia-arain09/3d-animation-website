import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, Headphones } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#050505] py-16 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Trust Badges */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/[0.06] pb-12 sm:grid-cols-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#00D6FF]">
              <Truck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white/90">
                Free Priority Shipping
              </p>
              <p className="text-[11px] text-white/45">
                Complimentary on orders over $250
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#00D6FF]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white/90">
                2-Year Flagship Warranty
              </p>
              <p className="text-[11px] text-white/45">
                Direct Sony acoustic replacement coverage
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#00D6FF]">
              <Headphones className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white/90">
                30-Day Studio Trial
              </p>
              <p className="text-[11px] text-white/45">
                Audition in your own space, risk-free
              </p>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                SONY
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="text-xs text-white/60">Audio Flagship</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Engineered in Tokyo for studio-grade clarity, adaptive noise
              cancellation, and effortless all-day comfort.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Lineup
            </p>
            <ul className="mt-3 space-y-2 text-xs text-white/50">
              <li>
                <Link
                  href="/products/wh-1000xm6"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  WH-1000XM6
                </Link>
              </li>
              <li>
                <Link
                  href="/products/wh-1000xm6-studio"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  XM6 Studio Edition
                </Link>
              </li>
              <li>
                <Link
                  href="/products/wf-1000xm6"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  WF-1000XM6 Earbuds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/inzone-h9-ii"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  INZONE H9 II
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Storefront
            </p>
            <ul className="mt-3 space-y-2 text-xs text-white/50">
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="hover:text-[#00D6FF] transition-colors"
                >
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Promo Perks
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Use code{" "}
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-[#00D6FF]">
                SILENCE10
              </span>{" "}
              at checkout for 10% off your first order.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Sony Audio Flagship Experience.</p>
          <p>Designed for focus, crafted for comfort.</p>
        </div>
      </div>
    </footer>
  );
}
