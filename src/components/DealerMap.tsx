import { MapPin } from "lucide-react";
import { dealerStates } from "@/lib/products";

export default function DealerMap() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
      {dealerStates.map((state) => (
        <div key={state} className="flex items-center gap-2 text-sm text-stone-700">
          <MapPin size={14} className="shrink-0 text-brand-maroon" />
          {state}
        </div>
      ))}
    </div>
  );
}
