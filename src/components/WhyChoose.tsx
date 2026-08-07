import { Globe2, Beaker, ShieldCheck, Users, Gauge, Award } from "lucide-react";
import { StaggerGroup, StaggerItem } from "./motion/Stagger";

const points = [
  { icon: Globe2, title: "Italian Technology", text: "Developed with Italian technology and international collaboration for global-standard performance." },
  { icon: Beaker, title: "High-Performance Formulations", text: "Advanced epoxy, resin and nano-silica chemistry engineered for marble, granite and natural stone." },
  { icon: ShieldCheck, title: "Complete Stone Care", text: "One brand for adhesives, densifiers, sealers, grouts, cleaners and installation accessories." },
  { icon: Users, title: "Trusted by Professionals", text: "Relied on by architects, builders, contractors and stone professionals across India." },
  { icon: Gauge, title: "Consistent Quality", text: "ISO 9001:2015 certified manufacturing for reliable, repeatable results on every batch." },
  { icon: Award, title: "Easy to Apply", text: "Ready-to-use and simple-to-mix systems that install fast and finish clean." },
];

export default function WhyChoose() {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {points.map((p) => (
        <StaggerItem key={p.title}>
          <div className="card-premium group h-full p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-greenDark transition-colors duration-500 group-hover:bg-brand-maroon group-hover:text-white">
              <p.icon size={22} />
            </span>
            <h3 className="mt-5 font-bold text-stone-900">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{p.text}</p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
