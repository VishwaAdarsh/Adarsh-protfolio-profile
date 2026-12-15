import { useEffect, useRef } from "react";
import { useTheme } from "@/context/useTheme";

const EVADE_HZ = 2.2;
const EVADE_DAMPING = 0.42;
const EVADE_PUSH = 2.3;
const EVADE_PULL = 0.16;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function DotmarkWordmark({
  word = "ADARSH.",
  className = "",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let dots = [];
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = false;
    let lastTime = performance.now();
    let lastSwirlTime = 0;

    const pointer = {
      active: false,
      down: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      lastX: 0,
      lastY: 0,
    };

    const sampleWordmark = () => {
      const rect = container.getBoundingClientRect();
      viewW = Math.max(280, Math.floor(rect.width));
      viewH = Math.max(100, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;

      // Offscreen rasterization of the wordmark
      const off = document.createElement("canvas");
      off.width = viewW;
      off.height = viewH;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      // Fit font size cleanly to container width & height
      const fontStack =
        '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif';
      let fontSize = Math.floor(viewH * 0.88);
      octx.font = `900 ${fontSize}px ${fontStack}`;
      const measured = octx.measureText(word).width;
      if (measured > viewW * 0.94) {
        fontSize = Math.floor(fontSize * ((viewW * 0.94) / measured));
      }

      octx.clearRect(0, 0, viewW, viewH);
      octx.font = `900 ${fontSize}px ${fontStack}`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#ffffff";
      octx.fillText(word, viewW / 2, viewH / 2 + fontSize * 0.04);

      const img = octx.getImageData(0, 0, viewW, viewH).data;
      const isSmall = viewW < 640;
      const dotMaxR = isSmall ? 2.8 : 4.3;
      const pitch = isSmall ? 6.5 : 9.8;

      const nextDots = [];
      for (let y = pitch * 0.5; y < viewH; y += pitch) {
        for (let x = pitch * 0.5; x < viewW; x += pitch) {
          const px = Math.floor(x);
          const py = Math.floor(y);
          const alpha = img[(py * viewW + px) * 4 + 3] / 255;
          if (alpha > 0.14) {
            const baseR = dotMaxR * Math.pow(alpha, 0.68);
            nextDots.push({
              hx: x,
              hy: y,
              ox: 0,
              oy: 0,
              vx: 0,
              vy: 0,
              r: baseR,
              t: x / viewW,
            });
          }
        }
      }
      dots = nextDots;
    };

    const stirSwirl = (cx, cy, radius, strength) => {
      const r2 = radius * radius;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.hx + d.ox - cx;
        const dy = d.hy + d.oy - cy;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < r2 && dist2 > 0.01) {
          const dist = Math.sqrt(dist2);
          const falloff = 1 - dist / radius;
          const force = falloff * falloff * strength;
          // Tangential swirl + slight outward burst
          d.vx += (-dy / dist) * force + (dx / dist) * force * 0.28;
          d.vy += (dx / dist) * force + (dy / dist) * force * 0.28;
        }
      }
    };

    const drawFrame = (now) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const omega = 2 * Math.PI * EVADE_HZ;
      const k = omega * omega;
      const damp = 2 * EVADE_DAMPING * omega;
      const radius = viewW < 640 ? 75 : 115;
      const r2 = radius * radius;

      if (pointer.active && now - lastSwirlTime > 110) {
        lastSwirlTime = now;
        stirSwirl(
          pointer.x,
          pointer.y,
          radius * 0.95,
          pointer.down ? 240 : 120
        );
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const isDark = themeRef.current === "dark";
      const grad = ctx.createLinearGradient(0, 0, viewW, 0);
      if (isDark) {
        grad.addColorStop(0, "#2DEB6A");
        grad.addColorStop(0.5, "#6CF59A");
        grad.addColorStop(1, "#C6F75A");
      } else {
        grad.addColorStop(0, "#0E7A3A");
        grad.addColorStop(0.5, "#16A34A");
        grad.addColorStop(1, "#4D7C0F");
      }
      ctx.fillStyle = grad;

      const timeSec = now * 0.001;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!reducedMotion) {
          // Pointer repulsion + directional pull
          if (pointer.active) {
            const px = d.hx + d.ox - pointer.x;
            const py = d.hy + d.oy - pointer.y;
            const dist2 = px * px + py * py;
            if (dist2 < r2 && dist2 > 0.01) {
              const dist = Math.sqrt(dist2);
              const f = 1 - dist / radius;
              const push = f * f * EVADE_PUSH * 60;
              d.vx += (px / dist) * push + pointer.vx * f * EVADE_PULL;
              d.vy += (py / dist) * push + pointer.vy * f * EVADE_PULL;
            }
          }

          // Spring back to home
          const ax = -k * d.ox - damp * d.vx;
          const ay = -k * d.oy - damp * d.vy;
          d.vx += ax * dt;
          d.vy += ay * dt;
          d.ox = clamp(d.ox + d.vx * dt, -48, 48);
          d.oy = clamp(d.oy + d.vy * dt, -48, 48);
        }

        // Subtle ambient breathing pulse on dot radius
        const pulse = reducedMotion
          ? 1
          : 0.94 + 0.08 * Math.sin(timeSec * 2.2 + d.t * 6.0);
        const drawR = Math.max(0.6, d.r * pulse);

        ctx.beginPath();
        ctx.arc(d.hx + d.ox, d.hy + d.oy, drawR, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.82;
      pointer.vy *= 0.82;

      if (visible && !reducedMotion) {
        raf = requestAnimationFrame(drawFrame);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (running || !visible) return;
      running = true;
      lastTime = performance.now();
      raf = requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const updatePointerPos = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.vx = clamp(x - pointer.lastX, -40, 40);
      pointer.vy = clamp(y - pointer.lastY, -40, 40);
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.x = x;
      pointer.y = y;
    };

    const onPointerEnter = (e) => {
      pointer.active = true;
      const rect = container.getBoundingClientRect();
      pointer.x = pointer.lastX = e.clientX - rect.left;
      pointer.y = pointer.lastY = e.clientY - rect.top;
      startLoop();
    };

    const onPointerMove = (e) => {
      pointer.active = true;
      updatePointerPos(e);
      startLoop();
    };

    const onPointerDown = (e) => {
      pointer.active = true;
      pointer.down = true;
      updatePointerPos(e);
      stirSwirl(pointer.x, pointer.y, 130, 320);
      startLoop();
    };

    const onPointerUp = () => {
      pointer.down = false;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.down = false;
    };

    sampleWordmark();
    drawFrame(performance.now());

    const ro = new ResizeObserver(() => {
      sampleWordmark();
      if (!running) drawFrame(performance.now());
    });
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
      else stopLoop();
    });
    io.observe(container);

    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [word, theme]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[92px] sm:h-[140px] md:h-[185px] lg:h-[220px] select-none cursor-crosshair overflow-hidden ${className}`}
    >
      <span className="sr-only">{word}</span>
      <canvas ref={canvasRef} aria-hidden="true" className="block w-full h-full" />
    </div>
  );
}
