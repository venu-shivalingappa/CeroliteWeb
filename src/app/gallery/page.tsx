import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look at Cerolite in the field — polished marble lobbies, granite installations, product systems and application closeups from real stone-care projects.",
};

const images = [
  { src: "/images/hero-lobby.jpg", alt: "Polished marble lobby floor", tall: true },
  { src: "/images/gallery-epoclear.jpg", alt: "Cerolite EpoClear premium epoxy system" },
  { src: "/images/gallery-lobby-arches.jpg", alt: "Luxury arched marble lobby", tall: true },
  { src: "/images/process-grout.jpg", alt: "Applying epoxy grout to marble joints" },
  { src: "/images/gallery-wine-stain.jpg", alt: "Wine spill resisted on sealed marble surface" },
  { src: "/images/lobby-chandelier.jpg", alt: "Chandelier lobby with polished marble inlay", tall: true },
  { src: "/images/gallery-marble-inlay.jpg", alt: "Decorative marble medallion inlay detail" },
  { src: "/images/application-epoclear.jpg", alt: "Professional applying epoxy on marble flooring" },
  { src: "/images/gallery-snowlike.jpg", alt: "Cerolite Snowlike S-Special mastic for white marble" },
  { src: "/images/interior-modern.jpg", alt: "Modern interior with glossy polished floor", tall: true },
  { src: "/images/gallery-kleanwell.jpg", alt: "Cerolite Klean Well granite and tile cleaner" },
  { src: "/images/process-tape.jpg", alt: "Floor protective tape being applied over granite" },
  { src: "/images/product-ceroflex.jpg", alt: "Cerolite Ceroflex EPU premium PU adhesive" },
  { src: "/images/gallery-ceropigo.jpg", alt: "Ceropigo colour paste range for polyester mastics" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-stone-200 bg-stone-100">
        <div className="container-px mx-auto max-w-4xl py-16 text-center">
          <span className="eyebrow">Gallery</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900 md:text-5xl">
            Cerolite in the Field
          </h1>
          <p className="mt-5 text-stone-600">
            Real projects, real products, real finishes &mdash; a look at what Cerolite systems
            deliver on marble, granite and tile installations across India.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto max-w-7xl">
          <FadeIn className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {images.map((img) => (
              <div
                key={img.src}
                className={`group relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 break-inside-avoid ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-stone-900/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100">
                  <p className="p-4 text-xs font-medium text-white">{img.alt}</p>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>
    </>
  );
}
