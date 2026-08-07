import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Instagram, Facebook, Twitter, Youtube, MessageCircle, ShieldCheck, ArrowRight } from "lucide-react";
import { categories } from "@/lib/products";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/applications", label: "Applications" },
  { href: "/gallery", label: "Gallery" },
  { href: "/certifications", label: "Certifications" },
  { href: "/faq", label: "FAQ" },
  { href: "/where-to-buy", label: "Dealer Network" },
];

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="container-px mx-auto grid max-w-7xl gap-10 py-14 md:grid-cols-4">
        <div>
          <Image
            src="/images/logo.svg"
            alt="Cerolite"
            width={270}
            height={76}
            className="h-10 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            Build your dreams with Cerolite &mdash; ISO 9001:2015 certified stone care and surface
            protection solutions, made with Italian technology since 2021.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-stone-700 px-3 py-1.5 text-xs font-semibold text-stone-300">
            <ShieldCheck size={13} className="text-brand-green" /> ISO 9001:2015 Certified
          </span>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter, MessageCircle, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Cerolite on social media"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-800 text-stone-300 transition hover:bg-brand-maroon hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Products</h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="hover:text-white">
                  {c.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="inline-flex items-center gap-1 font-semibold text-brand-green hover:text-white">
                View all 13 categories <ArrowRight size={13} />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-green" />
              <span>
                No.01/84, Seegehalli, Kodigehalli (GP), Magadi Main Road, Bangalore &ndash; 560091,
                Karnataka, India
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-brand-green" />
              <a href="mailto:info@ceroliteindia.com" className="hover:text-white">
                info@ceroliteindia.com
              </a>
            </li>
          </ul>
          <Link href="/where-to-buy" className="btn-outline mt-5 !border-brand-green !text-brand-green">
            Find a Dealer
          </Link>
        </div>
      </div>

      <div className="border-t border-stone-800 py-6">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-stone-500 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Cerolite Chem India Pvt. Ltd. CIN: U24290KA2021PTC145584</p>
          <p>&ldquo;Protecting the beauty of natural stone.&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
