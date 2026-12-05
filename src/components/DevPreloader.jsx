import { useEffect, useState } from "react";
import { m as M, AnimatePresence } from "motion/react";
import { Terminal } from "lucide-react";

const BOOT_LINES = [
  { text: "> initializing dev_studio_pro kernel...", status: "OK", delay: 0 },
  { text: "> mounting neural_engine & react_fiber...", status: "OK", delay: 220 },
  { text: "> loading portfolio.modules [projects, ai, cert]...", status: "OK", delay: 460 },
  { text: "> compiling parrot_green.theme // ready", status: "LIVE", delay: 720 },
];

export default function DevPreloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState(0);
  const [activeLines, setActiveLines] = useState(1);

  useEffect(() => {
    if (!visible) return;

    const lineTimers = BOOT_LINES.slice(1).map((line, idx) =>
      setTimeout(() => setActiveLines(idx + 2), line.delay)
    );

    const start = performance.now();
    const duration = 1200;
    let raf = 0;

    const tick = (now) => {
      const pct = Math.min(Math.round(((now - start) / duration) * 100), 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const doneTimer = setTimeout(() => setVisible(false), 1400);

    const handleKey = (e) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(doneTimer);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleKey);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <M.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050706] px-4"
          aria-label="Loading Developer Portfolio"
          role="status"
        >
          {/* Subtle dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#2DEB6A_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.12] pointer-events-none"
          />

          {/* Ambient green glow */}
          <div
            aria-hidden="true"
            className="absolute w-80 h-80 rounded-full bg-[#2DEB6A]/15 blur-[110px] pointer-events-none"
          />

          {/* Developer Terminal Card */}
          <M.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[520px] rounded-2xl bg-[#0B100D]/90 backdrop-blur-2xl border border-[#2DEB6A]/30 shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(45,235,106,0.12)] overflow-hidden"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1C261F] bg-[#111713]/80">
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
                onClick={() => setVisible(false)}
                className="text-[11px] font-mono uppercase tracking-wider text-[#9AABA1] hover:text-[#2DEB6A] px-2 py-0.5 rounded border border-[#1C261F] hover:border-[#2DEB6A]/40 transition-colors"
              >
                Skip
              </button>
            </div>

            {/* Boot Logs */}
            <div className="p-5 sm:p-6 space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#FF8A3D] mb-2">
                <span>DEV MODE // BOOT SEQUENCE</span>
                <span className="text-[#2DEB6A]">v2.0</span>
              </div>

              <div className="space-y-2 min-h-[104px]">
                {BOOT_LINES.slice(0, activeLines).map((line, i) => (
                  <M.div
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between gap-2 text-[#C9D6CE]"
                  >
                    <span className="truncate">{line.text}</span>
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

              {/* Progress Bar */}
              <div className="pt-3 border-t border-[#1C261F] space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#9AABA1]">
                  <span>LOADING WORKSPACE</span>
                  <span className="text-[#2DEB6A] font-bold">{progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#111713] border border-[#1C261F] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] transition-[width] duration-75 ease-out"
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
