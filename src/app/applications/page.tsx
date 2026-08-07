import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Home,
  Building2,
  Hotel,
  HeartPulse,
  ShoppingBag,
  Plane,
  Factory,
  Palmtree,
  Landmark,
  Mountain,
  Layers,
  Sparkles,
  Grid3x3,
  ArrowRight,
} from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Cerolite stone care systems are engineered for residential, commercial, hospitality, healthcare, retail, aviation and industrial projects — on marble, granite, natural stone and tiles.",
};

const industries = [
  { icon: Home, title: "Residential", text: "Homes and apartments where flooring needs to look flawless and stay that way for decades." },
  { icon: Building2, title: "Commercial", text: "Offices and corporate spaces demanding high-traffic durability without compromising finish." },
  { icon: Hotel, title: "Luxury Hotels", text: "Lobbies and suites where a mirror-polished floor is part of the guest experience." },
  { icon: HeartPulse, title: "Hospitals", text: "Hygienic, easy-to-clean surfaces engineered for demanding healthcare environments." },
  { icon: ShoppingBag, title: "Shopping Malls", text: "Large-format flooring that withstands relentless footfall and stays presentation-ready." },
  { icon: Plane, title: "Airports", text: "Heavy-duty terminal flooring systems built for 24/7 traffic and rigorous maintenance." },
  { icon: Factory, title: "Industrial Buildings", text: "Protective coatings and sealers for facilities exposed to chemicals, oil and heavy use." },
  { icon: Palmtree, title: "Luxury Villas", text: "Bespoke stone finishes for private residences where every surface is a statement." },
  { icon: Landmark, title: "Architectural Projects", text: "Facades, cladding and heritage stonework restored and protected to specification." },
];

const materials = [
  { icon: Mountain, title: "Natural Stone", text: "Sandstone, travertine, slate and limestone — densified, sealed and enhanced." },
  { icon: Layers, title: "Granite", text: "Joint fillers, polishing powders and cleaners engineered for granite's density." },
  { icon: Sparkles, title: "Marble", text: "The heart of the Cerolite range — epoxy systems, densifiers and shiners for marble." },
  { icon: Grid3x3, title: "Tiles", text: "Epoxy and cementitious grouts, PU adhesive and levelling systems for every tile type." },
];

export default function ApplicationsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <Image
          src="/images/interior-modern.jpg"
          alt="Modern interior finished with Cerolite stone care systems"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/80 to-stone-900/60" />
        <div className="container-px relative mx-auto max-w-4xl py-24 text-center">
          <span className="eyebrow text-brand-green">Where Cerolite Performs</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold md:text-6xl">
            Built for Every Surface, Every Project
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-stone-300">
            From private villas to international airports, Cerolite systems are specified
            wherever stone and tile need to perform under real-world pressure.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto max-w-7xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Industries</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              Specified Across Every Sector
            </h2>
          </FadeIn>
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <StaggerItem key={ind.title}>
                <div className="card-premium group h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blueDark transition-colors duration-500 group-hover:bg-brand-blue group-hover:text-white">
                    <ind.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-bold text-stone-900">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{ind.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-y bg-stone-100">
        <div className="container-px mx-auto max-w-7xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Materials</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              Engineered for the Stone You Work With
            </h2>
          </FadeIn>
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m) => (
              <StaggerItem key={m.title}>
                <div className="card-premium h-full p-7 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-maroon/10 text-brand-maroon">
                    <m.icon size={26} />
                  </span>
                  <h3 className="mt-5 font-bold text-stone-900">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{m.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-y bg-brand-maroon">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center gap-6 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Not sure which system fits your project?
          </h2>
          <p className="max-w-xl text-white/90">
            Tell us about your surface and application, and our technical team will recommend
            the right Cerolite system.
          </p>
          <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-maroon transition hover:bg-stone-100 inline-flex items-center gap-2">
            Get Technical Guidance <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
