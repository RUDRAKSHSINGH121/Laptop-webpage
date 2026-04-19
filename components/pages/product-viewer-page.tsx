"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { formatPrice } from "@/lib/format";
import type { LaptopProduct } from "@/lib/products";

const LaptopCanvas = dynamic(
  () => import("@/components/three/laptop-canvas").then((module) => module.LaptopCanvas),
  {
    ssr: false,
    loading: () => <div className="h-full min-h-[520px] rounded-[36px] bg-white/5" />
  }
);

const colors = ["space gray", "black", "silver"] as const;

type ProductViewerPageProps = {
  product: LaptopProduct;
};

export function ProductViewerPage({ product }: ProductViewerPageProps) {
  const [selectedColor, setSelectedColor] = useState<(typeof colors)[number]>("space gray");
  const [lidOpen, setLidOpen] = useState(true);
  const [screenOn, setScreenOn] = useState(true);
  const { addItem } = useCart();
  const isGaming = product.category === "Gaming";

  return (
    <div className="min-h-[calc(100vh-80px)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="glass-panel relative min-h-[620px] overflow-hidden rounded-[38px] border border-white/10 bg-black/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(83,183,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(141,77,255,0.18),transparent_30%)]" />
          <div className="absolute left-6 top-6 z-10 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-slate-300">
            Drag to rotate, scroll to zoom, click laptop to open
          </div>
          <div className="absolute inset-0">
            <LaptopCanvas
              color={selectedColor}
              interactive
              viewerMode
              lidOpen={lidOpen}
              onLidToggle={setLidOpen}
              screenOn={screenOn}
              gaming={isGaming}
              clickToToggle
            />
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass-panel rounded-[34px] border border-white/10 p-7">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{product.brand}</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{product.name}</h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">{product.description}</p>
            <p className="mt-6 text-3xl font-semibold text-cyan">{formatPrice(product.price)}</p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Choose finish</p>
              <div className="mt-3 flex gap-3">
                {colors.map((color) => {
                  const isActive = color === selectedColor;
                  return (
                    <motion.button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      whileTap={{ scale: 0.96 }}
                      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.28em] transition ${
                        isActive
                          ? "border-cyan/60 bg-white/10 text-white"
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-cyan/30 hover:text-white"
                      }`}
                    >
                      {color}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setLidOpen((current) => !current)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-cyan/40 hover:bg-white/10"
              >
                {lidOpen ? "Close Lid" : "Open Lid"}
              </button>
              <button
                type="button"
                onClick={() => setScreenOn((current) => !current)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-cyan/40 hover:bg-white/10"
              >
                {screenOn ? "Screen Off" : "Screen On"}
              </button>
              <button
                type="button"
                onClick={() => addItem(product, selectedColor)}
                className="rounded-full bg-gradient-to-r from-accent via-cyan to-violet px-4 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950"
              >
                Add to Cart
              </button>
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                href="/"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:border-cyan/40 hover:bg-white/10"
              >
                Back Home
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-[34px] border border-white/10 p-7">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Core Specs</p>
            <div className="mt-5 grid gap-4">
              {[
                ["CPU", product.cpu],
                ["GPU", product.gpu],
                ["RAM", product.ram],
                ["Storage", product.storage],
                ["Display", product.display],
                ["Refresh", product.refreshRate]
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</span>
                  <span className="text-sm text-white">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Showcase Mode</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {isGaming
                  ? "RGB keyboard glow is active for this gaming model, with animated lighting across the deck."
                  : "The keyboard uses a refined studio backlight to keep the product stage clean and premium."}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
