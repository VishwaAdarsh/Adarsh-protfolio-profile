import {
  useRef,
  useState,
  useEffect,
  useCallback,
  useId,
  startTransition,
} from "react";
import { X, ChevronLeft, ChevronRight, Sparkles, Move } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

const photos = [
  {
    src: "./images/ai.jpg",
    title: "Artificial Intelligence",
    tag: "AI Core",
    year: "2026",
    caption: "Exploring generative models, intelligent agents, and next-gen compute.",
  },
  {
    src: "./images/dev_workspace.jpg",
    title: "Developer Life & Builds",
    tag: "Workspace",
    year: "2026",
    caption: "Where ideas turn into production code, APIs, and polished interfaces.",
  },
  {
    src: "./images/coding.jpg",
    title: "Software Engineering",
    tag: "Coding",
    year: "2026",
    caption: "Clean architecture, React, Python, and full-stack problem solving.",
  },
  {
    src: "./images/neural_network.jpg",
    title: "Neural Networks",
    tag: "Deep Learning",
    year: "2025",
    caption: "Transforming raw datasets into predictive insights and AI workflows.",
  },
  {
    src: "./images/robot.jpg",
    title: "ML & Robotics",
    tag: "Automation",
    year: "2025",
    caption: "Bridging human creativity with autonomous intelligent systems.",
  },
  {
    src: "./images/cloud_architecture.jpg",
    title: "Cloud Architecture",
    tag: "Infrastructure",
    year: "2026",
    caption: "Scalable backends, databases, and fast cloud deployments.",
  },
  {
    src: "./images/quantum_compute.jpg",
    title: "Quantum Compute",
    tag: "Hardware",
    year: "2026",
    caption: "Next-generation silicon, optical interconnects, and parallel compute.",
  },
  {
    src: "./images/terminal_matrix.jpg",
    title: "Terminal & Telemetry",
    tag: "DevOps",
    year: "2026",
    caption: "Real-time CLI workflows, system observability, and live metrics.",
  },
  {
    src: "./images/data_pipeline.jpg",
    title: "Streaming Pipelines",
    tag: "Data Eng",
    year: "2025",
    caption: "High-throughput vector streams, ETL flows, and lakehouse storage.",
  },
  {
    src: "./images/llm_agents.jpg",
    title: "Autonomous Agents",
    tag: "Multi-Agent",
    year: "2026",
    caption: "Orchestrating tool-using LLM graphs and reasoning pipelines.",
  },
  {
    src: "./images/cyber_security.jpg",
    title: "Cryptographic Core",
    tag: "Security",
    year: "2025",
    caption: "Zero-trust systems, encrypted payloads, and resilient APIs.",
  },
  {
    src: "./images/hackathon_build.jpg",
    title: "Hackathon Sprints",
    tag: "Prototyping",
    year: "2026",
    caption: "Late-night shipping, rapid iteration, and turning concepts into demos.",
  },
];

const DRAG_THRESHOLD = 4;
const WARP_MIN_SCALE = 0.25;
const IDLE_VEL_DECAY_MS = 80;
const SPEED_FULL_INFLUENCE = 2000;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const toRadians = (deg) => (deg * Math.PI) / 180;

function calcArcTransform({
  cellCenterX,
  cellCenterY,
  viewportW,
  viewportH,
  arcAxis,
  arcMaxAngleDeg,
  arcAmount,
}) {
  const maxAngle =
    toRadians(arcMaxAngleDeg) * Math.max(0, Math.min(1, arcAmount));
  if (maxAngle === 0) {
    return { z: 0, yawDeg: 0, pitchDeg: 0, edgeFactor: 0 };
  }
  if (arcAxis === "horizontal") {
    const dx = (cellCenterX - viewportW / 2) / (viewportW / 2);
    const angle = dx * maxAngle;
    const radius = viewportW / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const yawDeg = -(angle * 180) / Math.PI;
    const edgeFactor = Math.min(1, Math.abs(dx));
    return { z, yawDeg, pitchDeg: 0, edgeFactor };
  }
  const dy = (cellCenterY - viewportH / 2) / (viewportH / 2);
  const angle = dy * maxAngle;
  const radius = viewportH / (2 * Math.sin(Math.max(0.001, maxAngle)));
  const z = -radius * (Math.cos(angle) - 1);
  const pitchDeg = (angle * 180) / Math.PI;
  const edgeFactor = Math.min(1, Math.abs(dy));
  return { z, yawDeg: 0, pitchDeg, edgeFactor };
}

function cellHash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 69069) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967295;
}

export default function Gallery() {
  const containerRef = useRef(null);
  const [viewport, setViewport] = useState({ w: 1000, h: 560 });

  const isMobile = viewport.w < 640;
  const cellSize = isMobile ? 168 : 225;
  const zoomValue = 0.74;
  const warpSpeedShrink = 0.14;
  const warpEase = 0.12;
  const morphEnabled = !isMobile;
  const morphSquash = 0.18;
  const morphSkew = 5;
  const rgbAmount = 6;
  const scatter = 0.52;
  const sizeVariation = 0.55;
  const density = 0.84;
  const arcAmount = 0.58;
  const arcMaxAngleDeg = 24;
  const arcAxis = "horizontal";
  const edgeFade = 0.25;
  const parallaxEnabled = !isMobile;
  const parallaxStrength = 0.09;
  const parallaxEase = 0.12;
  const inertiaEnabled = true;
  const throwFriction = 0.92;
  const throwVelocityScale = 1;
  const throwMinSpeed = 80;
  const throwMaxSpeed = 2400;

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [targetOffset, setTargetOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [targetMouseOffset, setTargetMouseOffset] = useState({ x: 0, y: 0 });
  const [introT, setIntroT] = useState(0);
  const [dragScale, setDragScale] = useState(0.75);
  const [morphFx, setMorphFx] = useState({ sx: 1, sy: 1, skew: 0, rgb: 0 });
  const [inertia, setInertia] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState(null);

  const reactId = useId();
  const rgbFilterId = "idg-rgb-" + reactId.replace(/[^a-zA-Z0-9_-]/g, "");

  const lightboxOpenRef = useRef(false);
  const pressedIndexRef = useRef(null);
  const inertiaRef = useRef(inertia);
  const velocityRef = useRef({ x: 650, y: 0 });
  const lastMoveRef = useRef({ x: 0, y: 0, t: 0 });
  const inertiaActiveRef = useRef(false);
  const isPressingRef = useRef(false);
  const draggingRef = useRef(false);
  const offsetRef = useRef(offset);
  const targetOffsetRef = useRef(targetOffset);
  const targetMouseOffsetRef = useRef(targetMouseOffset);
  const pressPosRef = useRef({ x: 0, y: 0 });
  const startOffsetRef = useRef({ x: 0, y: 0 });
  const didDragRef = useRef(false);
  const lastTimeRef = useRef(performance.now());

  useEffect(() => {
    lightboxOpenRef.current = activeIndex !== null;
  }, [activeIndex]);
  useEffect(() => {
    inertiaRef.current = inertia;
  }, [inertia]);
  useEffect(() => {
    draggingRef.current = isDragging;
  }, [isDragging]);
  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);
  useEffect(() => {
    targetOffsetRef.current = targetOffset;
  }, [targetOffset]);
  useEffect(() => {
    targetMouseOffsetRef.current = targetMouseOffset;
  }, [targetMouseOffset]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const commitInertiaToBase = useCallback(() => {
    const currentOffset = offsetRef.current;
    const currentInertia = inertiaRef.current || { x: 0, y: 0 };
    const committed = {
      x: currentOffset.x + currentInertia.x,
      y: currentOffset.y + currentInertia.y,
    };
    setOffset(committed);
    setTargetOffset(committed);
    setInertia({ x: 0, y: 0 });
    inertiaActiveRef.current = false;
  }, []);

  // Track container dimensions
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const cr = entry.contentRect;
      setViewport({ w: cr.width, h: cr.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Horizontal wheel pans gallery while letting vertical scroll pass through
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (lightboxOpenRef.current) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const delta = e.deltaX;
      setTargetOffset((prev) => ({ x: prev.x - delta, y: prev.y }));
      velocityRef.current.x = clamp(
        velocityRef.current.x - delta * 25,
        -throwMaxSpeed,
        throwMaxSpeed
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [throwMaxSpeed]);

  // Main RAF animator — active only while visible in viewport
  useEffect(() => {
    let raf = 0;
    let running = false;

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      setIntroT((p) => (p > 10 ? p : p + dt));

      if (!draggingRef.current) {
        setOffset((prev) => {
          const tx = targetOffsetRef.current.x;
          const ty = targetOffsetRef.current.y;
          const nx = prev.x + (tx - prev.x) * 0.15;
          const ny = prev.y + (ty - prev.y) * 0.15;
          return {
            x: Math.abs(nx - tx) < 0.1 ? tx : nx,
            y: Math.abs(ny - ty) < 0.1 ? ty : ny,
          };
        });
      }

      if (inertiaEnabled && inertiaActiveRef.current) {
        const f = Math.pow(throwFriction, dt * 60);
        velocityRef.current.x *= f;
        velocityRef.current.y *= f;
        const speed = Math.hypot(velocityRef.current.x, velocityRef.current.y);
        if (speed < 1) {
          const direction = Math.atan2(
            velocityRef.current.y,
            velocityRef.current.x
          );
          velocityRef.current.x = Math.cos(direction) * 1e-4;
          velocityRef.current.y = Math.sin(direction) * 1e-4;
        }
        setInertia((prev) => ({
          x: prev.x + velocityRef.current.x * dt,
          y: prev.y + velocityRef.current.y * dt,
        }));
      }

      if (
        isPressingRef.current &&
        now - lastMoveRef.current.t > IDLE_VEL_DECAY_MS
      ) {
        const decay = Math.pow(0.85, dt * 60);
        velocityRef.current.x *= decay;
        velocityRef.current.y *= decay;
      }

      if (!isPressingRef.current && !inertiaActiveRef.current) {
        const idleDecay = Math.pow(0.9, dt * 60);
        velocityRef.current.x *= idleDecay;
        velocityRef.current.y *= idleDecay;
      }

      const speedNow = Math.hypot(velocityRef.current.x, velocityRef.current.y);
      const influence = Math.min(1, speedNow / SPEED_FULL_INFLUENCE);
      const pressed = isPressingRef.current || draggingRef.current;
      let warpTarget = pressed
        ? zoomValue - warpSpeedShrink * influence
        : 1 - warpSpeedShrink * influence * 0.5;
      warpTarget = clamp(warpTarget, WARP_MIN_SCALE, 1);

      setDragScale((prev) => {
        const next = prev + (warpTarget - prev) * warpEase;
        return Math.abs(next - warpTarget) < 0.001 ? warpTarget : next;
      });

      const infX = clamp(velocityRef.current.x / SPEED_FULL_INFLUENCE, -1, 1);
      const infY = clamp(velocityRef.current.y / SPEED_FULL_INFLUENCE, -1, 1);
      const tSx = morphEnabled ? 1 - morphSquash * Math.abs(infY) : 1;
      const tSy = morphEnabled ? 1 - morphSquash * Math.abs(infX) : 1;
      const tSkew = morphEnabled ? -infX * morphSkew : 0;
      const tRgb = morphEnabled
        ? infX * rgbAmount + infY * rgbAmount * 0.35
        : 0;

      setMorphFx((prev) => {
        const k = 0.18;
        const nsx = prev.sx + (tSx - prev.sx) * k;
        const nsy = prev.sy + (tSy - prev.sy) * k;
        const nsk = prev.skew + (tSkew - prev.skew) * k;
        const nrgb = prev.rgb + (tRgb - prev.rgb) * k;
        return {
          sx: Math.abs(nsx - tSx) < 0.001 ? tSx : nsx,
          sy: Math.abs(nsy - tSy) < 0.001 ? tSy : nsy,
          skew: Math.abs(nsk - tSkew) < 0.01 ? tSkew : nsk,
          rgb: Math.abs(nrgb - tRgb) < 0.01 ? tRgb : nrgb,
        };
      });

      if (parallaxEnabled && !draggingRef.current) {
        setMouseOffset((prev) => {
          const tx = targetMouseOffsetRef.current.x;
          const ty = targetMouseOffsetRef.current.y;
          const nx = prev.x + (tx - prev.x) * parallaxEase;
          const ny = prev.y + (ty - prev.y) * parallaxEase;
          return {
            x: Math.abs(nx - tx) < 0.1 ? tx : nx,
            y: Math.abs(ny - ty) < 0.1 ? ty : ny,
          };
        });
      } else {
        setMouseOffset((prev) => {
          const nx = prev.x * (1 - parallaxEase);
          const ny = prev.y * (1 - parallaxEase);
          return {
            x: Math.abs(nx) < 0.1 ? 0 : nx,
            y: Math.abs(ny) < 0.1 ? 0 : ny,
          };
        });
      }

      if (running) raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      lastTimeRef.current = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startLoop();
      else stopLoop();
    });
    if (containerRef.current) io.observe(containerRef.current);

    return () => {
      io.disconnect();
      stopLoop();
    };
  }, [
    inertiaEnabled,
    throwFriction,
    parallaxEnabled,
    parallaxEase,
    zoomValue,
    warpSpeedShrink,
    warpEase,
    morphEnabled,
    morphSquash,
    morphSkew,
    rgbAmount,
  ]);

  const handlePointerDown = useCallback(
    (e) => {
      if (
        inertiaActiveRef.current ||
        (inertiaRef.current?.x || 0) !== 0 ||
        (inertiaRef.current?.y || 0) !== 0
      ) {
        commitInertiaToBase();
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      isPressingRef.current = true;
      didDragRef.current = false;
      setIsDragging(false);
      lastMoveRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
      velocityRef.current = { x: 0, y: 0 };
      pressPosRef.current = { x: e.clientX, y: e.clientY };
      startOffsetRef.current = offsetRef.current;
    },
    [commitInertiaToBase]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (isPressingRef.current) {
        const now = performance.now();
        const dt = Math.max(0.001, (now - lastMoveRef.current.t) / 1000);
        const dx = e.clientX - lastMoveRef.current.x;
        const dy = e.clientY - lastMoveRef.current.y;
        const vx = clamp(
          (dx / dt) * throwVelocityScale,
          -throwMaxSpeed,
          throwMaxSpeed
        );
        const vy = clamp(
          (dy / dt) * throwVelocityScale,
          -throwMaxSpeed,
          throwMaxSpeed
        );
        velocityRef.current.x = vx * 0.6 + velocityRef.current.x * 0.4;
        velocityRef.current.y = vy * 0.6 + velocityRef.current.y * 0.4;
        lastMoveRef.current = { x: e.clientX, y: e.clientY, t: now };
      }

      const suppressParallax = isPressingRef.current || isDragging;
      if (
        parallaxEnabled &&
        !draggingRef.current &&
        containerRef.current &&
        !suppressParallax
      ) {
        const rect = containerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        setTargetMouseOffset({
          x: (rect.width / 2 - mouseX) * parallaxStrength,
          y: (rect.height / 2 - mouseY) * parallaxStrength,
        });
      }

      if (!isPressingRef.current) return;
      const dx = e.clientX - pressPosRef.current.x;
      const dy = e.clientY - pressPosRef.current.y;

      if (!isDragging && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        setIsDragging(true);
        draggingRef.current = true;
        didDragRef.current = true;
        startOffsetRef.current = offsetRef.current;
      }

      if (draggingRef.current) {
        const nx = startOffsetRef.current.x + dx;
        const ny = startOffsetRef.current.y + dy;
        startTransition(() => {
          setOffset({ x: nx, y: ny });
          setTargetOffset({ x: nx, y: ny });
        });
      }
    },
    [isDragging, parallaxEnabled, parallaxStrength, throwVelocityScale, throwMaxSpeed]
  );

  const handlePointerUp = useCallback(() => {
    isPressingRef.current = false;
    const speed = Math.hypot(velocityRef.current.x, velocityRef.current.y);
    if (inertiaEnabled && speed >= throwMinSpeed) {
      inertiaActiveRef.current = true;
    } else {
      inertiaActiveRef.current = false;
      velocityRef.current = { x: 0, y: 0 };
      setInertia({ x: 0, y: 0 });
    }
    setIsDragging(false);
    draggingRef.current = false;
    setTargetMouseOffset({ x: 0, y: 0 });

    const pressedIdx = pressedIndexRef.current;
    pressedIndexRef.current = null;
    if (!didDragRef.current && pressedIdx !== null) {
      setActiveIndex(pressedIdx);
    }
  }, [inertiaEnabled, throwMinSpeed]);

  const handlePointerLeave = useCallback(() => {
    setTargetMouseOffset({ x: 0, y: 0 });
  }, []);

  const stepBy = useCallback(
    (dir) => {
      commitInertiaToBase();
      setTargetOffset((prev) => ({ x: prev.x - dir * cellSize * 1.4, y: prev.y }));
    },
    [cellSize, commitInertiaToBase]
  );

  // Build visible infinite grid cells
  const rgbActive = Math.abs(morphFx.rgb) > 0.15;
  const gridCells = [];
  const vw = viewport.w || 1000;
  const vh = viewport.h || 560;
  const panX = offset.x + mouseOffset.x + inertia.x;
  const panY = offset.y + mouseOffset.y + inertia.y;
  const effScaleX = Math.max(dragScale * morphFx.sx, WARP_MIN_SCALE);
  const effScaleY = Math.max(dragScale * morphFx.sy, WARP_MIN_SCALE);
  const skewPad = (Math.abs(Math.tan((morphFx.skew * Math.PI) / 180)) * vh) / 2;
  const halfVisW = vw / (2 * effScaleX) + skewPad;
  const halfVisH = vh / (2 * effScaleY);
  const minX = Math.floor((vw / 2 - halfVisW - panX) / cellSize) - 2;
  const maxX = Math.ceil((vw / 2 + halfVisW - panX) / cellSize) + 2;
  const minY = Math.floor((vh / 2 - halfVisH - panY) / cellSize) - 2;
  const maxY = Math.ceil((vh / 2 + halfVisH - panY) / cellSize) + 2;

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const hSkip = cellHash(x, y, 1);
      if (hSkip > density) continue;

      const hPick = cellHash(x, y, 2);
      const hSize = cellHash(x, y, 3);
      const hJx = cellHash(x, y, 4);
      const hJy = cellHash(x, y, 5);
      const hAspect = cellHash(x, y, 6);
      const hDepth = cellHash(x, y, 8);
      const hIntro = cellHash(x, y, 9);

      const photoIdx = Math.floor(hPick * photos.length) % photos.length;
      const item = photos[photoIdx];

      const sizeF = 1 - sizeVariation * 0.45 + hSize * sizeVariation * 0.75;
      const tileW = cellSize * sizeF;
      const tileH = tileW * (0.72 + hAspect * 0.48);
      const jx = (hJx - 0.5) * scatter * cellSize * 1.15;
      const jy = (hJy - 0.5) * scatter * cellSize * 1.15;
      const zJitter = (hDepth - 0.5) * scatter * 120;

      const tileLeft = x * cellSize + panX + jx + (cellSize - tileW) / 2;
      const tileTop = y * cellSize + panY + jy + (cellSize - tileH) / 2;
      const cellCenterX = tileLeft + tileW / 2;
      const cellCenterY = tileTop + tileH / 2;

      const { z, yawDeg, pitchDeg, edgeFactor } = calcArcTransform({
        cellCenterX,
        cellCenterY,
        viewportW: vw,
        viewportH: vh,
        arcAxis,
        arcMaxAngleDeg,
        arcAmount,
      });

      const scale = 1 - edgeFade * (edgeFactor * edgeFactor);
      const opacity = 1 - 0.42 * (edgeFactor * arcAmount);

      const introDelay = hIntro * 0.9;
      const rawT = clamp((introT - introDelay) / 0.75, 0, 1);
      const introEase = 1 - Math.pow(1 - rawT, 3);
      const introY = (1 - introEase) * 32;
      const introScale = 0.75 + 0.25 * introEase;

      gridCells.push(
        <div
          key={`${x}-${y}`}
          onPointerDown={() => {
            pressedIndexRef.current = photoIdx;
          }}
          style={{
            position: "absolute",
            left: tileLeft,
            top: tileTop,
            width: tileW,
            height: tileH,
            cursor: "pointer",
            transformStyle: "preserve-3d",
            transform: `translate3d(0, ${introY}px, ${
              z + zJitter
            }px) rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) scale(${
              scale * introScale
            })`,
            opacity: opacity * introEase,
            filter: rgbActive ? `url(#${rgbFilterId})` : "none",
          }}
          className="group rounded-xl overflow-hidden border border-white/15 dark:border-[#2DEB6A]/20 shadow-lg bg-[#0B100D]"
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-hover:brightness-75 pointer-events-none select-none"
          />
          <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#2DEB6A]">
              {item.tag}
            </span>
            <span className="block text-xs font-semibold text-white truncate">
              {item.title}
            </span>
          </div>
        </div>
      );
    }
  }

  return (
    <section id="gallery" className="section relative overflow-hidden">
      {/* Background decorative blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-72 md:w-[450px] h-72 md:h-[450px] bg-pink-500/10 dark:bg-[#FF8A3D]/[0.06] rounded-full blur-2xl md:blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-10 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />

      <div className="section-container relative z-10">
        <SectionHeader
          align="center"
          title="Endless Digital Gallery"
          subtitle="Grab and throw the infinite 3D canvas to explore 12 curated visuals of AI, systems engineering, and developer life."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#2DEB6A] text-xs font-semibold">
              <Sparkles size={14} /> Interactive 3D Canvas
            </div>
          }
        />

        <Reveal>
          <div className="glass-3 relative rounded-3xl overflow-hidden border border-[#D6E6DB] dark:border-[#1C261F] shadow-2xl">
            {/* Interactive Endless Canvas */}
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerLeave}
              style={{
                cursor: isDragging ? "grabbing" : "grab",
                perspective: "1000px",
                transformStyle: "preserve-3d",
                touchAction: "pan-y",
              }}
              className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] bg-[#070A08] overflow-hidden select-none"
            >
              {/* SVG RGB Chromatic Split Filter */}
              <svg
                width="0"
                height="0"
                style={{ position: "absolute" }}
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id={rgbFilterId}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                    colorInterpolationFilters="sRGB"
                  >
                    <feColorMatrix
                      in="SourceGraphic"
                      type="matrix"
                      values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                      result="r"
                    />
                    <feColorMatrix
                      in="SourceGraphic"
                      type="matrix"
                      values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                      result="g"
                    />
                    <feColorMatrix
                      in="SourceGraphic"
                      type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                      result="b"
                    />
                    <feOffset in="r" dx={morphFx.rgb} dy="0" result="r2" />
                    <feOffset in="b" dx={-morphFx.rgb} dy="0" result="b2" />
                    <feBlend in="r2" in2="g" mode="screen" result="rg" />
                    <feBlend in="rg" in2="b2" mode="screen" />
                  </filter>
                </defs>
              </svg>

              {/* Warping / Morphing 3D Grid Stage */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transformStyle: "preserve-3d",
                  transform: `scale(${dragScale}) scaleX(${morphFx.sx}) scaleY(${morphFx.sy}) skewX(${morphFx.skew}deg)`,
                  transformOrigin: "center center",
                  willChange: "transform",
                  opacity: activeIndex !== null ? 0.45 : 1,
                  transition: "opacity 0.3s ease",
                }}
              >
                {gridCells}
              </div>

              {/* Radial Edge Vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 35%, rgba(7,10,8,0.28) 68%, rgba(7,10,8,0.88) 94%, rgba(7,10,8,1) 100%)",
                }}
              />

              {/* Top HUD Bar */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none z-20">
                <span className="glass-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold text-[#6CF59A] bg-[#0B100D]/75 border border-[#2DEB6A]/30">
                  <span className="w-2 h-2 rounded-full bg-[#2DEB6A] animate-pulse" />
                  {photos.length} CURATED VISUALS
                </span>
                <span className="glass-1 hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono text-[#C9D6CE] bg-[#0B100D]/75 border border-white/10">
                  <Move size={12} className="text-[#2DEB6A]" />
                  Drag &amp; Throw &bull; Click any frame
                </span>
              </div>

              {/* Left / Right Step Arrows */}
              <button
                type="button"
                aria-label="Pan gallery left"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => stepBy(-1)}
                className="glass-1 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white hover:text-[#2DEB6A] bg-[#0B100D]/70 border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Pan gallery right"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => stepBy(1)}
                className="glass-1 absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white hover:text-[#2DEB6A] bg-[#0B100D]/70 border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ===== LIGHTBOX MODAL ===== */}
      <AnimatePresence>
        {activeIndex !== null && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-3 w-full max-w-3xl overflow-hidden bg-[#0B100D]"
            >
              <div className="relative aspect-[4/3] bg-[#070A08]">
                <img
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].title}
                  className="w-full h-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="glass-1 absolute top-3 right-3 p-2 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Close gallery preview"
                >
                  <X className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (i) => (i - 1 + photos.length) % photos.length
                    )
                  }
                  className="glass-1 absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i + 1) % photos.length)
                  }
                  className="glass-1 absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#1C261F]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2DEB6A]/15 text-[#2DEB6A] border border-[#2DEB6A]/30">
                      {photos[activeIndex].tag}
                    </span>
                    <span className="text-[11px] font-mono text-[#9AABA1]">
                      {photos[activeIndex].year}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F2F7F4]">
                    {photos[activeIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9AABA1] mt-0.5">
                    {photos[activeIndex].caption}
                  </p>
                </div>
                <span className="text-xs font-mono text-[#2DEB6A] flex-shrink-0">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>
    </section>
  );
}
