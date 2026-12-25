import { useEffect, useRef, useState } from "react";
import {
  m as M,
  AnimatePresence,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUp } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const getIsMobile = () =>
  typeof window !== "undefined" &&
  (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);

/**
 * 2px fixed top parrot-green/lime scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <M.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Bidirectional scroll reveal wrapper: unblurs + slides in when entering viewport,
 * blurs + fades back out when scrolling away.
 */
export function Reveal({ children, delay = 0, y = 24, x = 0, className = "" }) {
  const isMobile = getIsMobile();

  return (
    <M.div
      initial={
        isMobile
          ? { opacity: 0, y: Math.min(y, 16) }
          : { opacity: 0, y, x, scale: 0.98, filter: "blur(6px)" }
      }
      whileInView={
        isMobile
          ? { opacity: 1, y: 0 }
          : { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }
      }
      viewport={{ once: isMobile, amount: 0.05 }}
      transition={{ duration: isMobile ? 0.38 : 0.55, delay: isMobile ? 0 : delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </M.div>
  );
}

/**
 * Bidirectional stagger container & item for card grids and chip lists.
 */
export function Stagger({ children, staggerDelay = 0.06, className = "" }) {
  const isMobile = getIsMobile();

  return (
    <M.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: isMobile, amount: 0.02 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isMobile ? 0.04 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </M.div>
  );
}

export function StaggerItem({ children, y = 24, scale = 0.97, className = "" }) {
  const isMobile = getIsMobile();

  return (
    <M.div
      variants={{
        hidden: isMobile
          ? { opacity: 0, y: 16 }
          : { opacity: 0, y, scale, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          ...(isMobile ? {} : { filter: "blur(0px)" }),
          transition: { duration: isMobile ? 0.35 : 0.5, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </M.div>
  );
}

/**
 * Consistent animated section header with title, animated green-to-lime bar, and optional badge/subtitle.
 */
export function SectionHeader({ title, subtitle, badge, align = "left" }) {
  const isCentered = align === "center";
  const isMobile = getIsMobile();

  return (
    <div className={`mb-10 sm:mb-14 ${isCentered ? "text-center flex flex-col items-center" : ""}`}>
      {badge && (
        <M.div
          initial={isMobile ? { opacity: 0, y: 10 } : { opacity: 0, y: 12, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.04 }}
          viewport={{ once: isMobile, amount: 0.15 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className="mb-3 inline-block"
        >
          {badge}
        </M.div>
      )}
      <M.h2
        initial={isMobile ? { opacity: 0, y: 14 } : { opacity: 0, y: 20, filter: "blur(5px)" }}
        whileInView={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: isMobile, amount: 0.15 }}
        transition={{ duration: isMobile ? 0.35 : 0.5, ease: EASE_OUT_EXPO }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-slate-900 dark:text-white"
      >
        {title}
      </M.h2>
      <M.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: isMobile, amount: 0.15 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
        style={{ transformOrigin: isCentered ? "center" : "left" }}
        className="w-16 h-1 bg-gradient-to-r from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A] rounded-full"
      />
      {subtitle && (
        <M.p
          initial={isMobile ? { opacity: 0, y: 10 } : { opacity: 0, y: 12, filter: "blur(4px)" }}
          whileInView={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: isMobile, amount: 0.15 }}
          transition={{ duration: isMobile ? 0.35 : 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
          className={`text-slate-600 dark:text-gray-400 mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </M.p>
      )}
    </div>
  );
}

/**
 * Animated stat counter (renders final value in DOM for accessibility, counts up when in view).
 */
export function CountUp({ target, suffix = "", duration = 1200 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

/**
 * Floating scroll-progress back-to-top button powered by Framer Motion useScroll + AnimatePresence.
 */
export function ScrollToTopButton() {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 450);
  });

  return (
    <AnimatePresence>
      {visible && (
        <M.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          aria-label="Scroll back to top"
          className="fixed bottom-20 sm:bottom-24 right-4 sm:right-5 z-40 w-11 h-11 rounded-full glass-2 flex items-center justify-center text-[#0E7A3A] dark:text-[#2DEB6A] shadow-lg cursor-pointer"
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 48 48"
          >
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="2"
            />
            <M.circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" />
        </M.button>
      )}
    </AnimatePresence>
  );
}
