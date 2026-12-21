import { useRef, useEffect, useState } from "react";
import { m as M, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export default function GlowCard({ children, className, level = "2", ...props }) {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setCanTilt(true);

    let raf = 0;
    let lastX = 0;
    let lastY = 0;

    const update = () => {
      raf = 0;
      const rect = card.getBoundingClientRect();
      const relX = lastX - rect.left;
      const relY = lastY - rect.top;
      card.style.setProperty("--mx", `${relX}px`);
      card.style.setProperty("--my", `${relY}px`);

      // Subtle 3D micro-tilt (±2.6deg)
      const nx = (relX / Math.max(1, rect.width) - 0.5) * 2;
      const ny = (relY / Math.max(1, rect.height) - 0.5) * 2;
      rawRotateY.set(nx * 2.6);
      rawRotateX.set(-ny * 2.6);
    };

    const handlePointerMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };

    const handlePointerLeave = () => {
      rawRotateX.set(0);
      rawRotateY.set(0);
    };

    card.addEventListener("pointermove", handlePointerMove, { passive: true });
    card.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      card.removeEventListener("pointermove", handlePointerMove);
      card.removeEventListener("pointerleave", handlePointerLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [rawRotateX, rawRotateY]);

  const glassClass = level === "3" ? "glass-3" : level === "1" ? "glass-1" : "glass-2";

  return (
    <M.div
      ref={cardRef}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      whileHover={canTilt ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "spotlight-card relative overflow-hidden group",
        glassClass,
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </M.div>
  );
}
