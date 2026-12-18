"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Product, PRODUCTS } from "@/data/products";

export type ThemeId = "obsidian" | "sapphire" | "platinum";

export interface CartItem {
  productId: string;
  colorway: string;
  quantity: number;
}

export type OrderStatus =
  | "Order Placed"
  | "Acoustic QA"
  | "Shipped"
  | "Delivered";

export interface OrderItem {
  productId: string;
  name: string;
  colorway: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  trackingNumber: string;
  estimatedDelivery: string;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  shippingMethod: "standard" | "express";
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
}

interface ToastState {
  id: number;
  message: string;
  subtext?: string;
}

interface StoreContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  promoCode: string;
  discountRate: number;
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  toast: ToastState | null;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, colorway?: string, quantity?: number) => void;
  removeFromCart: (productId: string, colorway: string) => void;
  updateQuantity: (productId: string, colorway: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  placeOrder: (payload: {
    shippingAddress: Order["shippingAddress"];
    shippingMethod: "standard" | "express";
  }) => Order;
  advanceOrderStatus: (orderId: string) => void;
  cartCount: number;
  cartSubtotal: number;
  showToast: (message: string, subtext?: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const SAMPLE_ORDERS: Order[] = [
  {
    id: "SNY-849201",
    date: "2026-12-04",
    status: "Shipped",
    trackingNumber: "1Z999AA1019283746",
    estimatedDelivery: "Dec 12, 2026",
    shippingAddress: {
      fullName: "Alex Mercer",
      email: "alex.mercer@studio.io",
      address: "742 Evergreen Terrace, Suite 4B",
      city: "San Francisco",
      postalCode: "94107",
      country: "United States",
    },
    shippingMethod: "express",
    items: [
      {
        productId: "wh-1000xm6",
        name: "Sony WH-1000XM6",
        colorway: "Matte Obsidian",
        price: 449,
        quantity: 1,
        image: "/frames/ezgif-frame-001.jpg",
      },
    ],
    subtotal: 449,
    discount: 0,
    shippingCost: 0,
    tax: 35.92,
    total: 484.92,
  },
];

const STORAGE_KEY = "sony_xm6_store_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("obsidian");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["wh-1000xm6-studio"]);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) {
          setOrders(parsed.orders);
        }
        if (typeof parsed.promoCode === "string") setPromoCode(parsed.promoCode);
        if (typeof parsed.discountRate === "number")
          setDiscountRate(parsed.discountRate);
        if (
          parsed.theme === "obsidian" ||
          parsed.theme === "sapphire" ||
          parsed.theme === "platinum"
        ) {
          setThemeState(parsed.theme);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Apply theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme,
          cart,
          wishlist,
          orders,
          promoCode,
          discountRate,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [theme, cart, wishlist, orders, promoCode, discountRate, hydrated]);

  const setTheme = (nextTheme: ThemeId) => {
    setThemeState(nextTheme);
    const labelMap: Record<ThemeId, string> = {
      obsidian: "Matte Obsidian",
      sapphire: "Midnight Sapphire",
      platinum: "Platinum Silver",
    };
    showToast(`Theme: ${labelMap[nextTheme]}`, "Appearance updated");
  };

  // Keyboard shortcut Cmd+K / Ctrl+K for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = (message: string, subtext?: string) => {
    const id = Date.now();
    setToast({ id, message, subtext });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3200);
  };

  const addToCart = (product: Product, colorway?: string, quantity = 1) => {
    const chosenColor = colorway || product.colorways[0]?.name || "Standard";
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id && item.colorway === chosenColor
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { productId: product.id, colorway: chosenColor, quantity }];
    });
    showToast(`Added ${product.name}`, `${chosenColor} · Qty ${quantity}`);
  };

  const removeFromCart = (productId: string, colorway: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.colorway === colorway)
      )
    );
  };

  const updateQuantity = (
    productId: string,
    colorway: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, colorway);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.colorway === colorway
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode("");
    setDiscountRate(0);
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(
          `Removed from Wishlist`,
          product ? product.name : undefined
        );
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved to Wishlist`, product ? product.name : undefined);
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "SILENCE10") {
      setPromoCode(normalized);
      setDiscountRate(0.1);
      showToast("Promo applied: SILENCE10", "10% discount activated");
      return { ok: true, message: "10% off applied (SILENCE10)" };
    }
    if (normalized === "SONYVIP") {
      setPromoCode(normalized);
      setDiscountRate(0.15);
      showToast("Promo applied: SONYVIP", "15% VIP discount activated");
      return { ok: true, message: "15% VIP off applied (SONYVIP)" };
    }
    if (normalized === "") {
      setPromoCode("");
      setDiscountRate(0);
      return { ok: true, message: "Promo code cleared" };
    }
    return {
      ok: false,
      message: "Invalid code. Try SILENCE10 or SONYVIP.",
    };
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartSubtotal = cart.reduce((acc, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.productId);
    return acc + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const placeOrder: StoreContextType["placeOrder"] = ({
    shippingAddress,
    shippingMethod,
  }) => {
    const items: OrderItem[] = cart
      .map((c) => {
        const prod = PRODUCTS.find((p) => p.id === c.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          colorway: c.colorway,
          price: prod.price,
          quantity: c.quantity,
          image: prod.image,
        };
      })
      .filter((x): x is OrderItem => Boolean(x));

    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = Number((subtotal * discountRate).toFixed(2));
    const shippingCost =
      shippingMethod === "express" ? 25 : subtotal >= 250 ? 0 : 15;
    const tax = Number(((subtotal - discount) * 0.08).toFixed(2));
    const total = Number(
      (subtotal - discount + shippingCost + tax).toFixed(2)
    );

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      id: `SNY-${randomNum}`,
      date: new Date().toISOString().split("T")[0],
      status: "Order Placed",
      trackingNumber: `1Z999AA${Math.floor(1000000000 + Math.random() * 8999999999)}`,
      estimatedDelivery:
        shippingMethod === "express" ? "2 Business Days" : "4–5 Business Days",
      shippingAddress,
      shippingMethod,
      items,
      subtotal,
      discount,
      shippingCost,
      tax,
      total,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Order ${newOrder.id} Confirmed`, "Thank you for choosing Sony Audio");
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string) => {
    const flow: OrderStatus[] = [
      "Order Placed",
      "Acoustic QA",
      "Shipped",
      "Delivered",
    ];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = flow.indexOf(o.status);
        const next = flow[Math.min(flow.length - 1, idx + 1)];
        return { ...o, status: next };
      })
    );
  };

  return (
    <StoreContext.Provider
      value={{
        theme,
        setTheme,
        cart,
        wishlist,
        orders,
        promoCode,
        discountRate,
        cartOpen,
        wishlistOpen,
        searchOpen,
        toast,
        setCartOpen,
        setWishlistOpen,
        setSearchOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyPromoCode,
        placeOrder,
        advanceOrderStatus,
        cartCount,
        cartSubtotal,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
