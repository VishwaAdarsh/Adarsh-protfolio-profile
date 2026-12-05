import { useEffect, useState } from "react";
import { m as M, AnimatePresence } from "motion/react";
import { Terminal } from "lucide-react";

const BOOT_LINES = [
  { text: "> initializing dev_studio_pro kernel...", status: "OK", delay: 0 },
  { text: "> mounting neural_engine & motion_core...", status: "OK", delay: 550 },
  { text: "> loading portfolio.modules [projects, ai, certs]...", status: "OK", delay: 1200 },
  { text: "> compiling parrot_green.theme // ready", status: "LIVE", delay: 1900 },
];

export default function DevPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState(0);
  const [activeLines, setActiveLines] = useState(1);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const lineTimers = BOOT_LINES.slice(1).map((line, idx) =>
      setTimeout(() => setActiveLines(idx + 2), line.delay)
    );

    const start = performance.now();
    const fillDuration = 2750;
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / fillDuration, 1);
      // Smooth easeOutCubic progression 0 -> 100%
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(Math.round(eased * 100), 100);
      setProgress(pct);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    // 3.0s total display, then smooth exit
    const doneTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3000);

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setVisible(false);
        onComplete?.();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(doneTimer);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleKey);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <M.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070A08] px-4"
          aria-label="Loading Developer Mode Portfolio"
          role="status"
        >
          {/* Same website dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#2DEB6A_1px,transparent_1px)] [background-size:34px_34px] opacity-[0.14] pointer-events-none"
          />

          {/* Ambient parrot-green & lime glow */}
          <div
            aria-hidden="true"
            className="absolute w-80 sm:w-[440px] h-80 sm:h-[440px] rounded-full bg-[#2DEB6A]/12 blur-[120px] pointer-events-none"
          />

          {/* Developer Mode Card */}
          <M.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[540px] rounded-2xl bg-[#111713]/90 backdrop-blur-2xl border border-[#2DEB6A]/30 shadow-[0_20px_60px_rgba(0,0,0,0.65),0_0_40px_rgba(45,235,106,0.12)] overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1C261F] bg-[#0B100D]/90">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A3D]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C6F75A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2DEB6A]"></span>
                <span className="ml-2 text-xs font-mono text-[#9AABA1] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#2DEB6A]" />
                  adarsh@dev-studio:~
                </span>
              </div>

              <button
                onClick={() => {
                  setVisible(false);
                  onComplete?.();
                }}
                className="text-[11px] font-mono uppercase tracking-wider text-[#9AABA1] hover:text-[#2DEB6A] px-2.5 py-0.5 rounded border border-[#1C261F] hover:border-[#2DEB6A]/40 transition-colors"
              >
                Skip
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 space-y-5 font-mono">
              {/* Prominent DEVELOPER MODE Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2DEB6A]/10 border border-[#2DEB6A]/30">
                  <span className="w-2 h-2 rounded-full bg-[#2DEB6A] animate-pulse"></span>
                  <span className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#2DEB6A]">
                    DEVELOPER MODE
                  </span>
                </div>
                <span className="text-xs text-[#FF8A3D] font-semibold">v2.0 // LIVE</span>
              </div>

              {/* Boot Logs */}
              <div className="space-y-2.5 text-xs sm:text-sm min-h-[112px]">
                {BOOT_LINES.slice(0, activeLines).map((line, i) => (
                  <M.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-between gap-2 text-[#F2F7F4]"
                  >
                    <span className="truncate text-[#C9D6CE]">{line.text}</span>
                    <span
                      className={`text-[11px] font-bold flex-shrink-0 ${
                        line.status === "LIVE" ? "text-[#C6F75A]" : "text-[#2DEB6A]"
                      }`}
                    >
                      [{line.status}]
                    </span>
                  </M.div>
                ))}
              </div>

              {/* 0 to 100% Progress */}
              <div className="pt-4 border-t border-[#1C261F] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#9AABA1] tracking-wider uppercase">
                    Loading Workspace
                  </span>
                  <span className="text-base sm:text-lg font-bold bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] bg-clip-text text-transparent">
                    {progress}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#070A08] border border-[#1C261F] overflow-hidden p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] shadow-[0_0_12px_rgba(45,235,106,0.5)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </M.div>
        </M.div>
      )}
    </AnimatePresence>
  );
}
