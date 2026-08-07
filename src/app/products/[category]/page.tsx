import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { categories, getCategory } from "@/lib/products";
import CategoryIcon from "@/components/CategoryIcon";
import ProductCard from "@/components/ProductCard";
import FadeIn from "@/components/motion/FadeIn";
import { ProductListJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.title,
    description: `${category.intro} ${category.products.length} products available. View specifications, applications and packing.`,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const index = categories.findIndex((c) => c.slug === category.slug);
  const prev = categories[index - 1];
  const next = categories[index + 1];

  return (
    <>
      <ProductListJsonLd categoryTitle={category.title} products={category.products} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: category.title, url: `/products/${category.slug}` },
        ]}
      />

      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="noise-overlay absolute inset-0 pointer-events-none" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-brand-maroon/20 blur-3xl" />
        <div className="container-px relative mx-auto max-w-7xl py-16 md:py-20">
          <Link href="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-stone-300 hover:text-white">
            <ArrowLeft size={14} /> All Categories
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green text-white">
              <CategoryIcon name={category.icon} size={30} />
            </span>
            <div>
              <span className="eyebrow text-brand-green">Category {String(category.number).padStart(2, "0")}</span>
              <h1 className="font-display text-3xl font-extrabold md:text-5xl">{category.title}</h1>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-lg text-stone-300">{category.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {category.benefits.map((b) => (
              <span key={b} className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold">
                <CheckCircle2 size={13} className="text-brand-green" />
                {b}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <span className="text-sm font-semibold text-stone-400">{category.products.length} products in this category</span>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
          {category.products.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>
      </section>

      <FadeIn className="border-t border-stone-200 bg-stone-100">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          {prev ? (
            <Link href={`/products/${prev.slug}`} className="flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-brand-maroon">
              <ArrowLeft size={14} /> {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/products/${next.slug}`} className="flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-brand-maroon">
              {next.title} <ArrowRight size={14} />
            </Link>
          ) : <span />}
        </div>
      </FadeIn>
    </>
  );
}
