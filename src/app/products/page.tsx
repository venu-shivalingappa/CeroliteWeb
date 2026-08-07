import type { Metadata } from "next";
import CategoryGrid from "@/components/CategoryGrid";
import { totalProductCount, categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Cerolite's full range of stone care chemicals: epoxy glues, marble epoxy systems, densifiers, shiners, sealers, epoxy grouts, tile adhesive, cleaners and more across 13 categories.",
};

export default function ProductsPage() {
  return (
    <section className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Product Catalogue</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900">
            {totalProductCount}+ Products Across {categories.length} Categories
          </h1>
          <p className="mt-4 text-stone-600">
            Everything you need for marble, granite, tile and natural stone &mdash; from repair
            and installation to protection, polishing, cleaning and waterproofing.
          </p>
        </div>
        <div className="mt-14">
          <CategoryGrid />
        </div>
      </div>
    </section>
  );
}
