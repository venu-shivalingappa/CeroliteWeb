"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { dealerStates } from "@/lib/products";

const RADIUS = 160;
const CENTER = 200;

export default function DealerNetworkMap() {
  const [active, setActive] = useState<string | null>(null);
  const n = dealerStates.length;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
        {dealerStates.map((state, i) => {
          const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = CENTER + RADIUS * Math.cos(angle);
          const y = CENTER + RADIUS * Math.sin(angle);
          const isActive = active === state;
          return (
            <g key={state}>
              <motion.line
                x1={CENTER}
                y1={CENTER}
                x2={x}
                y2={y}
                stroke={isActive ? "#39AA34" : "#3a3a38"}
                strokeWidth={isActive ? 1.5 : 0.75}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.04 }}
              />
              <motion.circle
                cx={x}
                cy={y}
                r={isActive ? 7 : 5}
                fill={isActive ? "#39AA34" : "#A51B1D"}
                className="cursor-pointer"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.04 }}
                onMouseEnter={() => setActive(state)}
                onMouseLeave={() => setActive(null)}
              />
              {isActive && (
                <text
                  x={x}
                  y={y - 12}
                  textAnchor="middle"
                  className="fill-white text-[10px] font-bold"
                >
                  {state}
                </text>
              )}
            </g>
          );
        })}
        <motion.circle
          cx={CENTER}
          cy={CENTER}
          r={22}
          fill="#39AA34"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        />
        <motion.circle
          cx={CENTER}
          cy={CENTER}
          r={22}
          fill="none"
          stroke="#39AA34"
          strokeWidth={1.5}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <text x={CENTER} y={CENTER + 4} textAnchor="middle" className="fill-white text-[9px] font-bold">
          HQ
        </text>
      </svg>
    </div>
  );
}
