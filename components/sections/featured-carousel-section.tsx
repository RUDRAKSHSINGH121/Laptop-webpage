"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { formatPrice } from "@/lib/format";
import type { LaptopProduct } from "@/lib/products";
import { hoverSpring, premiumEase, premiumEaseSoft } from "@/lib/motion";
import { Reveal } from "@/components/ui/reveal";

type FeaturedCarouselSectionProps = {
  products: LaptopProduct[];
};

export function FeaturedCarouselSection({ products }: FeaturedCarouselSectionProps) {
  const featured = products.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % featured.length);
    }, 5600);

    return () => window.clearInterval(timer);
  }, [featured.length]);

  const active = featured[activeIndex];

  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">Featured Laptops</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
              The hero products buyers remember after one scroll
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            A focused carousel keeps the page fast while giving each flagship enough space to feel aspirational,
            premium, and easy to compare.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[38px] border border-white/8 p-6 shadow-panel sm:p-8">
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background: `radial-gradient(circle at 18% 15%, rgba(255,255,255,0.08), transparent 24%), radial-gradient(circle at 85% 20%, ${active.accent}18, transparent 24%)`
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 18, x: 14, scale: 0.992 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, x: -10, scale: 0.992 }}
                transition={{ duration: 0.78, ease: premiumEaseSoft }}
                className="relative grid gap-8 xl:grid-cols-[0.98fr_1.02fr]"
              >
                <div className="relative overflow-hidden rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,14,24,0.96),rgba(10,14,20,0.8))]">
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{ background: `radial-gradient(circle at 50% 14%, rgba(255,255,255,0.08), transparent 42%)` }}
                  />
                  <Image
                    src={active.image}
                    alt={active.name}
                    width={1200}
                    height={900}
                    className="h-full min-h-[320px] w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-slate-300">
                      {active.brand}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-slate-300">
                      {active.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-4xl font-semibold text-white">{active.name}</h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">{active.description}</p>
                  <p className="mt-6 text-3xl font-semibold text-white">{formatPrice(active.price)}</p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      ["CPU", active.cpu],
                      ["GPU", active.gpu],
                      ["RAM", active.ram],
                      ["Display", `${active.display} · ${active.refreshRate}`]
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[24px] border border-white/8 bg-white/[0.045] p-4">
                        <p className="text-[10px] uppercase tracking-[0.32em] text-slate-500">{label}</p>
                        <p className="mt-2 text-sm text-white">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <MagneticButton href={`/laptops/${active.slug}`}>
                      View Details
                      <ArrowRightIcon className="h-4 w-4" />
                    </MagneticButton>
                    <MagneticButton href="/#collections" variant="secondary">
                      Explore Full Range
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="space-y-4">
            {featured.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.button
                  key={product.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ y: -3, scale: 1.008 }}
                  whileTap={{ scale: 0.992 }}
                  transition={hoverSpring}
                  className={`glass-panel group w-full rounded-[30px] border p-4 text-left transition ${
                    isActive
                      ? "border-white/16 bg-white/[0.08]"
                      : "border-white/8 hover:bg-white/[0.045]"
                  }`}
                >
                  <motion.div
                    className="flex items-center gap-4"
                    animate={isActive ? { opacity: 1 } : { opacity: 0.92 }}
                    transition={{ duration: 0.45, ease: premiumEase }}
                  >
                    <div className="relative h-20 w-24 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.32em] text-slate-500">{product.brand}</p>
                      <p className="mt-2 text-lg font-semibold text-white">{product.name}</p>
                      <p className="mt-1 truncate text-sm text-slate-400">{product.cpu}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">{formatPrice(product.price)}</p>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-slate-500">
                        {isActive ? "Now Showing" : "Select"}
                      </p>
                    </div>
                  </motion.div>
                </motion.button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
