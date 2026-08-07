import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Globe2, Factory, BadgeCheck, FlaskConical, Award } from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Cerolite is ISO 9001:2015 certified, manufacturing marble, granite and tile care chemicals with Italian technology under a rigorous quality management system.",
};

const pillars = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 Certified",
    text: "Our Quality Management System is certified to ISO 9001:2015, governing every stage of formulation, batching and dispatch.",
  },
  {
    icon: Globe2,
    title: "Italian Technology",
    text: "Developed with Italian technology and international collaboration, bringing global-standard chemistry to Indian manufacturing.",
  },
  {
    icon: Factory,
    title: "Controlled Manufacturing",
    text: "Every batch is produced under controlled conditions at our Bangalore facility with consistent raw-material sourcing.",
  },
  {
    icon: FlaskConical,
    title: "Formulation Testing",
    text: "Products are tested for viscosity, adhesion, curing time and colour stability before release to the dealer network.",
  },
  {
    icon: BadgeCheck,
    title: "Batch Consistency",
    text: "Standardised processes ensure the product you use today performs identically to the one you used on your last project.",
  },
  {
    icon: Award,
    title: "Professional Standards",
    text: "Formulated to meet the expectations of architects, contractors and stone professionals on demanding commercial projects.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="noise-overlay absolute inset-0 pointer-events-none" />
        <div className="container-px relative mx-auto max-w-4xl py-20 text-center">
          <span className="eyebrow text-brand-green">Certifications &amp; Standards</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold md:text-6xl">
            Quality You Can Verify
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-stone-300">
            Every Cerolite formula is manufactured under a certified quality system, engineered
            with Italian technology, and built to a professional standard architects and
            contractors can specify with confidence.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Image
                src="/images/iso-certificate-page.jpg"
                alt="Cerolite ISO 9001:2015 certification"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="eyebrow">ISO 9001:2015</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900">
              Certified Quality Management
            </h2>
            <p className="mt-5 text-stone-600">
              Cerolite Chem India Pvt. Ltd. operates under the ISO 9001:2015 Quality Management
              System &mdash; the internationally recognised standard for consistent product
              quality, process control and continuous improvement.
            </p>
            <p className="mt-4 text-stone-600">
              This certification underpins everything from raw-material selection to final
              batch testing, so architects, builders and contractors can specify Cerolite with
              confidence on every project, large or small.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-y bg-stone-100">
        <div className="container-px mx-auto max-w-7xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How We Maintain It</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 md:text-4xl">
              Standards Behind Every Batch
            </h2>
          </FadeIn>
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <StaggerItem key={p.title}>
                <div className="card-premium h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-greenDark">
                    <p.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-bold text-stone-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
