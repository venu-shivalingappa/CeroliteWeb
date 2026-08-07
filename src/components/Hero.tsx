"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Globe2, Building2 } from "lucide-react";
import AnimatedCounter from "./motion/AnimatedCounter";

const badges = [
  { icon: ShieldCheck, label: "ISO 9001:2015 Certified" },
  { icon: Globe2, label: "Italian Technology" },
  { icon: Award, label: "Since 2021" },
  { icon: Building2, label: "Pan-India Presence" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[640px] overflow-hidden bg-stone-900">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="/images/hero-lobby.jpg"
          alt="Polished marble lobby floor finished with Cerolite stone care solutions"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-stone-900/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/40" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <motion.div
        style={{ opacity }}
        className="container-px relative mx-auto flex h-full max-w-7xl flex-col items-start justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          className="glass flex items-center gap-2 rounded-full px-4 py-1.5"
        >
          <ShieldCheck size={14} className="text-brand-green" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            Engineered With Italian Technology
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-7 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] text-white md:text-7xl"
        >
          Engineering the <span className="text-brand-green">Future</span> of Stone Care
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-6 max-w-xl text-lg text-stone-300"
        >
          Cerolite formulates high-performance epoxy systems, densifiers, sealers and grouts
          for marble, granite, natural stone and tiles &mdash; trusted by architects, builders
          and stone professionals on India&rsquo;s most demanding projects.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Link href="/products" className="btn-primary group">
            Explore Products
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="btn-outline border-white text-white hover:bg-white hover:text-stone-900"
          >
            Talk to Our Team
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {badges.map((b) => (
            <span
              key={b.label}
              className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-white"
            >
              <b.icon size={13} className="text-brand-green" />
              {b.label}
            </span>
          ))}
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {[
            { value: 61, suffix: "+", label: "Products" },
            { value: 13, suffix: "", label: "Categories" },
            { value: 18, suffix: "", label: "States Served" },
            { value: 2021, suffix: "", label: "Established" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-extrabold text-white md:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-1 text-sm text-stone-400">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="h-8 w-[1px] bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
