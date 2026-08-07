import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, ShieldCheck } from "lucide-react";
import WhyChoose from "@/components/WhyChoose";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Cerolite Chem India Pvt. Ltd., established 2021 in Bangalore, is an ISO 9001:2015 certified manufacturer of stone care and surface protection chemicals built with Italian technology.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-stone-200 bg-stone-100">
        <div className="container-px mx-auto max-w-4xl py-16 text-center">
          <span className="eyebrow">About Cerolite</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900 md:text-5xl">
            Build Your Dreams With Cerolite
          </h1>
          <p className="mt-5 text-stone-600">
            Cerolite Chem India Pvt. Ltd., established in 2021 in Bangalore, specializes in
            advanced stone care and surface protection solutions. The company operates with a
            strong commitment to quality and is certified under the ISO 9001:2015 Quality
            Management System.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/product-lineup.png"
              alt="Full range of Cerolite stone care and surface protection products"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain bg-stone-900 p-6"
            />
          </div>
          <div>
            <p className="text-stone-600">
              Developed with Italian technology and international collaboration, Cerolite
              combines global expertise with modern manufacturing to deliver high-performance
              products for marble, granite, natural stone and tiles. Today, Cerolite is trusted
              by architects, builders, contractors and stone professionals across India for
              delivering quality, performance and consistency.
            </p>
            <p className="mt-4 text-stone-600">
              Our product range spans marble joint fillers (mastics), epoxy glues, epoxy resins
              and hardeners, sealers, shiners and surface protectors, ready-to-use epoxy tile
              grout, tile clips and spacers, stone cleaners, protective tape, waterproofing
              solutions and speciality products for marble, granite, tiles and natural stone.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-stone-100">
        <div className="container-px mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8">
            <Target className="text-brand-maroon" size={28} />
            <h2 className="mt-4 text-lg font-bold text-stone-900">Our Mission</h2>
            <p className="mt-2 text-sm text-stone-600">
              To deliver innovative and high-quality stone care solutions using advanced
              technology and global collaboration while ensuring customer satisfaction,
              durability and reliability.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8">
            <Eye className="text-brand-maroon" size={28} />
            <h2 className="mt-4 text-lg font-bold text-stone-900">Our Vision</h2>
            <p className="mt-2 text-sm text-stone-600">
              To become a leading and trusted brand in stone care and surface solutions,
              recognized for innovation, premium quality and excellence in service.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8">
            <ShieldCheck className="text-brand-maroon" size={28} />
            <h2 className="mt-4 text-lg font-bold text-stone-900">Our Certification</h2>
            <p className="mt-2 text-sm text-stone-600">
              Cerolite is certified under the ISO 9001:2015 Quality Management System,
              ensuring consistent quality and reliability across every batch we manufacture.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why Choose Cerolite</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900">
              Key Product Advantages
            </h2>
          </div>
          <div className="mt-12">
            <WhyChoose />
          </div>
        </div>
      </section>
    </>
  );
}
