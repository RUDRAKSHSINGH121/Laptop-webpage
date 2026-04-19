"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { formatPrice } from "@/lib/format";
import type { LaptopProduct } from "@/lib/products";
import { hoverSpring, premiumEaseSoft } from "@/lib/motion";

type ProductGridProps = {
  products: LaptopProduct[];
};

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="glass-panel rounded-[32px] border border-dashed border-white/10 px-8 py-16 text-center">
        <p className="text-2xl font-semibold text-white">No laptops match this setup</p>
        <p className="mt-3 text-sm text-slate-400">
          Adjust the price ceiling, switch brands, or try a different performance category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} delay={index * 0.06} />
      ))}
    </div>
  );
}

function ProductCard({ product, delay }: { product: LaptopProduct; delay: number }) {
  const { addItem } = useCart();
  const [glowPosition, setGlowPosition] = useState({ x: "50%", y: "30%" });
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 140, damping: 24, mass: 0.9 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 140, damping: 24, mass: 0.9 });

  return (
    <Reveal delay={delay}>
      <motion.article
        className="group relative overflow-hidden rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.025))] p-5 backdrop-blur-2xl"
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          willChange: "transform"
        }}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
          const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

          rotateXRaw.set(offsetY * -8);
          rotateYRaw.set(offsetX * 11);
          setGlowPosition({
            x: `${((event.clientX - rect.left) / rect.width) * 100}%`,
            y: `${((event.clientY - rect.top) / rect.height) * 100}%`
          });
        }}
        onMouseLeave={() => {
          rotateXRaw.set(0);
          rotateYRaw.set(0);
          setGlowPosition({ x: "50%", y: "30%" });
        }}
        whileHover={{
          y: -8,
          scale: 1.008,
          boxShadow: `0 28px 72px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.06)`
        }}
        initial={{
          boxShadow: "0 20px 56px rgba(0,0,0,0.2)"
        }}
        transition={hoverSpring}
      >
        <div className="pointer-events-none absolute inset-0 rounded-[34px] border border-white/8" />
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: glowPosition.x === "50%" ? 0 : 1 }}
          transition={{ duration: 0.45, ease: premiumEaseSoft }}
          style={{
            background: `radial-gradient(circle at ${glowPosition.x} ${glowPosition.y}, rgba(255,255,255,0.09), transparent 28%)`
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-8 top-0 h-24 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.1), transparent 70%)" }}
        />
        <motion.div
          className="pointer-events-none absolute inset-[1px] rounded-[33px]"
          animate={{ opacity: glowPosition.x === "50%" ? 0 : 1 }}
          transition={{ duration: 0.5, ease: premiumEaseSoft }}
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.08), transparent 34%, transparent 66%, rgba(255,255,255,0.04))"
          }}
        />

        <div
          className="relative overflow-hidden rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,14,24,0.96),rgba(7,10,18,0.84))]"
          style={{ transform: "translateZ(38px)" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background: "radial-gradient(circle at 50% 15%, rgba(255,255,255,0.08), transparent 48%)"
            }}
          />
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-slate-200">
              {product.category}
            </span>
            <span
              className="h-2.5 w-2.5 rounded-full bg-white/70"
            />
          </div>
          <motion.div whileHover={{ scale: 1.055 }} transition={{ duration: 0.85, ease: premiumEaseSoft }}>
            <Image src={product.image} alt={product.name} width={800} height={600} className="h-60 w-full object-cover" />
          </motion.div>
          <div className="absolute inset-x-5 bottom-5 z-10 translate-y-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Link
              href={`/laptops/${product.slug}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-[rgba(10,14,24,0.74)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xl transition hover:bg-[rgba(255,255,255,0.08)]"
            >
              View Details
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative mt-5" style={{ transform: "translateZ(26px)" }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{product.brand}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{product.name}</h3>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.045] px-3 py-2 text-right">
              <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Price</p>
              <p className="mt-1 text-lg font-semibold text-white">{formatPrice(product.price)}</p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-300">{product.description}</p>

          <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
            {[
              { label: "RAM", value: product.ram },
              { label: "GPU", value: product.gpu },
              { label: "CPU", value: product.cpu }
            ].map((item) => (
              <motion.div
                key={item.label}
                className="rounded-[22px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.065),rgba(255,255,255,0.025))] p-3"
                whileHover={{ y: -2 }}
                transition={hoverSpring}
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                <p className="mt-2 text-sm text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <motion.button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.045] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/[0.08]"
              whileTap={{ scale: 0.985 }}
              whileHover={{ scale: 1.015 }}
              transition={hoverSpring}
              onClick={() => addItem(product)}
            >
              Add to Cart
            </motion.button>
            <div className="flex-1 rounded-full border border-white/8 bg-black/20 px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-slate-500">
              Hover to reveal
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
