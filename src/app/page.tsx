import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ImageIcon, HelpCircle, ShieldCheck, Factory } from "lucide-react";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import WhyChoose from "@/components/WhyChoose";
import DealerNetworkMap from "@/components/DealerNetworkMap";
import FadeIn from "@/components/motion/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

const exploreLinks = [
  { href: "/applications", icon: Factory, title: "Applications", text: "Industries and materials we serve" },
  { href: "/gallery", icon: ImageIcon, title: "Gallery", text: "Real projects and finishes" },
  { href: "/certifications", icon: ShieldCheck, title: "Certifications", text: "ISO 9001:2015 & standards" },
  { href: "/faq", icon: HelpCircle, title: "FAQ", text: "Answers to common questions" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* About snippet */}
      <section className="section-y bg-white">
        <div className="container-px mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <span className="eyebrow">About Cerolite</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              Protecting the beauty of natural stone since 2021
            </h2>
            <p className="mt-5 text-stone-600">
              Cerolite Chem India Pvt. Ltd., established in 2021 in Bangalore, specializes in
              advanced stone care and surface protection solutions. Certified under the ISO
              9001:2015 Quality Management System, and developed with Italian technology and
              international collaboration, Cerolite combines global expertise with modern
              manufacturing to deliver high-performance products for marble, granite, natural
              stone and tiles.
            </p>
            <p className="mt-4 text-stone-600">
              Today, Cerolite is trusted by architects, builders, contractors and stone
              professionals across India for delivering quality, performance and consistency.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Marble joint fillers (mastics) & epoxy glues",
                "Epoxy resins, hardeners & premium epoxy systems",
                "Sealers, shiners & surface protectors",
                "Ready-to-use epoxy tile grout & PU tile adhesive",
                "Stone cleaners, tile clips, spacers & waterproofing",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-green" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-primary mt-8">
              More About Us <ArrowRight size={16} />
            </Link>
          </FadeIn>
          <FadeIn delay={0.15} className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/lobby-chandelier.jpg"
              alt="Luxury marble lobby floor polished with Cerolite densifiers"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </FadeIn>
        </div>
      </section>

      {/* Product categories */}
      <section className="section-y bg-stone-100">
        <div className="container-px mx-auto max-w-7xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Range</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              13 Categories. 61+ Professional-Grade Products.
            </h2>
            <p className="mt-4 text-stone-600">
              A complete stone-care system &mdash; from repair and installation to protection,
              polishing and maintenance.
            </p>
          </FadeIn>
          <div className="mt-12">
            <CategoryGrid />
          </div>
        </div>
      </section>

      {/* Process / application photo strip */}
      <section className="section-y bg-white">
        <div className="container-px mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl order-last lg:order-first">
            <Image
              src="/images/application-epoclear.jpg"
              alt="Professional applying Cerolite EpoClear epoxy on marble flooring"
              fill
              className="object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="eyebrow">Why Choose Cerolite</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              Built for professionals, engineered for lasting results
            </h2>
            <div className="mt-8">
              <WhyChoose />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Dealer network */}
      <section className="section-y bg-stone-900 text-white">
        <div className="container-px mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <span className="eyebrow text-brand-green">Pan-India Presence</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">
              Strong Dealer Network Across 18 States
            </h2>
            <p className="mt-4 text-stone-300">
              Cerolite products are stocked and distributed through an established dealer
              network reaching architects, builders and stone professionals nationwide.
            </p>
            <Link href="/where-to-buy" className="btn-primary mt-8">
              Find a Dealer Near You <ArrowRight size={16} />
            </Link>
          </FadeIn>
          <FadeIn delay={0.15}>
            <DealerNetworkMap />
          </FadeIn>
        </div>
      </section>

      {/* Explore more */}
      <section className="section-y">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {exploreLinks.map((l) => (
              <StaggerItem key={l.href}>
                <Link href={l.href} className="card-premium group flex h-full flex-col items-center p-7 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blueDark transition group-hover:bg-brand-blue group-hover:text-white">
                    <l.icon size={22} />
                  </span>
                  <h3 className="mt-4 font-bold text-stone-900">{l.title}</h3>
                  <p className="mt-1 text-xs text-stone-500">{l.text}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <FadeIn className="section-y bg-brand-maroon">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center gap-6 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Ready to protect your next project?
          </h2>
          <p className="max-w-xl text-white/90">
            Talk to our team about the right Cerolite system for your marble, granite, tile or
            natural stone application.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-maroon transition hover:bg-stone-100">
              Contact Us
            </Link>
            <Link href="/products" className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-maroon">
              Browse Products
            </Link>
          </div>
        </div>
      </FadeIn>
    </>
  );
}
