"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Mail, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },
  { href: "/where-to-buy", label: "Where to Buy" },
];

const moreLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/certifications", label: "Certifications" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="hidden items-center justify-end gap-2 bg-brand-maroon px-6 py-1.5 text-xs text-white md:flex">
        <Mail size={12} />
        <a href="mailto:info@ceroliteindia.com" className="hover:underline">
          info@ceroliteindia.com
        </a>
        <span className="mx-2 opacity-50">|</span>
        <span>ISO 9001:2015 Certified &middot; Since 2021</span>
      </div>
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo.svg" alt="Cerolite" width={288} height={81} priority className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-stone-700 transition hover:text-brand-maroon"
            >
              {link.label}
            </Link>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-semibold text-stone-700 transition hover:text-brand-maroon">
              More <ChevronDown size={14} className={`transition ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div className="absolute left-0 top-full w-48 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg">
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-brand-maroon"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/contact" className="text-sm font-semibold text-stone-700 transition hover:text-brand-maroon">
            Contact
          </Link>
        </nav>

        <Link href="/contact" className="btn-primary hidden lg:inline-flex">
          Get a Quote
        </Link>

        <button
          className="p-2 text-stone-700 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-stone-200 bg-white px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {[...navLinks, ...moreLinks, { href: "/contact", label: "Contact" }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-semibold text-stone-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                Get a Quote
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
