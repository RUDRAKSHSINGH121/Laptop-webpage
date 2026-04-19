"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/providers/cart-provider";
import { CartIcon } from "@/components/ui/icons";

export function Navbar() {
  const { totalItems, openCart } = useCart();

  return (
    <motion.header
      className="sticky top-0 z-30 bg-[rgba(5,7,12,0.58)] backdrop-blur-2xl"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-white">LX</span>
          </span>
          <div>
            <p className="font-display text-sm tracking-[0.24em] text-slate-200">LUXEWARE</p>
            <p className="text-xs text-slate-500">Premium laptop store</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-2 py-2 text-sm text-slate-300 md:flex">
          <Link href="/#featured" className="rounded-full px-4 py-2 transition hover:bg-white/[0.05] hover:text-white">
            Featured
          </Link>
          <Link href="/#collections" className="rounded-full px-4 py-2 transition hover:bg-white/[0.05] hover:text-white">
            Collections
          </Link>
          <Link href="/#viewer" className="rounded-full px-4 py-2 transition hover:bg-white/[0.05] hover:text-white">
            3D Viewer
          </Link>
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="group relative inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/[0.08]"
        >
          <CartIcon className="h-5 w-5 transition group-hover:text-white" />
          <span className="hidden sm:inline">Cart</span>
          <motion.span
            key={totalItems}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-slate-950"
          >
            {totalItems}
          </motion.span>
        </button>
      </div>
    </motion.header>
  );
}
