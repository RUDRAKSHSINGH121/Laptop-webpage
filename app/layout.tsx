import type { Metadata } from "next";
import "./globals.css";
import { CartSheet } from "@/components/cart/cart-sheet";
import { Navbar } from "@/components/layout/navbar";
import { CartProvider } from "@/components/providers/cart-provider";

export const metadata: Metadata = {
  title: "LUXEWARE | Premium 3D Laptop Store",
  description: "A futuristic premium e-commerce experience for high-performance laptops."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="relative min-h-screen overflow-hidden">
            <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(115,153,220,0.18),transparent_24%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.08),transparent_18%),linear-gradient(180deg,#080b12_0%,#05070d_100%)]" />
            <div className="pointer-events-none fixed inset-0 -z-10 opacity-50 [background:linear-gradient(180deg,rgba(255,255,255,0.03),transparent_18%)]" />
            <Navbar />
            <main>{children}</main>
            <CartSheet />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
