"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Package,
  Palette,
  Check,
} from "lucide-react";
import { ThemeId, useStore } from "@/context/StoreContext";

const THEMES: Array<{ id: ThemeId; label: string; swatch: string }> = [
  { id: "obsidian", label: "Matte Obsidian", swatch: "#050505" },
  { id: "sapphire", label: "Midnight Sapphire", swatch: "#0A1E4D" },
  { id: "platinum", label: "Platinum Silver", swatch: "#E5E7EB" },
];

interface NavItem {
  label: string;
  href?: string;
  target?: string;
  scrollFraction?: number;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/", target: "scrollytelling", scrollFraction: 0 },
  { label: "Technology", href: "/", target: "scrollytelling", scrollFraction: 0.28 },
  { label: "Products", href: "/products" },
  { label: "Specs", href: "/", target: "specs" },
  { label: "Orders", href: "/orders" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    setTheme,
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.target && pathname === "/") {
      if (
        item.target === "scrollytelling" &&
        typeof item.scrollFraction === "number"
      ) {
        const el = document.getElementById("scrollytelling");
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const absTop = window.scrollY + rect.top;
        const scrollable = el.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: absTop + scrollable * item.scrollFraction,
          behavior: "smooth",
        });
        return;
      }
      const section = document.getElementById(item.target);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || pathname !== "/"
            ? "bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-8">
          {/* Left: Brand Title */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 sm:gap-2.5 text-left focus:outline-none"
            aria-label="Sony WH-1000XM6 Home"
          >
            <span className="hidden min-[380px]:inline text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50 transition-colors group-hover:text-white/80">
              SONY
            </span>
            <span className="hidden min-[380px]:inline h-3 w-px bg-white/15" />
            <span className="text-xs sm:text-sm font-medium tracking-tight text-white/90 transition-colors group-hover:text-white">
              WH&#8209;1000XM6
            </span>
          </Link>

          {/* Center: Minimalist Links */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-7 transition-opacity duration-500 ${
              scrolled || pathname !== "/"
                ? "opacity-100"
                : "opacity-75 hover:opacity-100"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href && item.href !== "/" && pathname.startsWith(item.href);
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className={`relative py-1 text-xs font-normal tracking-wide transition-colors duration-200 focus:outline-none group ${
                    active ? "text-[#00D6FF]" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-center bg-gradient-to-r from-[#0050FF] to-[#00D6FF] transition-transform duration-300 ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Actions (Theme, Search, Wishlist, Cart, Buy) */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Theme Switcher */}
            <div className="relative">
              <button
                onClick={() => setThemeOpen((p) => !p)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-[#00D6FF]/40 hover:text-white"
                aria-label="Change Theme"
                title="Change Theme"
              >
                <Palette className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {themeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0E] p-1.5 shadow-2xl backdrop-blur-xl"
                  >
                    <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      Appearance
                    </p>
                    {THEMES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTheme(t.id);
                          setThemeOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-colors ${
                          theme === t.id
                            ? "bg-[#0050FF]/20 text-white"
                            : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-white/30"
                            style={{ backgroundColor: t.swatch }}
                          />
                          {t.label}
                        </span>
                        {theme === t.id && (
                          <Check className="h-3.5 w-3.5 text-[#00D6FF]" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-[#00D6FF]/40 hover:text-white"
              aria-label="Search products"
              title="Search (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => setWishlistOpen(true)}
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-[#00D6FF]/40 hover:text-white"
              aria-label="Open Wishlist"
            >
              <Heart className="h-3.5 w-3.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0050FF] px-1 text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-[#00D6FF]/40 hover:text-white"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#00D6FF] px-1 text-[9px] font-bold text-[#050505]">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              href="/products/wh-1000xm6"
              className="btn-sony-gradient hidden sm:inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white"
            >
              Shop XM6
            </Link>

            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/75 md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-14 left-0 right-0 z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-white/10 bg-[#070709]/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className="flex items-center justify-between py-2 text-left text-sm font-medium text-white/80 hover:text-[#00D6FF]"
                >
                  <span>{item.label}</span>
                </button>
              ))}
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-2 text-sm font-medium text-white/80 hover:text-[#00D6FF]"
              >
                <span>Wishlist</span>
                <span className="text-xs text-white/50">
                  {wishlist.length} saved
                </span>
              </Link>
              <Link
                href="/orders"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-2 text-sm font-medium text-white/80 hover:text-[#00D6FF]"
              >
                <Package className="h-4 w-4" />
                Track Orders
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
