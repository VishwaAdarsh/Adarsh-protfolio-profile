import { useEffect, useState } from "react";
import { m as M, useMotionValue, useSpring } from "motion/react";

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const x = useSpring(mouseX, { stiffness: 320, damping: 30, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 320, damping: 30, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isHoverCapable = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isHoverCapable || reducedMotion) return;

    setEnabled(true);

    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") {
        setVisible(false);
        return;
      }
      mouseX.set(e.clientX - 64);
      mouseY.set(e.clientY - 64);
      setVisible(true);
    };

    const handlePointerDown = (e) => {
      if (e.pointerType !== "touch") setPressed(true);
    };
    const handlePointerUp = () => setPressed(false);
    const handlePointerLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <M.div
      aria-hidden="true"
      className="cursor-glow w-32 h-32 fixed top-0 left-0 pointer-events-none"
      style={{
        x,
        y,
        zIndex: 9999,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.78 : 1,
      }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
