"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { StoreProvider } from "@/context/StoreContext";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import SearchModal from "@/components/SearchModal";
import ToastNotification from "@/components/ToastNotification";

export default function StoreShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        {children}
        <CartDrawer />
        <WishlistDrawer />
        <SearchModal />
        <ToastNotification />
      </StoreProvider>
    </MotionConfig>
  );
}
