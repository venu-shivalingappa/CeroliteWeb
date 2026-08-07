export type Product = {
  code?: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  applications: string;
  packing: string;
  colour: string;
  shelfLife: string;
  coverage?: string;
  sizes?: string;
};

export type Category = {
  slug: string;
  number: number;
  title: string;
  icon: string;
  intro: string;
  benefits: string[];
  products: Product[];
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const withSlugs = (
  cat: Omit<Category, "products"> & { products: Omit<Product, "slug" | "image">[] }
): Category => ({
  ...cat,
  products: cat.products.map((p) => {
    const slug = slugify(p.name);
    return { ...p, slug, image: `/images/products/${slug}.webp` };
  }),
});

export const categories: Category[] = [
  withSlugs({
    slug: "mastics-and-epoxy-glues",
    number: 1,
    title: "Mastics & Epoxy Glues",
    icon: "Droplet",
    intro:
      "Polyester-resin mastics and epoxy glues for filling joints, cracks, holes and pits in marble, granite and natural stone. Fast-curing, highly polishable and colour-matched to disappear into the stone.",
    benefits: ["Colour-matched, near-invisible repairs", "Fast curing, low shrinkage", "Grindable & polishable to a seamless finish", "Professional-grade adhesion"],
    products: [
      {
        code: "S29",
        name: "Solid Cream Pro",
        description:
          "High-viscosity thixotropic knife-grade solid glue for vertical repairs. Cures fast, polishes to a seamless finish and resists shrinkage.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Solid Cream",
        shelfLife: "24 months unopened",
      },
      {
        code: "S24",
        name: "Solid White Pro",
        description:
          "High-viscosity solid knife-grade glue formulated for white marble and stone repair, with excellent adhesion and low shrinkage.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Solid White",
        shelfLife: "24 months unopened",
      },
      {
        code: "S21",
        name: "Solid Black Pro",
        description:
          "High-viscosity solid knife-grade glue for black stone repair. Grindable and polishable in a very short time with excellent adhesion.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Solid Black",
        shelfLife: "24 months unopened",
      },
      {
        code: "R19",
        name: "Solid Transparent – Gold",
        description:
          "Extra-transparent, high-thixotropy solid glue with excellent colour stability and quick curing, for grouting and repairing marble and granite.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Solid Transparent – Gold",
        shelfLife: "24 months unopened",
      },
      {
        code: "R14",
        name: "Solid Crystal Pro",
        description:
          "Ultra-clear, soft transparent knife-grade glue with excellent colour stability for grouting and repairing marble and granite.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Solid Crystal Pro",
        shelfLife: "8 months unopened",
      },
      {
        code: "R14",
        name: "Solid Crystal Clear",
        description:
          "Medium-viscosity thixotropic liquid glue for filling joints, cracks and holes with excellent adhesion and minimal shrinkage.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Solid Crystal Clear",
        shelfLife: "8 months unopened",
      },
      {
        code: "R14",
        name: "Solid Snowlike – Special",
        description:
          "Ultra-white, premium knife-grade glue with fast curing and excellent colour stability, purpose-built for white marble and Onyx stone.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Solid Milky White",
        shelfLife: "8 months unopened",
      },
      {
        code: "M09",
        name: "Liquid Cream Pro",
        description:
          "Medium-viscosity thixotropic liquid glue for filling joints, cracks and holes in marble, granite and stone, well polishable and grindable.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Liquid Cream",
        shelfLife: "12 months unopened",
      },
      {
        code: "M04",
        name: "Liquid White",
        description:
          "Medium-viscosity thixotropic liquid glue for white marble and granite joints, cracks and holes, with excellent adhesion.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Liquid White",
        shelfLife: "12 months unopened",
      },
      {
        code: "R09",
        name: "Liquid Transparent – Gold",
        description:
          "Extra-transparent liquid glue with high thixotropy and smooth flow, for grouting and repairing marble and granite.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Liquid Transparent – Gold",
        shelfLife: "24 months unopened",
      },
      {
        code: "C02",
        name: "Liquid Crystal Clear",
        description:
          "Ultra-clear, fast-curing premium liquid glue with excellent colour stability for grouting and repairing marble and granite.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Liquid Crystal Pro",
        shelfLife: "8 months unopened",
      },
      {
        code: "RESIN-110",
        name: "Resin-110 Clear Transparent Resin",
        description:
          "Polyester-base ultra-clear liquid glue with high thixotropy and smooth flow, strong adhesion and superior mechanical properties.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1 Kg & 5 Kg",
        colour: "Clear Transparent",
        shelfLife: "6 months unopened",
      },
      {
        code: "9010",
        name: "Cerogel – 9010",
        description:
          "Premium epoxy-based gel adhesive, solvent-free, for bonding and filling cracks, holes and pits in light-coloured, white, transparent or crystalline stones such as Onyx and white marble. Professional use only.",
        applications: "Marble, Granite and Natural Stone",
        packing: "950g (Part A – 950g, Part B – 50g tube)",
        colour: "Clear Transparent",
        shelfLife: "12 months unopened",
      },
      {
        code: "5070",
        name: "Cerobond – 5070",
        description:
          "Premium epoxy-based white gel adhesive, solvent-free, for bonding and filling joints and cracks in white marble and other valuable stone. Professional use only.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kg & 2.25 Kgs",
        colour: "Milky White Gel",
        shelfLife: "12 months unopened",
      },
      {
        code: "9090",
        name: "Ceroglue – 9090",
        description:
          "Premium epoxy-based white gel adhesive, solvent-free, engineered to bond and fill cracks and pits on valuable white marble. Professional use only.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kg & 2.25 Kgs",
        colour: "Milky White Gel",
        shelfLife: "12 months unopened",
      },
      {
        name: "Ceropigo",
        description:
          "Polyester-base colouring paste for tinting any of the Cerolite polyester glues and mastics. Soft and easy to mix, available in 30+ shades for precise colour matching.",
        applications: "All polyester glues and mastics",
        packing: "100 grams",
        colour: "30+ Colours",
        shelfLife: "12 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "premium-marble-epoxy-systems",
    number: 2,
    title: "Premium Marble Epoxy Systems",
    icon: "FlaskConical",
    intro:
      "Two-part, crystal-clear epoxy resin and hardener systems engineered for full-surface application on Italian marble, Onyx and granite — penetrating cracks and joints before grinding and polishing.",
    benefits: ["Crystal-clear, high-strength cure", "Deep penetration into hairline cracks", "Engineered for premium Italian & Onyx marble", "24-month shelf life unopened"],
    products: [
      {
        name: "Epoxy Resin and Hardener",
        description:
          "Two-part crystal-clear epoxy system with excellent adhesion and low viscosity to penetrate small holes, cracks and joints. Mix in the specified ratio, apply uniformly over the full slab surface and allow 24 hours to dry before grinding.",
        applications: "Marble, Granite and Natural Stone",
        packing: "750g, 1.125 Kgs and 3 Kgs",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "EpoClear – Premium Epoxy for Marble",
        description:
          "Premium two-part crystal-clear epoxy system for Italian and Onyx marble, granite and natural stone, with excellent adhesion strength and low viscosity for penetrating fine cracks and joints.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.125 Kgs and 5 Kgs",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Epodex – Epoxy System for Marble (4+1)",
        description:
          "Premium two-part crystal-clear epoxy system in a 4:1 mix ratio for premium and white Italian marble, granite and natural stone, with excellent adhesion strength and low viscosity.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.125 Kgs and 5 Kgs",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "premium-stone-densifiers",
    number: 3,
    title: "Premium Stone Densifiers",
    icon: "Gem",
    intro:
      "Nano-silica and lithium-silicate liquid pore fillers that react with the salts in marble to increase hardness and abrasion resistance, on both new and old floors, interior or exterior.",
    benefits: ["Increases hardness & abrasion resistance", "No-rinse, VOC-compliant chemistry", "Restores strength to old, worn marble", "Interior and exterior use"],
    products: [
      {
        name: "Ceroshine",
        description:
          "Nano-silica based liquid pore filler and hardener that densifies new and old marble and concrete floors, increasing resistance to abrasion, oil and grease.",
        applications: "Marble, Granite, Limestone & Artificial Stones",
        packing: "5 Ltr, 10 Ltr, 20 Ltr and Bulk",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Cerobright",
        description:
          "Nano-silica based liquid pore filler and hardener that densifies new and old marble and concrete floors, increasing resistance to abrasion, oil and grease.",
        applications: "Marble, Granite, Limestone & Artificial Stones",
        packing: "5 Ltr, 10 Ltr, 20 Ltr and Bulk",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Ceroflash",
        description:
          "Nano-silica based liquid pore filler and hardener that densifies new and old marble and concrete floors, increasing resistance to abrasion, oil and grease.",
        applications: "Marble, Granite, Limestone & Artificial Stones",
        packing: "5 Ltr, 10 Ltr, 20 Ltr and Bulk",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Ceroglossy",
        description:
          "Advanced lithium-silicate densifier that hardens concrete and marble with no rinsing required and VOC-compliant chemistry, improving abrasion and stain resistance.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1.5 Kgs (Part A – 1.450 Kg, Part B – 50g tube)",
        colour: "Liquid White",
        shelfLife: "12 months unopened",
      },
      {
        name: "Ceroglow",
        description:
          "Advanced lithium-silicate densifier for luxury and white marble, hardening and increasing abrasion resistance without rinsing. VOC-compliant, easy water-based application.",
        applications: "All Luxury Marble, White Marbles, Granite, Limestone and Artificial Stones",
        packing: "5 Ltr, 10 Ltr, 20 Ltr and Bulk",
        colour: "Clear Fluid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Ceroglossy – Plus",
        description:
          "Premium advanced lithium-silicate densifier for luxury marble, hardening the surface and improving resistance to oil, grease and staining with no rinsing needed.",
        applications: "All Luxury Marble, White Marbles, Granite, Limestone and Artificial Stones",
        packing: "5 Ltr, 10 Ltr, 20 Ltr and Bulk",
        colour: "Clear Fluid",
        shelfLife: "24 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "shiners-and-enhancers",
    number: 4,
    title: "Shiners & Colour Enhancers",
    icon: "Sparkles",
    intro:
      "Ready-to-use liquid shiners, waxes and colour enhancers that bring out a rich, wet-look finish on polished stone while adding water, wine, coffee and oil stain resistance.",
    benefits: ["Rich, wet-look colour enhancement", "Anti-scratch, non-yellowing film", "Resists water, wine, coffee & oil stains", "Ready to use, no mixing"],
    products: [
      {
        name: "Dazzillo – Silicon Shiner",
        description:
          "Silica-based transparent shiner and sealer that forms a vapour-permeable, breathable film. Removes grease and smog while polishing and highlighting natural veining.",
        applications: "Marble, Granite and Natural Stone",
        packing: "750 ML",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
        coverage: "250–400 sq.ft per 750ml",
      },
      {
        name: "Cerowax – Liquid Wax",
        description:
          "Premium water-based liquid wax that boosts shine on marble and granite and revives a dulled polish. Forms a hard, anti-scratch, non-yellowing film.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1 Ltr",
        colour: "Milky White Liquid",
        shelfLife: "24 months unopened",
        coverage: "350–500 sq.ft",
      },
      {
        name: "Cerolux – Liquid Wax",
        description:
          "Water-based liquid wax that increases polishing and shine on natural stone, marble and Onyx, reviving lost gloss with a hard, anti-scratch, non-yellowing film.",
        applications: "Marble, Granite and Natural Stone",
        packing: "1 Ltr",
        colour: "Milky White Liquid",
        shelfLife: "24 months unopened",
        coverage: "350–500 sq.ft",
      },
      {
        name: "Glozer – Colour Enhancer",
        description:
          "Premium solvent-based colour enhancer and sealer that delivers a rich wet-look finish, disguising minor scratches and water marks while resisting water, wine, coffee and oil stains.",
        applications: "Marble, Granite, Sandstone, Travertine and Slate",
        packing: "1 Ltr",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
        coverage: "450–600 sq.ft",
      },
      {
        name: "Wetfeel – Colour Enhancer",
        description:
          "Premium solvent-based colour enhancer and sealer for an excellent wet-effect look, highlighting colour and veining while resisting water, wine, coffee and oil stains.",
        applications: "Marble, Granite, Sandstone, Travertine and Slate",
        packing: "1 Ltr",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
        coverage: "450–600 sq.ft",
      },
      {
        name: "Wetlook – Colour Enhancer",
        description:
          "Solvent-based colour enhancer and sealer for dark and cladding stone, delivering a rich wet-effect look and superior stain resistance.",
        applications: "Dark Stone, Marble, Cladding Stone, Granite, Sandstone, Travertine & Slate",
        packing: "1.5 Kg & 2.25 Kgs",
        colour: "Milky White Gel",
        shelfLife: "12 months unopened",
        coverage: "400–500 sq.ft",
      },
      {
        name: "Easy Dark – Colour Enhancer",
        description:
          "Premium solvent-based colour enhancer and sealer that brings out rich, deep colour in stone while resisting water, wine, coffee and oil stains.",
        applications: "Marble, Granite, Sandstone, Travertine & Slate",
        packing: "1 Ltr",
        colour: "Clear Liquid",
        shelfLife: "24 months unopened",
        coverage: "450–600 sq.ft",
      },
    ],
  }),
  withSlugs({
    slug: "polishing-powders",
    number: 5,
    title: "Polishing Powders",
    icon: "CircleDot",
    intro:
      "Premium crystallization powders that polish calcareous natural stone floors to a mirror-like shine and reduce water penetration for easier daily cleaning.",
    benefits: ["Mirror-like crystallized shine", "Reduces water penetration", "Revives dull, traffic-worn stone", "36-month shelf life"],
    products: [
      {
        name: "Super Glosso – Polishing Powder",
        description:
          "Premium polishing powder that crystallizes marble, travertine, jura and limestone floors to a mirror shine, restoring gloss to dull, traffic-worn stone.",
        applications: "Marble and Granite, Travertine, Jura, Limestone",
        packing: "500 grm and 1 Kgs",
        colour: "Dry Powder",
        shelfLife: "36 months unopened",
      },
      {
        name: "Ultra Glosso – Polishing Powder",
        description:
          "Premium polishing powder for the highest shine on dull, traffic-worn marble and other calcareous stone floors, reducing water penetration for easier upkeep.",
        applications: "Marble and Granite, Travertine, Jura, Limestone",
        packing: "500 grm and 1 Kgs",
        colour: "Dry Powder",
        shelfLife: "36 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "stone-protectors",
    number: 6,
    title: "Stone Protectors & Sealers",
    icon: "ShieldCheck",
    intro:
      "Nano and polymer-based sealers that penetrate stone to repel water, oil and efflorescence while letting the surface breathe naturally — for both finished and back-of-slab protection.",
    benefits: ["Repels water, oil & efflorescence", "Breathable — won't trap moisture", "Protects both face and back of slab", "Natural, unaltered stone appearance"],
    products: [
      {
        name: "NanoRepell – Nano Protector",
        description:
          "Solvent-based nano protecting sealer that keeps the stone's natural look while protecting against water and oil-based stains and wine.",
        applications:
          "Any Natural Stones, Indian Marble, Italian Marble, Granite, Limestone, Concrete, Exposed Bricks, Artificial Stones & Quartz",
        packing: "750ml",
        colour: "Clear Fluid",
        shelfLife: "24 months unopened",
        coverage: "300–400 sq.ft",
      },
      {
        name: "Antidrip – Sandstone Sealer",
        description:
          "Solvent-based durable water-repellent sealer for rough and unpolished natural stone, protecting against water, oil stains, efflorescence, algae and fungi while letting the surface breathe.",
        applications:
          "Unpolished Natural Stones, Rough Finish Marble, Limestone, Cladding, Clay Wire Brick Concrete, Exposed Bricks, Artificial Stones and Quartz",
        packing: "1 Ltr",
        colour: "Clear Fluid",
        shelfLife: "24 months unopened",
        coverage: "250–350 sq.ft",
      },
      {
        name: "Cero-Seal – Stone Back Sealer",
        description:
          "Water-based polymer liquid used as a pre-laying and back-of-slab protector, applied before installation to prevent rising iron-salt stains and moisture damage during construction.",
        applications: "Dark Stone, Marble, Cladding Stone, Granite, Sandstone, Travertine and Slate",
        packing: "1 Ltr and 5 Ltr",
        colour: "Milky White Liquid",
        shelfLife: "24 months unopened",
        coverage: "300–400 sq.ft",
      },
    ],
  }),
  withSlugs({
    slug: "epoxy-grouts",
    number: 7,
    title: "Epoxy Grouts (2K & 3K)",
    icon: "Grid3x3",
    intro:
      "Pre-mixed, chemical-resistant epoxy grouts in 40+ colours for ceramic, vitrified and structural glazed tile joints — built for kitchens, bathrooms, pools, spas and high-traffic commercial floors.",
    benefits: ["40+ colours, pre-mixed & ready", "Chemical & stain resistant joints", "Rated for pools, spas & wet areas", "Interior and exterior grade"],
    products: [
      {
        name: "Epotile Easy – 2K",
        description:
          "Two-component, pre-mixed premium epoxy grout for floor and wall tile joints in ceramic, vitrified tile, stone and structural glazed block. Mix, apply with a margin trowel, and clean with a damp sponge within 20–40 minutes.",
        applications:
          "Residential kitchens, bathrooms, balconies, terraces, hotels, foyers, cafeterias, shopping malls, swimming pools, spas, gyms, restrooms and schools — interior and exterior",
        packing: "1, 3, 5 and 10 Kgs",
        colour: "40+ Colours",
        shelfLife: "24 months unopened",
      },
      {
        name: "Ceropox – 2K",
        description:
          "Two-component, pre-mixed premium epoxy grout for floor and wall tile joints in ceramic, vitrified tile, stone and structural glazed block, ideal for high-traffic and wet areas.",
        applications:
          "Residential kitchens, bathrooms, balconies, terraces, hotels, foyers, cafeterias, shopping malls, swimming pools, spas, gyms, restrooms and schools — interior and exterior",
        packing: "1, 3, 5 and 10 Kgs",
        colour: "40+ Colours",
        shelfLife: "24 months unopened",
      },
      {
        name: "ProGrout – 2K",
        description:
          "Two-component, pre-mixed premium epoxy grout for floor and wall tile joints in ceramic, vitrified tile, stone and structural glazed block.",
        applications:
          "Residential kitchens, bathrooms, balconies, terraces, hotels, foyers, cafeterias, shopping malls, swimming pools, spas, gyms, restrooms and schools — interior and exterior",
        packing: "1, 3, 5 and 10 Kgs",
        colour: "40+ Colours",
        shelfLife: "24 months unopened",
      },
      {
        name: "Galaxy – 2K",
        description:
          "Two-component, pre-mixed epoxy grout with sparkles/glitter for a decorative finish on tile joints — a favourite for pooja mandirs, kitchens and bathrooms.",
        applications: "Kitchens, bathrooms, foyers, cafeterias, shopping malls, spas, gyms — interior only",
        packing: "1, 3, 5 and 10 Kgs",
        colour: "40+ Colours",
        shelfLife: "24 months unopened",
      },
      {
        name: "Knight Bright – 2K",
        description:
          "Two-component, pre-mixed epoxy grout with a reflective finish for tile joints, ideal for pooja mandirs, kitchens and bathrooms.",
        applications: "Kitchens, bathrooms, foyers, cafeterias, shopping malls, spas, gyms — interior only",
        packing: "1, 3, 5 and 10 Kgs",
        colour: "Green and Blue",
        shelfLife: "12 months unopened",
      },
      {
        name: "CeroKit & Cerofil – 3K",
        description:
          "Three-component epoxy-based adhesive and grout system for floor and wall tile joints in ceramic, vitrified tile, stone and structural glazed block, for demanding interior and exterior applications.",
        applications:
          "Residential kitchens, bathrooms, balconies, terraces, hotels, foyers, cafeterias, shopping malls, swimming pools, spas, gyms, restrooms and schools",
        packing: "1 and 5 Kgs",
        colour: "40+ Colours",
        shelfLife: "24 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "pu-tile-and-stone-adhesive",
    number: 8,
    title: "PU-Base Tile & Stone Adhesive",
    icon: "Layers",
    intro:
      "A polyurethane-modified elastic adhesive built for demanding tile-on-tile, tile-on-wood and tile-on-metal installations, indoors and out.",
    benefits: ["Elastic bond absorbs substrate movement", "Bonds tile, wood, glass & metal", "Works over metal & drywall substrates", "Interior and exterior rated"],
    products: [
      {
        name: "Ceroflex – EPU",
        description:
          "Two-component, polyurethane-modified elastic organic mineral adhesive for fixing ceramic, vitreous and semi-vitreous tile, glass mosaic, pre-cast terrazzo, engineered stone, metal tiles, wood and natural stone — including tile-on-tile, tile-on-wood and tile-on-metal over a wide range of substrates including metal and drywall.",
        applications: "Interior and exterior floors and walls",
        packing: "1, 4, 8, 16 and 20 Kgs",
        colour: "White Paste",
        shelfLife: "1 year unopened",
      },
    ],
  }),
  withSlugs({
    slug: "cementitious-grout-and-admix",
    number: 9,
    title: "Cementitious Grout & Admix",
    icon: "PaintBucket",
    intro:
      "Polymer-modified cement-based grout and admixture for glazed, vitrified and granite floor and wall joints, engineered for easy cleaning and reduced water absorption.",
    benefits: ["Denser, easy-clean grout joints", "Reduces water absorption", "Improved flexibility, resists cracking", "Interior and exterior applications"],
    products: [
      {
        name: "Polymer Tile Grout",
        description:
          "Super-fine, polymer-modified cementitious tile grout for glazed, vitrified, fully vitrified and granite joint filling on industrial and residential floors and walls. Fill joints only after 24 hours of tile-fixing, using a Cerolite spacer for uniform joint width.",
        applications: "Industrial floor tiles, wall and floor joint filling",
        packing: "1 Kgs and Bulk",
        colour: "—",
        shelfLife: "—",
      },
      {
        name: "Ceromix – Admix",
        description:
          "Premium polymer and water-based grout admixture used in place of water with sanded and unsanded grout, for a denser joint that cleans easily, resists water absorption and stays flexible.",
        applications: "Interior and exterior grout applications",
        packing: "200ml, 400ml, 800ml and 5 Ltr",
        colour: "—",
        shelfLife: "—",
      },
    ],
  }),
  withSlugs({
    slug: "marble-granite-tile-cleaners",
    number: 10,
    title: "Marble, Granite & Tile Cleaners",
    icon: "SprayCan",
    intro:
      "Acidic and alkaline cleaning solutions that lift heavy cement film, oil, paint and rust from granite, tile and marble without damaging the surface when used as directed.",
    benefits: ["Lifts cement film, oil, paint & rust", "Acidic and alkaline formulas for every surface", "Eco-friendly, safe and effective", "Interior and exterior use"],
    products: [
      {
        name: "Multi Clean",
        description:
          "Acidic high-quality cleaning solution that removes heavy cement film, oil stains, paint marks, rust and rust discolouration from polished granite and tiles, and helps prevent rust in iron-bearing stone. Not suitable for all marble and mosaic tile.",
        applications: "Granite, Tiles and Natural Stone — interior and exterior",
        packing: "1 Ltr, 5 Ltr and Bulk",
        colour: "Acidic",
        shelfLife: "—",
      },
      {
        name: "Klean Well",
        description:
          "Acidic high-quality cleaning solution that removes heavy cement film, oil stains, paint marks, rust and rust discolouration from polished granite and tiles. Not suitable for all marble and mosaic tile.",
        applications: "Granite, Tiles and Natural Stone — interior and exterior",
        packing: "200ml, 400ml, 800ml and 5 Ltr",
        colour: "Acidic",
        shelfLife: "—",
      },
      {
        name: "Clear Clean",
        description:
          "Alkaline high-quality cleaning solution that removes heavy cement film, oil stains, paint marks, rust and rust discolouration from granite and tiles. Not suitable for all marble and mosaic tile.",
        applications: "Granite, Tiles and Natural Stone — interior and exterior",
        packing: "1 Ltr, 5 Ltr and Bulk",
        colour: "Alkaline",
        shelfLife: "—",
      },
      {
        name: "Crystal Clean",
        description:
          "0% acidic, 100% alkaline cleaner for textured, non-polished, natural and manufactured surfaces. Removes cement, paint, oil and grease stains, lime and hard-water deposits, efflorescence, rust, dirt and germs. Avoid on marble, aluminium, mosaic and cement flooring.",
        applications: "Granite, tiles and stainless-steel taps",
        packing: "200ml, 400ml, 800ml and 5 Ltr",
        colour: "0% Acidic / 100% Alkaline",
        shelfLife: "—",
      },
      {
        name: "Clean and Shine",
        description:
          "0% acidic, 100% alkaline premium cleaning solution that removes heavy cement film, oil stains, paint marks and grease from Italian marble and all marble, Onyx and granite types.",
        applications: "White Marble, Italian Marble, Granite, Tiles and stainless-steel taps",
        packing: "1 Ltr, 5 Ltr and Bulk",
        colour: "0% Acidic / 100% Alkaline",
        shelfLife: "—",
      },
      {
        name: "Cero Floor Shampoo",
        description:
          "100% alkaline, high-foaming premium floor cleaning solution that removes heavy cement film, oil stains and paint marks from Italian marble, Onyx marble, granite and tiles.",
        applications: "Italian Marble, all marble types, Onyx marble, Granite and Tiles",
        packing: "1 Ltr, 5 Ltr and Bulk",
        colour: "100% Alkaline",
        shelfLife: "—",
      },
    ],
  }),
  withSlugs({
    slug: "stain-removers",
    number: 11,
    title: "Stain Remover & Problem Solving",
    icon: "Eraser",
    intro:
      "Targeted, water-based treatments that draw out embedded epoxy residue and organic stains from marble and natural stone without etching the surface when patch-tested first.",
    benefits: ["Draws out embedded, stubborn stains", "Removes old epoxy grout residue", "Water-based, ready to use", "Safe for acid-sensitive materials"],
    products: [
      {
        name: "Epoxy Grout Cleaner",
        description:
          "Non-acidic, water-based post-installation cleaner that removes epoxy-based grout and glue residue, no matter how old or stubborn. Suitable for acid-sensitive materials grouted with epoxy grout. Always patch-test on marble and natural stone first, as it can etch the surface. Ready to use.",
        applications: "Marble, Granite and Natural Stone",
        packing: "500ml, 1 Ltr & 5 Ltr",
        colour: "Clear Liquid",
        shelfLife: "12 months unopened",
      },
      {
        name: "No Stain – Stain Remover",
        description:
          "Concentrated poultice cleaning agent that draws out oil, coffee, wine, organic and wood stains, tannin, nicotine and felt-pen marks from marble and stone floors. Apply, leave to act for about an hour, then remove the residue with a damp cloth — repeat until the stain is gone.",
        applications: "Marble, Granite and Natural Stone",
        packing: "250 ml",
        colour: "Clear Liquid",
        shelfLife: "12 months unopened",
      },
    ],
  }),
  withSlugs({
    slug: "tile-spacers-and-levelling-systems",
    number: 12,
    title: "Tile Spacers & Levelling Systems",
    icon: "Ruler",
    intro:
      "Reusable spacers, clips, jacks and pliers that keep grout lines uniform and pull tile edges level — durable, rubber-coated plastic that won't crack tile the way aluminium spacers can.",
    benefits: ["Uniform, professional grout lines", "Rubber-coated — won't crack tile edges", "Lippage-free, level installations", "Saves installation time"],
    products: [
      {
        name: "Tiles Spacer",
        description:
          "Four-legged spacer that keeps a uniform distance between tiles and an even grout line. Durable, rubber-coated plastic — won't crack tiles the way aluminium spacers can.",
        applications: "Tile levelling during installation",
        packing: "100 Pcs per pouch",
        colour: "Yellow & White",
        shelfLife: "—",
        sizes: "2mm, 3mm, 4mm, 5mm, 6mm, 8mm, 10mm",
      },
      {
        name: "Levelling Clips",
        description:
          "Tile-levelling clips that let even non-professional installers achieve a flat, even surface — saving time and simplifying the installation procedure.",
        applications: "Tile levelling during installation",
        packing: "50 Pcs per pouch",
        colour: "Yellow & White",
        shelfLife: "—",
        sizes: "2mm, 3mm, 4mm",
      },
      {
        name: "Levelling Jack",
        description: "Standard tile-levelling jack used with the clip system to hold tiles flush while adhesive cures.",
        applications: "Tile levelling during installation",
        packing: "50 Pcs per pouch",
        colour: "Orange",
        shelfLife: "—",
        sizes: "Standard",
      },
      {
        name: "Levelling Plier",
        description: "Tensioning plier used to lock the levelling clip system in place during tile installation.",
        applications: "Tile levelling during installation",
        packing: "1 Pc",
        colour: "Yellow, Red & Green",
        shelfLife: "—",
        sizes: "Standard",
      },
    ],
  }),
  withSlugs({
    slug: "waterproofing-and-others",
    number: 13,
    title: "Waterproofing & Site Essentials",
    icon: "Umbrella",
    intro:
      "A flexible cementitious waterproofing membrane plus the fibre mesh and floor-protection tape that round out a complete stone and tile installation.",
    benefits: ["Flexible membrane resists hairline cracking", "Rated for pools, tanks & terraces", "Reinforcing mesh adds tensile strength", "Site-ready protection accessories"],
    products: [
      {
        name: "Ceroplast – 2K",
        description:
          "Two-component acrylic-polymer cementitious flexible membrane, brush or roller applied, that protects concrete structures and cementitious surfaces prone to hairline cracking from vibration. Used for waterproofing storage tanks, balconies, terraces and swimming pools before laying tile or stone.",
        applications: "Storage tanks, balconies, terraces, swimming pools — before laying tiles or stones",
        packing: "3 Kgs, 15 Kgs, 30 Kgs and Bulk",
        colour: "Powder (Grey) & White Liquid",
        shelfLife: "24 months unopened",
      },
      {
        name: "Fiber Mesh – 45 GSM",
        description: "Reinforcing fibreglass mesh used to strengthen waterproofing membranes and render coats.",
        applications: "Waterproofing and render reinforcement",
        packing: "50 Sq. Mtr, 2 Feet roll",
        colour: "White",
        shelfLife: "—",
      },
      {
        name: "Floor Protective Tapes",
        description: "Self-adhesive protective film that shields finished floors and countertops from dust, scratches and site damage during construction.",
        applications: "Finished floor and countertop protection during construction",
        packing: "30, 60 & 90 Mtr, 2 Feet roll",
        colour: "Transparent & Blue",
        shelfLife: "—",
      },
    ],
  }),
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const totalProductCount = categories.reduce((sum, c) => sum + c.products.length, 0);

export const dealerStates = [
  "Andhra Pradesh",
  "Bihar",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export type DealerLocation = { name: string; mapId: string; x: number; y: number };

// Coordinates are bounding-box centers within the @svg-maps/india viewBox (0 0 612 696)
export const dealerLocations: DealerLocation[] = [
  { name: "Andhra Pradesh", mapId: "ap", x: 264, y: 521 },
  { name: "Bihar", mapId: "br", x: 369, y: 275 },
  { name: "Delhi", mapId: "dl", x: 186, y: 210 },
  { name: "Goa", mapId: "ga", x: 122, y: 512 },
  { name: "Gujarat", mapId: "gj", x: 66, y: 355 },
  { name: "Haryana", mapId: "hr", x: 164, y: 195 },
  { name: "Karnataka", mapId: "ka", x: 171, y: 519 },
  { name: "Kerala", mapId: "kl", x: 166, y: 615 },
  { name: "Madhya Pradesh", mapId: "mp", x: 214, y: 319 },
  { name: "Maharashtra", mapId: "mh", x: 180, y: 435 },
  { name: "Odisha", mapId: "or", x: 340, y: 405 },
  { name: "Punjab", mapId: "pb", x: 151, y: 152 },
  { name: "Rajasthan", mapId: "rj", x: 119, y: 257 },
  { name: "Tamil Nadu", mapId: "tn", x: 211, y: 609 },
  { name: "Telangana", mapId: "tg", x: 237, y: 457 },
  { name: "Uttar Pradesh", mapId: "up", x: 265, y: 245 },
  { name: "Uttarakhand", mapId: "ut", x: 232, y: 175 },
  { name: "West Bengal", mapId: "wb", x: 412, y: 310 },
];
