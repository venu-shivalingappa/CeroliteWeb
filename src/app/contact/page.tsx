import type { Metadata } from "next";
import { Mail, MapPin, Building2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Cerolite Chem India Pvt. Ltd. for product enquiries, technical guidance or dealership information. Email info@ceroliteindia.com.",
};

export default function ContactPage() {
  return (
    <section className="section-y">
      <div className="container-px mx-auto max-w-6xl">
        <div className="text-center">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900 md:text-5xl">
            Let&rsquo;s Talk Stone Care
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-stone-600">
            Have a question about a product, application or dealership? Send us a message and
            our team will get back to you.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-stone-100 p-6">
              <Building2 className="text-brand-maroon" size={22} />
              <h2 className="mt-3 text-sm font-bold text-stone-900">Cerolite Chem India Pvt. Ltd.</h2>
              <p className="mt-1 text-xs text-stone-500">CIN: U24290KA2021PTC145584</p>
            </div>
            <div className="rounded-2xl bg-stone-100 p-6">
              <MapPin className="text-brand-maroon" size={22} />
              <h2 className="mt-3 text-sm font-bold text-stone-900">Registered Office</h2>
              <p className="mt-1 text-sm text-stone-600">
                No.01/84, Seegehalli, Kodigehalli (GP), Magadi Main Road, Bangalore &ndash;
                560091, Karnataka, India
              </p>
            </div>
            <div className="rounded-2xl bg-stone-100 p-6">
              <Mail className="text-brand-maroon" size={22} />
              <h2 className="mt-3 text-sm font-bold text-stone-900">Email</h2>
              <a href="mailto:info@ceroliteindia.com" className="mt-1 block text-sm text-brand-blueDark hover:underline">
                info@ceroliteindia.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
