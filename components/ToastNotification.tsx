"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ToastNotification() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-[95] flex items-center gap-3 rounded-2xl border border-[#00D6FF]/35 bg-[#0A0A0E]/95 px-4 py-3 text-white shadow-[0_16px_48px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D6FF]" />
          <div>
            <p className="text-xs font-semibold">{toast.message}</p>
            {toast.subtext && (
              <p className="text-[11px] text-white/55">{toast.subtext}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
