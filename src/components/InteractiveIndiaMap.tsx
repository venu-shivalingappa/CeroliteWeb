"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, ShieldCheck } from "lucide-react";
import { indiaLocations, indiaViewBox } from "@/lib/india-map-data";
import { dealerLocations, dealerStates } from "@/lib/products";

const [, , VB_W, VB_H] = indiaViewBox.split(" ").map(Number);
const dealerNameSet = new Set(dealerStates);

export default function InteractiveIndiaMap() {
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const shown = pinned ?? active;
  const isDealer = shown ? dealerNameSet.has(shown) : false;

  const handleEnter = (name: string) => setActive(name);
  const handleLeave = () => setActive(null);
  const handleClick = (name: string) => setPinned((p) => (p === name ? null : name));

  return (
    <div className="relative">
      <div
        className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-stone-800 bg-stone-900"
        style={{ aspectRatio: `${VB_W} / ${VB_H}` }}
      >
        <svg
          viewBox={indiaViewBox}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Map of India showing Cerolite's dealer network states"
        >
          {indiaLocations.map((loc) => {
            const dealer = dealerNameSet.has(loc.name);
            const isActive = shown === loc.name;
            return (
              <path
                key={loc.id}
                d={loc.path}
                onMouseEnter={() => handleEnter(loc.name)}
                onMouseLeave={handleLeave}
                onClick={() => handleClick(loc.name)}
                tabIndex={0}
                role="button"
                aria-label={loc.name}
                onFocus={() => handleEnter(loc.name)}
                onBlur={handleLeave}
                className="cursor-pointer outline-none transition-colors duration-300"
                fill={
                  isActive
                    ? dealer
                      ? "#39AA34"
                      : "#57534e"
                    : dealer
                    ? "rgba(57,170,52,0.35)"
                    : "#292524"
                }
                stroke={isActive ? "#ffffff" : dealer ? "#39AA34" : "#44403c"}
                strokeWidth={isActive ? 1 : 0.6}
              />
            );
          })}
        </svg>

        {/* Dealer dots */}
        <div className="pointer-events-none absolute inset-0">
          {dealerLocations.map((loc) => {
            const isActive = shown === loc.name;
            return (
              <button
                key={loc.mapId}
                type="button"
                aria-label={`${loc.name} — Cerolite dealer network`}
                onMouseEnter={() => handleEnter(loc.name)}
                onMouseLeave={handleLeave}
                onFocus={() => handleEnter(loc.name)}
                onBlur={handleLeave}
                onClick={() => handleClick(loc.name)}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 outline-none"
                style={{ left: `${(loc.x / VB_W) * 100}%`, top: `${(loc.y / VB_H) * 100}%` }}
              >
                <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-brand-green ${
                      isActive ? "opacity-0" : "animate-ping opacity-60"
                    }`}
                  />
                  <span
                    className={`relative inline-flex rounded-full border-2 border-white transition-all duration-200 ${
                      isActive ? "h-4 w-4 bg-brand-maroon" : "h-3 w-3 bg-brand-green"
                    }`}
                  />
                </span>

                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, y: 4, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.9 }}
                      transition={{ duration: 0.15 }}
                      className="glass absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-lg"
                    >
                      {loc.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status caption */}
      <div className="mx-auto mt-5 flex max-w-xl items-center justify-center gap-2 rounded-full border border-stone-800 bg-stone-900/60 px-5 py-3 text-center">
        {shown ? (
          <>
            {isDealer ? (
              <ShieldCheck size={15} className="shrink-0 text-brand-green" />
            ) : (
              <MapPin size={15} className="shrink-0 text-stone-400" />
            )}
            <span className="text-sm font-semibold text-white">{shown}</span>
            <span className="text-xs text-stone-400">
              {isDealer ? "— Dealer network active" : "— Not yet listed, reach out to enquire"}
            </span>
          </>
        ) : (
          <span className="text-xs text-stone-400">
            Hover or tap a state to see dealer coverage &middot; {dealerLocations.length} states active
          </span>
        )}
      </div>
    </div>
  );
}
