"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/components/providers/cart-provider";
import { formatPrice } from "@/lib/format";

export function CartSheet() {
  const { isOpen, closeCart, items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-label="Close cart"
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-white/10 bg-[rgba(8,10,28,0.92)] p-6 shadow-panel backdrop-blur-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 110, damping: 18 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-cyan/70">Cart</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Your Selected Machines</h2>
              </div>
              <button
                type="button"
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 transition hover:border-cyan/50 hover:text-white"
                onClick={closeCart}
              >
                Close
              </button>
            </div>

            <div className="mt-8 flex-1 space-y-4 overflow-y-auto pr-1">
              {items.length === 0 ? (
                <div className="glass-panel flex h-full flex-col items-center justify-center rounded-[28px] border border-dashed border-white/10 px-8 text-center">
                  <p className="text-lg text-white">Your cart is empty</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Add a flagship laptop to see the slide-in cart interactions.
                  </p>
                </div>
              ) : null}

              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.selectedColor}`}
                  className="glass-panel rounded-[28px] border border-white/10 p-4"
                >
                  <div className="flex gap-4">
                    <div className="relative h-20 w-24 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">
                            {item.selectedColor}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-cyan">{formatPrice(item.price)}</p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-white/10 bg-black/20">
                          <button
                            type="button"
                            className="px-3 py-1.5 text-slate-300 transition hover:text-white"
                            onClick={() => updateQuantity(item.slug, item.selectedColor, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="min-w-10 text-center text-sm text-white">{item.quantity}</span>
                          <button
                            type="button"
                            className="px-3 py-1.5 text-slate-300 transition hover:text-white"
                            onClick={() => updateQuantity(item.slug, item.selectedColor, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-xs uppercase tracking-[0.2em] text-slate-400 transition hover:text-white"
                          onClick={() => removeItem(item.slug, item.selectedColor)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-panel mt-6 rounded-[28px] border border-white/10 p-5">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Estimated subtotal</span>
                <span className="text-xl font-semibold text-white">{formatPrice(subtotal)}</span>
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-full bg-gradient-to-r from-accent via-cyan to-violet px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-950 transition hover:shadow-[0_0_35px_rgba(83,183,255,0.35)]"
              >
                Checkout Preview
              </button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
