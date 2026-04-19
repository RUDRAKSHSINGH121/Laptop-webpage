"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { brands, products, type ProductCategory } from "@/lib/products";
import { HeroSection } from "@/components/sections/hero-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { FeaturedCarouselSection } from "@/components/sections/featured-carousel-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import { FilterBar } from "@/components/sections/filter-bar";
import { ProductGrid } from "@/components/sections/product-grid";
import { Reveal } from "@/components/ui/reveal";

export function HomePage() {
  const [maxPrice, setMaxPrice] = useState(3000);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "All">("All");
  const deferredPrice = useDeferredValue(maxPrice);

  const filteredProducts = products.filter((product) => {
    const matchesPrice = product.price <= deferredPrice;
    const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand;
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

    return matchesPrice && matchesBrand && matchesCategory;
  });

  return (
    <div className="pb-16">
      <HeroSection />
      <WhyChooseUsSection />
      <FeaturedCarouselSection products={products} />
      <ReviewsSection />
      <CtaBannerSection />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-sm tracking-[0.28em] text-slate-500">Shop The Full Range</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Precision-built machines for every type of power user
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-400">
              Once the landing page has done its job, this section lets visitors filter by price, brand, and use case
              to move from inspiration to a clear product decision.
            </p>
          </div>
        </Reveal>

        <FilterBar
          maxPrice={maxPrice}
          selectedBrand={selectedBrand}
          selectedCategory={selectedCategory}
          brands={brands}
          onPriceChange={setMaxPrice}
          onBrandChange={setSelectedBrand}
          onCategoryChange={setSelectedCategory}
        />

        <div id="collections" className="mt-8">
          <ProductGrid products={filteredProducts} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="glass-panel rounded-[36px] border border-white/8 p-8">
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">Immersive Commerce</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">A storefront that feels engineered, not templated</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Layered materials, disciplined motion, and scene-based 3D create a premium path from discovery to
              decision.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { title: "Page Motion", value: "Refined, low-friction transitions" },
                { title: "Responsive 3D", value: "Fast-loading product scenes" },
                { title: "Cart UX", value: "Quiet, polished slide-in checkout preview" }
              ].map((item) => (
                <div key={item.title} className="rounded-[24px] border border-white/8 bg-white/[0.045] p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{item.title}</p>
                  <p className="mt-2 text-sm text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal id="viewer" className="glass-panel rounded-[36px] border border-white/8 p-8" delay={0.1}>
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">3D Product Viewer</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">Open, orbit, zoom, and switch finishes</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              The dedicated viewer route gives customers a focused full-screen product stage with finish selection and
              laptop lid animation.
            </p>
            <Link
              href="/laptops/onyx-pro-15"
              className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-950 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
            >
              Launch Viewer
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
