import { useEffect } from "react";

const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

/**
 * Scrubbed scroll progress hook for the sticky Hero stage.
 * Sets CSS custom properties --p (photo blur/zoom) and --q (card rise) via rAF.
 */
export function useHeroScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (reduceMotion) {
        el.style.setProperty("--p", "0");
        el.style.setProperty("--q", "0");
        el.style.setProperty("--s", "1");
        return;
      }

      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) {
        el.style.setProperty("--p", "0");
        el.style.setProperty("--q", "0");
        el.style.setProperty("--s", "1");
        return;
      }

      const rect = el.getBoundingClientRect();
      const y = clamp(-rect.top / maxScroll);
      const p = easeOutCubic(clamp(y / 0.45));
      const q = easeOutCubic(clamp((y - 0.32) / 0.45));

      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--q", q.toFixed(4));
      el.style.setProperty("--s", (1 + p * 0.08).toFixed(4));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}
