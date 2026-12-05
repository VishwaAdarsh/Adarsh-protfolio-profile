import { useEffect, useState } from "react";
import { m as M, AnimatePresence } from "motion/react";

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
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(Math.round(eased * 100), 100);
      setProgress(pct);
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

  return (
    <AnimatePresence>
      {visible && (
        <M.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070A08] px-4 text-center"
          aria-label="Developer Mode Loading"
          role="status"
        >
          {/* Website dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#2DEB6A_1px,transparent_1px)] [background-size:34px_34px] opacity-[0.14] pointer-events-none"
          />

          {/* Soft ambient parrot-green glow */}
          <div
            aria-hidden="true"
            className="absolute w-80 sm:w-[420px] h-80 sm:h-[420px] rounded-full bg-[#2DEB6A]/10 blur-[120px] pointer-events-none"
          />

          {/* Minimal Centered Content */}
          <M.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center space-y-6"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-mono font-semibold tracking-[0.24em] uppercase text-[#F2F7F4]">
              DEVELOPER{" "}
              <span className="bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] bg-clip-text text-transparent">
                MODE
              </span>
            </h2>

            <div className="w-56 sm:w-72 space-y-2.5">
              <div className="w-full h-1.5 rounded-full bg-[#111713] border border-[#1C261F] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] shadow-[0_0_12px_rgba(45,235,106,0.45)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="font-mono text-sm sm:text-base font-semibold tracking-widest text-[#2DEB6A]">
                {progress}%
              </p>
            </div>
          </M.div>
        </M.div>
      )}
    </AnimatePresence>
  );
}
