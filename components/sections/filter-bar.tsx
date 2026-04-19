"use client";

import { motion } from "framer-motion";
import type { ProductCategory } from "@/lib/products";

type FilterBarProps = {
  maxPrice: number;
  selectedBrand: string;
  selectedCategory: ProductCategory | "All";
  brands: string[];
  onPriceChange: (value: number) => void;
  onBrandChange: (value: string) => void;
  onCategoryChange: (value: ProductCategory | "All") => void;
};

const categories: Array<ProductCategory | "All"> = ["All", "Gaming", "Student", "Professional"];

export function FilterBar({
  maxPrice,
  selectedBrand,
  selectedCategory,
  brands,
  onPriceChange,
  onBrandChange,
  onCategoryChange
}: FilterBarProps) {
  return (
    <div className="glass-panel rounded-[32px] border border-white/8 p-6">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Price Range</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Up to ${maxPrice}</h3>
            </div>
            <p className="text-sm text-slate-400">Premium machines tailored to your workload.</p>
          </div>
          <input
            type="range"
            min={1200}
            max={3000}
            step={100}
            value={maxPrice}
            onChange={(event) => onPriceChange(Number(event.target.value))}
            className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-slate-500">Brand</span>
            <select
              value={selectedBrand}
              onChange={(event) => onBrandChange(event.target.value)}
              className="mt-3 w-full rounded-2xl border border-white/8 bg-white/[0.045] px-4 py-3 text-sm text-white outline-none transition focus:border-white/18"
            >
              <option value="All">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>

          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-slate-500">Categories</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = category === selectedCategory;
                return (
                  <motion.button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
                      isActive
                        ? "border border-white/12 bg-white text-slate-950"
                        : "border border-white/8 bg-white/[0.045] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                    }`}
                    whileTap={{ scale: 0.97 }}
                  >
                    {category}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
