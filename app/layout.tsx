import type { Metadata } from "next";
import "./globals.css";
import StoreShell from "@/components/StoreShell";

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 — Silence, Perfected.",
  description:
    "Flagship wireless noise-cancelling headphones, re-engineered for studio-grade clarity, adaptive isolation, and effortless all-day comfort.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-[#050505] text-white/90 antialiased selection:bg-[#0050FF]/40 selection:text-white">
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
