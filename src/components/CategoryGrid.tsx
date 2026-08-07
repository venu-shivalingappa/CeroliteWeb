import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/products";
import CategoryIcon from "./CategoryIcon";
import { StaggerGroup, StaggerItem } from "./motion/Stagger";

export default function CategoryGrid() {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat) => (
        <StaggerItem key={cat.slug} className="h-full">
          <Link href={`/products/${cat.slug}`} className="card-premium group flex h-full flex-col overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-maroon via-brand-green to-brand-blue opacity-80" />
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-maroon/10 text-brand-maroon transition-transform duration-500 group-hover:scale-110 group-hover:bg-brand-maroon group-hover:text-white">
                  <CategoryIcon name={cat.icon} size={24} />
                </span>
                <span className="text-xs font-bold text-stone-300">
                  {String(cat.number).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-stone-900">{cat.title}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-stone-600">{cat.intro}</p>
              <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-green">
                {cat.products.length} products
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
