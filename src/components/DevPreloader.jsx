import { useEffect, useState } from "react";
import { m as M, AnimatePresence } from "motion/react";

const STARS = [
  { x: "8%", y: "14%", s: 2, o: 0.5 },
  { x: "16%", y: "28%", s: 1.5, o: 0.35 },
  { x: "23%", y: "11%", s: 2, o: 0.6 },
  { x: "31%", y: "22%", s: 1.5, o: 0.4 },
  { x: "42%", y: "9%", s: 2, o: 0.55 },
  { x: "55%", y: "16%", s: 1.5, o: 0.35 },
  { x: "66%", y: "10%", s: 2.5, o: 0.65 },
  { x: "74%", y: "24%", s: 1.5, o: 0.45 },
  { x: "83%", y: "13%", s: 2, o: 0.55 },
  { x: "91%", y: "27%", s: 1.5, o: 0.4 },
  { x: "12%", y: "48%", s: 1.5, o: 0.35 },
  { x: "19%", y: "60%", s: 2, o: 0.45 },
  { x: "81%", y: "52%", s: 2, o: 0.5 },
  { x: "89%", y: "43%", s: 1.5, o: 0.35 },
  { x: "70%", y: "62%", s: 1.5, o: 0.3 },
  { x: "28%", y: "66%", s: 1.5, o: 0.3 },
];

/**
 * Computes the UFO's 3D orbit position, tilt, scale, and z-layer
 * from normalized progress p in [0, 1] (EspaceX-style front-then-back orbit).
 */
function getUfoState(p) {
  if (p < 0.26) {
    // 0% -> 26%: Fast sweep from bottom-right IN FRONT of planet to left hover
    const t = p / 0.26;
    const ease = 1 - Math.pow(1 - t, 2.2);
    return {
      x: 210 - ease * 365,
      y: 120 - ease * 155,
      rotate: -26 + ease * 18,
      scale: 0.85 + ease * 0.2,
      inFront: true,
      opacity: Math.min(t * 4, 1),
    };
  }
  if (p < 0.86) {
    // 26% -> 86%: Gentle hover & tilt oscillation on left side while planet charges
    const t = (p - 0.26) / 0.6;
    const wave = Math.sin(t * Math.PI * 3);
    return {
      x: -155 + Math.sin(t * Math.PI * 2) * 14,
      y: -35 + wave * 12,
      rotate: -6 + wave * 8,
      scale: 1.02,
      inFront: true,
      opacity: 1,
    };
  }
  // 86% -> 100%: Zip rightward BEHIND the planet and exit
  const t = (p - 0.86) / 0.14;
  const ease = t * t;
  return {
    x: -155 + ease * 355,
    y: -35 - ease * 45,
    rotate: 16,
    scale: 1.02 - ease * 0.32,
    inFront: false,
    opacity: Math.max(1 - Math.max((t - 0.65) / 0.35, 0), 0),
  };
}

export default function DevPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const fillDuration = 2750;
    let raf = 0;

    const tick = (now) => {
      const t = Math.min((now - start) / fillDuration, 1);
      const eased = 1 - Math.pow(1 - t, 1.85);
      setProgress(Math.min(Math.round(eased * 100), 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const doneTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3000);

    return () => {
      clearTimeout(doneTimer);
      cancelAnimationFrame(raf);
    };
  }, [visible, onComplete]);

  const p = progress / 100;
  const ufo = getUfoState(p);

  return (
    <AnimatePresence>
      {visible && (
        <M.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{
            background:
              "linear-gradient(to bottom, #040605 0%, #070A08 62%, #0B1910 100%)",
          }}
          aria-label="Developer Mode Loading"
          role="status"
        >
          {/* Pinpoint Stars */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {STARS.map((star, idx) => (
              <span
                key={idx}
                className="absolute rounded-full bg-[#F2F7F4]"
                style={{
                  left: star.x,
                  top: star.y,
                  width: `${star.s}px`,
                  height: `${star.s}px`,
                  opacity: star.o,
                }}
              />
            ))}
          </div>

          {/* Horizon Atmospheric Glow */}
          <div
            aria-hidden="true"
            className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[90vw] max-w-[900px] h-48 rounded-full blur-[90px] pointer-events-none"
            style={{ background: "rgba(45, 235, 106, 0.12)" }}
          />

          {/* Centerpiece Vertical Stack */}
          <div className="relative z-20 flex flex-col items-center justify-center -mt-12 sm:-mt-14">
            {/* Medium-Sized Centered Title */}
            <M.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 sm:mb-10 text-xl sm:text-2xl md:text-3xl font-mono font-bold tracking-[0.22em] uppercase text-[#F2F7F4] text-center"
            >
              DEVELOPER{" "}
              <span className="bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] bg-clip-text text-transparent">
                MODE
              </span>
            </M.h2>

            {/* Planet + Orbiting UFO Stage */}
            <div className="relative w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] flex items-center justify-center">
              {/* Outer Progress-Driven Atmospheric Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(45,235,106,0.55) 0%, rgba(198,247,90,0.22) 45%, transparent 72%)",
                  filter: `blur(${16 + p * 18}px)`,
                  opacity: 0.2 + p * 0.8,
                  transform: `scale(${0.95 + p * 0.25})`,
                }}
              />

              {/* Central Planet SVG (z-20) */}
              <svg
                viewBox="0 0 200 200"
                className="relative z-20 w-44 h-44 sm:w-52 sm:h-52 overflow-visible"
                style={{
                  filter: `brightness(${0.55 + p * 0.65}) drop-shadow(0 0 ${10 + p * 26}px rgba(45,235,106,${0.25 + p * 0.55}))`,
                }}
              >
                <defs>
                  <clipPath id="planet-clip">
                    <circle cx="100" cy="100" r="88" />
                  </clipPath>
                  <linearGradient id="planet-base" x1="20%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stopColor="#1B4D2B" />
                    <stop offset="55%" stopColor="#0E2616" />
                    <stop offset="100%" stopColor="#061009" />
                  </linearGradient>
                  <linearGradient id="planet-rim" x1="80%" y1="10%" x2="10%" y2="90%">
                    <stop offset="0%" stopColor="#C6F75A" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#2DEB6A" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#050806" stopOpacity="0.88" />
                  </linearGradient>
                </defs>

                {/* Base Sphere */}
                <circle cx="100" cy="100" r="88" fill="url(#planet-base)" />

                {/* Organic Continent / Crater Shapes */}
                <g clipPath="url(#planet-clip)" opacity={0.45 + p * 0.45}>
                  <path
                    d="M35,55 Q70,40 95,62 T148,58 Q165,78 140,98 T82,92 Q50,82 35,55 Z"
                    fill="#2DEB6A"
                    fillOpacity="0.28"
                  />
                  <path
                    d="M110,122 Q145,112 168,135 Q150,165 118,162 Q92,150 110,122 Z"
                    fill="#C6F75A"
                    fillOpacity="0.22"
                  />
                  <circle cx="62" cy="135" r="14" fill="#2DEB6A" fillOpacity="0.18" />
                  <circle cx="136" cy="84" r="9" fill="#C6F75A" fillOpacity="0.2" />
                </g>

                {/* Diagonal Crescent Terminator & Rim Highlight */}
                <circle cx="100" cy="100" r="88" fill="url(#planet-rim)" fillOpacity="0.32" />
                <circle
                  cx="100"
                  cy="100"
                  r="88"
                  fill="none"
                  stroke="#2DEB6A"
                  strokeOpacity={0.3 + p * 0.55}
                  strokeWidth="1.5"
                />
              </svg>

              {/* Orbiting UFO + Tractor Beam (z-30 in front, z-10 behind planet) */}
              <div
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{
                  zIndex: ufo.inFront ? 30 : 10,
                  opacity: ufo.opacity,
                  transform: `translate3d(${ufo.x}px, ${ufo.y}px, 0) rotate(${ufo.rotate}deg) scale(${ufo.scale})`,
                }}
              >
                <svg viewBox="0 0 120 90" className="w-24 h-20 sm:w-28 sm:h-24 overflow-visible">
                  <defs>
                    <linearGradient id="ufo-beam" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#C6F75A" stopOpacity="0.6" />
                      <stop offset="55%" stopColor="#2DEB6A" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2DEB6A" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ufo-disc" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#111713" />
                      <stop offset="50%" stopColor="#203828" />
                      <stop offset="100%" stopColor="#111713" />
                    </linearGradient>
                  </defs>

                  {/* Compact Tractor Beam Cone */}
                  <polygon points="44,36 76,36 98,86 22,86" fill="url(#ufo-beam)" />

                  {/* Underside Concentric Rings */}
                  <ellipse cx="60" cy="34" rx="22" ry="6" fill="none" stroke="#2DEB6A" strokeOpacity="0.7" strokeWidth="1.5" />
                  <ellipse cx="60" cy="35" rx="11" ry="3.5" fill="#C6F75A" fillOpacity="0.9" />

                  {/* Main Saucer Disc */}
                  <ellipse
                    cx="60"
                    cy="28"
                    rx="46"
                    ry="11"
                    fill="url(#ufo-disc)"
                    stroke="#2DEB6A"
                    strokeWidth="1.4"
                  />

                  {/* Orange Micro Rim Lights */}
                  <circle cx="28" cy="28" r="2" fill="#FF8A3D" />
                  <circle cx="60" cy="31" r="2" fill="#C6F75A" />
                  <circle cx="92" cy="28" r="2" fill="#FF8A3D" />

                  {/* Upper Glass Dome */}
                  <path
                    d="M38,25 C40,9 80,9 82,25 Z"
                    fill="#14291C"
                    stroke="#C6F75A"
                    strokeOpacity="0.85"
                    strokeWidth="1.4"
                  />
                  {/* Dome Specular Highlight */}
                  <path
                    d="M46,18 C52,13 65,13 72,17"
                    fill="none"
                    stroke="#F2F7F4"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Percentage Readout (0% -> 100%) */}
            <p className="mt-7 sm:mt-8 font-mono text-lg sm:text-xl font-semibold tabular-nums tracking-widest text-[#F2F7F4]">
              <span className="text-[#2DEB6A]">{progress}</span>%
            </p>
          </div>

          {/* Bottom AI, Tech & Developer Cyber Horizon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 right-0 w-full h-[20vh] sm:h-[24vh] pointer-events-none z-10"
          >
            {/* Back Cyber Grid Terrain */}
            <path
              d="M0,126 L220,126 L260,104 L520,104 L560,128 L880,128 L920,102 L1190,102 L1230,124 L1440,124 L1440,220 L0,220 Z"
              fill="#0A170E"
            />
            {/* Front Horizon */}
            <path
              d="M0,158 L310,158 L345,142 L680,142 L720,160 L1040,160 L1080,140 L1440,140 L1440,220 L0,220 Z"
              fill="#050B07"
            />

            {/* Left: AI Neural Network Cluster */}
            <g opacity="0.85">
              <line x1="110" y1="138" x2="165" y2="96" stroke="#2DEB6A" strokeOpacity="0.45" strokeWidth="1.2" />
              <line x1="165" y1="96" x2="225" y2="118" stroke="#C6F75A" strokeOpacity="0.4" strokeWidth="1.2" />
              <line x1="165" y1="96" x2="195" y2="72" stroke="#2DEB6A" strokeOpacity="0.5" strokeWidth="1.2" />
              <line x1="195" y1="72" x2="255" y2="88" stroke="#FF8A3D" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="110" cy="138" r="3" fill="#2DEB6A" />
              <circle cx="165" cy="96" r="3.5" fill="#C6F75A" />
              <circle cx="195" cy="72" r="3.5" fill="#2DEB6A" />
              <circle cx="225" cy="118" r="2.8" fill="#FF8A3D" />
              <circle cx="255" cy="88" r="3" fill="#2DEB6A" />
            </g>

            {/* Center-Left: Server Rack & Data Nodes */}
            <g transform="translate(360, 92)">
              <rect x="0" y="0" width="28" height="52" rx="3" fill="#0D1F14" stroke="#2DEB6A" strokeOpacity="0.45" strokeWidth="1.1" />
              <line x1="5" y1="10" x2="23" y2="10" stroke="#2DEB6A" strokeOpacity="0.35" strokeWidth="1.2" />
              <line x1="5" y1="18" x2="23" y2="18" stroke="#2DEB6A" strokeOpacity="0.35" strokeWidth="1.2" />
              <line x1="5" y1="26" x2="23" y2="26" stroke="#2DEB6A" strokeOpacity="0.35" strokeWidth="1.2" />
              <circle cx="20" cy="36" r="2" fill="#2DEB6A" />
              <circle cx="13" cy="36" r="2" fill="#FF8A3D" />

              <rect x="36" y="14" width="24" height="38" rx="3" fill="#0A170E" stroke="#C6F75A" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx="48" cy="24" r="2" fill="#C6F75A" />
              <circle cx="48" cy="34" r="2" fill="#2DEB6A" />
            </g>

            {/* Circuit Trace Connectors across Horizon */}
            <path
              d="M440,142 L620,142 L645,128 L790,128"
              fill="none"
              stroke="#2DEB6A"
              strokeOpacity="0.3"
              strokeWidth="1.2"
              strokeDasharray="6 5"
            />
            <circle cx="645" cy="128" r="2.5" fill="#C6F75A" />
            <circle cx="790" cy="128" r="2.5" fill="#2DEB6A" />

            {/* Code & Binary Tech Glyphs */}
            <text x="695" y="114" fill="#2DEB6A" fillOpacity="0.45" fontSize="13" fontFamily="monospace" fontWeight="bold">
              &lt;/&gt;
            </text>
            <text x="955" y="122" fill="#C6F75A" fillOpacity="0.4" fontSize="11" fontFamily="monospace">
              &#123; AI &#125;
            </text>

            {/* Right: Quantum Microchip & Tech Core */}
            <g transform="translate(1150, 74)">
              <rect x="12" y="12" width="54" height="54" rx="8" fill="#0D1F14" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.4" />
              <rect x="24" y="24" width="30" height="30" rx="4" fill="#070A08" stroke="#C6F75A" strokeOpacity="0.7" strokeWidth="1.2" />
              <circle cx="39" cy="39" r="5" fill="#2DEB6A" fillOpacity="0.85" />
              {/* Chip Pins */}
              <line x1="25" y1="2" x2="25" y2="12" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
              <line x1="39" y1="2" x2="39" y2="12" stroke="#FF8A3D" strokeOpacity="0.75" strokeWidth="1.5" />
              <line x1="53" y1="2" x2="53" y2="12" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
              <line x1="2" y1="26" x2="12" y2="26" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
              <line x1="2" y1="39" x2="12" y2="39" stroke="#C6F75A" strokeOpacity="0.7" strokeWidth="1.5" />
              <line x1="2" y1="52" x2="12" y2="52" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
              <line x1="66" y1="26" x2="76" y2="26" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
              <line x1="66" y1="39" x2="76" y2="39" stroke="#FF8A3D" strokeOpacity="0.75" strokeWidth="1.5" />
              <line x1="66" y1="52" x2="76" y2="52" stroke="#2DEB6A" strokeOpacity="0.6" strokeWidth="1.5" />
            </g>
          </svg>
        </M.div>
      )}
    </AnimatePresence>
  );
}
