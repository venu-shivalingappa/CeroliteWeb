import Image from "next/image";
import type { Product } from "@/lib/products";
import { Package, Palette, Clock, Ruler, MapPinned } from "lucide-react";
import FadeIn from "./motion/FadeIn";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <FadeIn delay={Math.min(index, 6) * 0.05}>
      <article id={product.slug} className="card-premium group scroll-mt-28 overflow-hidden">
        <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#f3f2ee_0%,_#e7e4dd_70%,_#dcd8cf_100%)]">
          <div className="absolute bottom-6 h-6 w-32 rounded-full bg-stone-900/10 blur-lg" />
          <div className="relative h-[85%] w-[85%] transition-transform duration-500 ease-out group-hover:scale-[1.08]">
            <Image
              src={product.image}
              alt={`${product.name} — Cerolite`}
              fill
              sizes="(min-width: 1024px) 400px, 50vw"
              className="object-contain drop-shadow-[0_18px_20px_rgba(28,27,25,0.22)]"
            />
          </div>
          {product.code && (
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-brand-blueDark shadow-sm backdrop-blur">
              {product.code}
            </span>
          )}
        </div>

        <div className="p-7">
          <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">{product.description}</p>

          <dl className="spec-grid mt-5 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-stone-100 pt-4 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-1.5">
                <MapPinned size={12} /> Application
              </dt>
              <dd>{product.applications}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5">
                <Package size={12} /> Packing
              </dt>
              <dd>{product.packing}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5">
                <Palette size={12} /> Colour / Sizes
              </dt>
              <dd>{product.colour}</dd>
            </div>
            {product.sizes ? (
              <div>
                <dt className="flex items-center gap-1.5">
                  <Ruler size={12} /> Available Sizes
                </dt>
                <dd>{product.sizes}</dd>
              </div>
            ) : (
              <div>
                <dt className="flex items-center gap-1.5">
                  <Clock size={12} /> Shelf Life
                </dt>
                <dd>{product.shelfLife}</dd>
              </div>
            )}
          </dl>
          {product.coverage && (
            <p className="mt-3 text-xs font-medium text-brand-greenDark">Coverage: {product.coverage}</p>
          )}
        </div>
      </article>
    </FadeIn>
  );
}
