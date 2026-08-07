import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import DealerMap from "@/components/DealerMap";
import InteractiveIndiaMap from "@/components/InteractiveIndiaMap";
import DealerForm from "@/components/DealerForm";
import FadeIn from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Where to Buy",
  description:
    "Cerolite products are available through a strong dealer network across 18 states in India. Contact us to find your nearest Cerolite dealer or become a distributor.",
};

export default function WhereToBuyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="noise-overlay absolute inset-0 pointer-events-none" />
        <div className="container-px relative mx-auto max-w-4xl py-16 text-center">
          <span className="eyebrow text-brand-green">Where To Buy</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold md:text-6xl">
            Pan-India Presence, One Dealer Away
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-stone-300">
            Cerolite products are stocked and distributed across 18 states through an
            established dealer network, putting professional-grade stone care within reach of
            architects, builders, contractors and stone professionals nationwide.
          </p>
        </div>
      </section>

      <section className="section-y bg-stone-900">
        <div className="container-px mx-auto max-w-5xl">
          <FadeIn>
            <InteractiveIndiaMap />
          </FadeIn>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="rounded-3xl bg-stone-100 p-8">
              <h2 className="text-lg font-bold text-stone-900">States We Serve</h2>
              <div className="mt-6">
                <DealerMap />
              </div>
              <div className="mt-8 flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                <Mail className="text-brand-maroon" size={20} />
                <a href="mailto:info@ceroliteindia.com" className="font-semibold text-stone-800 hover:text-brand-maroon">
                  info@ceroliteindia.com
                </a>
              </div>
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm">
                <MapPin className="mt-0.5 shrink-0 text-brand-maroon" size={20} />
                <p className="text-sm text-stone-700">
                  No.01/84, Seegehalli, Kodigehalli (GP), Magadi Main Road, Bangalore &ndash;
                  560091, Karnataka, India
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-lg font-bold text-stone-900">Become a Cerolite Dealer</h2>
            <p className="mt-3 text-stone-600">
              Join our growing pan-India distribution network. Tell us about your business and
              our team will follow up about stocking Cerolite products in your territory.
            </p>
            <div className="mt-6">
              <DealerForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
