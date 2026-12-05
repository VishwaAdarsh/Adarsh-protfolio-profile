import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function GlowCard({ children, className, level = "2", ...props }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let lastX = 0;
    let lastY = 0;

    const update = () => {
      raf = 0;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${lastX - rect.left}px`);
      card.style.setProperty("--my", `${lastY - rect.top}px`);
    };

    const handlePointerMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };

    card.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      card.removeEventListener("pointermove", handlePointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const glassClass = level === "3" ? "glass-3" : level === "1" ? "glass-1" : "glass-2";

  return (
    <div
      ref={cardRef}
      className={cn(
        "spotlight-card relative overflow-hidden group",
        glassClass,
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
