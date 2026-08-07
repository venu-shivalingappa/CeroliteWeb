import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import FadeIn from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Cerolite's stone care chemicals, application, packaging, dealership and certifications.",
};

const faqs = [
  {
    question: "What is Cerolite and how long has the company been operating?",
    answer:
      "Cerolite Chem India Pvt. Ltd. is a Bangalore-based manufacturer of stone care and surface protection chemicals, established in 2021. We formulate products for marble, granite, natural stone and tiles, developed with Italian technology and international collaboration.",
  },
  {
    question: "Is Cerolite ISO certified?",
    answer:
      "Yes. Cerolite is certified under the ISO 9001:2015 Quality Management System, ensuring consistent quality and reliability across every batch we manufacture.",
  },
  {
    question: "What product categories does Cerolite offer?",
    answer:
      "Cerolite offers 13 categories covering the full stone-care workflow: mastics and epoxy glues, premium marble epoxy systems, stone densifiers, shiners and colour enhancers, polishing powders, stone protectors and sealers, epoxy grouts, PU tile and stone adhesive, cementitious grout and admix, marble/granite/tile cleaners, stain removers, tile spacers and levelling systems, and waterproofing.",
  },
  {
    question: "Which surfaces are Cerolite products designed for?",
    answer:
      "Our systems are engineered for marble, granite, natural stone (including sandstone, travertine, limestone and slate), Onyx and ceramic, vitrified and structural glazed tiles.",
  },
  {
    question: "What makes Cerolite's epoxy glues different from ordinary fillers?",
    answer:
      "Our mastics and epoxy glues are polyester-resin based, colour-matched in over a dozen shades, and formulated for fast curing with low shrinkage. Once ground and polished, the repair blends seamlessly into the surrounding stone.",
  },
  {
    question: "How do stone densifiers like Ceroshine and Ceroglow work?",
    answer:
      "Our nano-silica and lithium-silicate densifiers penetrate the stone and react with the salts in marble, hardening the surface and increasing resistance to abrasion, oil and grease. They're VOC-compliant and require no rinsing after application.",
  },
  {
    question: "What is the difference between a shiner and a colour enhancer?",
    answer:
      "Shiners like Dazzillo and Cerowax add gloss and a protective, anti-scratch film. Colour enhancers such as Glozer and Wetfeel go further, deepening the natural colour and veining of the stone for a rich, wet-look finish while also resisting water, wine, coffee and oil stains.",
  },
  {
    question: "Are Cerolite epoxy grouts suitable for swimming pools and wet areas?",
    answer:
      "Yes. Our 2K and 3K epoxy grouts (Epotile Easy, Ceropox, ProGrout and others) are chemical-resistant and rated for swimming pools, spas, bathrooms and other high-moisture environments, in over 40 colours.",
  },
  {
    question: "Can Cerolite products be used both indoors and outdoors?",
    answer:
      "Most Cerolite systems are rated for interior and exterior use — this is noted in the applications field of each product. A few decorative grouts (like Galaxy and Knight Bright) are interior-only due to their glitter/sparkle finish.",
  },
  {
    question: "What packaging sizes are available?",
    answer:
      "Packaging varies by product line, from 100g colour pastes and 250ml stain removers up to 20-litre densifiers and bulk waterproofing compounds. Exact packing options are listed on each product's specification card.",
  },
  {
    question: "How long can Cerolite products be stored before use?",
    answer:
      "Shelf life ranges from 6 to 36 months in unopened packaging depending on the product family — epoxy resins and mastics are typically 8–24 months, while polishing powders can be stored up to 36 months. Always check the individual product card for exact shelf life.",
  },
  {
    question: "Do I need special equipment to apply Cerolite products?",
    answer:
      "Most liquid sealers, shiners and cleaners are ready-to-use with a brush, roller or mop. Epoxy systems require basic mixing tools (margin trowel, mixing bucket) and standard PPE. Instructions are included with every product.",
  },
  {
    question: "Is patch-testing recommended before full application?",
    answer:
      "Yes, particularly for stain removers and colour enhancers on unfamiliar or sensitive stone types — always test on an inconspicuous area first, as some acidic or solvent-based formulas can etch delicate marble.",
  },
  {
    question: "Does Cerolite have a dealer network across India?",
    answer:
      "Yes. Cerolite has an established pan-India dealer network spanning 18 states including Karnataka, Maharashtra, Tamil Nadu, Delhi, Gujarat, West Bengal and more. Visit our Where to Buy page for details.",
  },
  {
    question: "How can I become a Cerolite dealer or distributor?",
    answer:
      "Reach out through our dealership enquiry form or email info@ceroliteindia.com with your business details and territory. Our team will connect with you about stocking and distribution opportunities.",
  },
  {
    question: "Can architects and contractors get technical support directly?",
    answer:
      "Absolutely. Our team supports architects, builders and contractors with product selection, application guidance and project-specific recommendations. Use the technical support option on our Contact page.",
  },
  {
    question: "Are Cerolite cleaners safe for all stone types?",
    answer:
      "Not universally — some cleaners (like Multi Clean and Klean Well) are acidic and not suitable for all marble and mosaic tile, while others (Clear Clean, Crystal Clean, Clean and Shine) are alkaline and formulated to be safer on sensitive polished stone. Always check the 'not suitable for' notes before use.",
  },
  {
    question: "What is Cerolite's approach to quality and manufacturing?",
    answer:
      "Every product is manufactured under our ISO 9001:2015 certified Quality Management System, combining Italian formulation technology with consistent, batch-tested Indian manufacturing to deliver reliable performance project after project.",
  },
];

export default function FaqPage() {
  return (
    <section className="section-y">
      <div className="container-px mx-auto max-w-3xl">
        <FadeIn className="text-center">
          <span className="eyebrow">FAQ</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900 md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-5 text-stone-600">
            Everything you need to know about Cerolite products, application and dealership.
            Can&rsquo;t find your answer?{" "}
            <a href="/contact" className="font-semibold text-brand-blueDark hover:underline">
              Contact our team
            </a>
            .
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="mt-12">
          <Accordion items={faqs} />
        </FadeIn>
      </div>
    </section>
  );
}
