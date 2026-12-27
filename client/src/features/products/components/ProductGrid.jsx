import React from "react";
import ProductCard from "./ProductCard";

/**
 * Clean Studio Product Showcase Grid Section.
 */
const ProductGrid = ({ products, onOpenProduct }) => {
  return (
    <section
      id="product-showcase-grid"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Collection Sub-Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#0A2540]/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
            Product Showcase
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-3xl">
            Built for Strength. Finished for Impact.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0A2540]/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#0A2540] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#1883D8]" />
            {products.length} {products.length === 1 ? "Creation" : "Creations"}
          </span>
          <span className="hidden text-xs text-slate-500 sm:inline">
            Click any bag to inspect full view
          </span>
        </div>
      </div>

      {/* Product Cards Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((item, idx) => (
            <ProductCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={onOpenProduct}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-[#0A2540]/20 bg-white p-12 text-center">
          <p className="text-base font-semibold text-[#0A2540]">
            Product showcase is being updated.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Contact us directly to view our latest samples and custom packaging
            options.
          </p>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
