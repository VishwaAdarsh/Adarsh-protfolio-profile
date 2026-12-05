import { useRef } from "react";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { m as M, useMotionValue, useSpring, useTransform } from "motion/react";
import { useHeroScroll } from "@/hooks/useHeroScroll";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const FIRST_NAME = "Adarsh".split("");
const LAST_NAME = "Vishwakarma".split("");

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  useHeroScroll(heroRef);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  // Multi-layer depth parallax (desktop pointer only)
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const photoX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  const handlePointerMove = (e) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pointerX.set(e.clientX / window.innerWidth - 0.5);
    pointerY.set(e.clientY / window.innerHeight - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-scroll-section relative"
    >
      <div className="hero-stage">
        {/* 1. BACK LAYER: Animated Code, Tech & AI Backdrop (behind cutout portrait) */}
        <M.div
          aria-hidden="true"
          className="absolute -inset-6 z-0 pointer-events-none overflow-hidden"
          style={{
            x: bgX,
            y: bgY,
            opacity: "clamp(0.2, calc(1 - var(--p, 0) * 0.75), 1)",
          }}
        >
          {/* Dot Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#2DEB6A_1px,transparent_1px)] [background-size:34px_34px] opacity-[0.14]"></div>

          {/* Ambient Glowing Orbs */}
          <div className="absolute top-10 left-1/4 w-72 md:w-[460px] h-72 md:h-[460px] bg-[#2DEB6A]/[0.12] rounded-full blur-3xl md:blur-[120px] animate-blob"></div>
          <div className="absolute top-1/3 right-1/6 w-72 md:w-[420px] h-72 md:h-[420px] bg-[#C6F75A]/[0.08] rounded-full blur-3xl md:blur-[120px] animate-blob"></div>
          <div className="hidden md:block absolute bottom-16 left-12 w-64 h-64 bg-[#FF8A3D]/[0.07] rounded-full blur-[100px]"></div>

          {/* Animated SVG Circuit & Neural Mesh */}
          <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hero-circuit-green" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2DEB6A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#C6F75A" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id="hero-circuit-lime" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C6F75A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#2DEB6A" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* Left Circuit Tracks */}
            <path d="M 40 140 L 180 140 L 260 220 L 260 430" fill="none" stroke="url(#hero-circuit-green)" strokeWidth="1.5" strokeDasharray="6 4" className="animate-circuit-pulse" />
            <circle cx="180" cy="140" r="3" fill="#2DEB6A" />
            <circle cx="260" cy="220" r="4" fill="#C6F75A" className="animate-node-glow" />

            {/* Right Circuit Tracks */}
            <path d="M 1180 120 L 1020 220 L 1020 380 L 900 480" fill="none" stroke="url(#hero-circuit-lime)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-circuit-pulse" />
            <circle cx="1020" cy="220" r="3" fill="#C6F75A" />
            <circle cx="900" cy="480" r="4" fill="#2DEB6A" className="animate-node-glow" />

            {/* Neural Nodes */}
            <g className="opacity-70">
              <line x1="120" y1="260" x2="290" y2="340" stroke="rgba(45, 235, 106, 0.25)" strokeWidth="1" />
              <line x1="290" y1="340" x2="200" y2="480" stroke="rgba(198, 247, 90, 0.25)" strokeWidth="1" />
              <line x1="880" y1="280" x2="1040" y2="380" stroke="rgba(45, 235, 106, 0.25)" strokeWidth="1" />
              <circle cx="120" cy="260" r="3" fill="#6CF59A" />
              <circle cx="290" cy="340" r="4" fill="#C6F75A" className="animate-node-glow" />
              <circle cx="880" cy="280" r="3.5" fill="#2DEB6A" className="animate-node-glow" />
            </g>
          </svg>

          {/* Floating Code Snippets */}
          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE_OUT_EXPO }}
            className="absolute top-[18%] left-[5%] sm:left-[8%] text-[10px] sm:text-xs font-mono text-[#6CF59A]/85 border border-[#2DEB6A]/25 px-2.5 py-1 rounded-md bg-[#111713]/80 backdrop-blur-sm animate-float-slow"
          >
            <code>model.fit(X_train, y_train)</code>
          </M.div>
          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: EASE_OUT_EXPO }}
            className="absolute top-[38%] left-[3%] sm:left-[6%] text-[11px] font-mono text-[#C6F75A]/80 border border-[#C6F75A]/25 px-2.5 py-1 rounded-md bg-[#111713]/80 backdrop-blur-sm animate-float-reverse hidden sm:block"
          >
            <code>import pandas as pd</code>
          </M.div>
          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.75, ease: EASE_OUT_EXPO }}
            className="absolute bottom-[32%] left-[6%] text-[11px] font-mono text-[#6CF59A]/75 border border-[#2DEB6A]/20 px-2.5 py-1 rounded-md bg-[#111713]/75 backdrop-blur-sm animate-float-diagonal hidden md:block"
          >
            <code>def predict(data):</code>
          </M.div>

          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE_OUT_EXPO }}
            className="absolute top-[20%] right-[5%] sm:right-[8%] text-[10px] sm:text-xs font-mono text-[#6CF59A]/85 border border-[#2DEB6A]/25 px-2.5 py-1 rounded-md bg-[#111713]/80 backdrop-blur-sm animate-float-diagonal"
          >
            <code>await loadModel();</code>
          </M.div>
          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.7, ease: EASE_OUT_EXPO }}
            className="absolute top-[42%] right-[3%] sm:right-[6%] text-[11px] font-mono text-[#FFA05C]/90 border border-[#FF8A3D]/30 px-2.5 py-1 rounded-md bg-[#111713]/80 backdrop-blur-sm animate-float-slow hidden sm:block"
          >
            <code>const ai = true;</code>
          </M.div>
          <M.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.8, ease: EASE_OUT_EXPO }}
            className="absolute bottom-[30%] right-[7%] text-[11px] font-mono text-[#C6F75A]/80 border border-[#C6F75A]/25 px-2.5 py-1 rounded-md bg-[#111713]/75 backdrop-blur-sm animate-float-reverse hidden md:block"
          >
            <code>SELECT * FROM data;</code>
          </M.div>

          {/* Floating Tech & AI Badges */}
          <div className="absolute top-[28%] left-[18%] text-xs font-bold tracking-wider text-[#2DEB6A] bg-[#111713]/85 border border-[#2DEB6A]/35 px-2.5 py-1 rounded-lg animate-pulse">
            AI
          </div>
          <div className="absolute top-[29%] right-[19%] text-xs font-bold tracking-wider text-[#C6F75A] bg-[#111713]/85 border border-[#C6F75A]/35 px-2.5 py-1 rounded-lg animate-float-slow">
            ML
          </div>
          <div className="absolute top-[54%] left-[14%] text-[11px] font-semibold text-[#6CF59A] bg-[#111713]/80 border border-[#2DEB6A]/25 px-2.5 py-0.5 rounded-full animate-float-reverse hidden sm:block">
            Python • FastAPI
          </div>
          <div className="absolute top-[56%] right-[14%] text-[11px] font-semibold text-[#FFA05C] bg-[#111713]/80 border border-[#FF8A3D]/35 px-2.5 py-0.5 rounded-full animate-float-diagonal hidden sm:block">
            React • Modern Web
          </div>
          <div className="absolute top-[22%] left-[24%] text-[10px] font-mono text-[#9AABA1] border border-[#1C261F] bg-[#111713]/75 px-2 py-0.5 rounded-full animate-fade-slow hidden lg:block">
            Neural Network
          </div>
          <div className="absolute top-[22%] right-[24%] text-[10px] font-mono text-[#9AABA1] border border-[#1C261F] bg-[#111713]/75 px-2 py-0.5 rounded-full animate-fade-slow hidden lg:block">
            LLM • GenAI
          </div>

          {/* Minimal Data Science Accents */}
          <div className="absolute bottom-[42%] left-[4%] text-[11px] font-mono text-[#2DEB6A]/45 animate-float-slow hidden sm:block">
            f(x)
          </div>
          <div className="absolute bottom-[44%] right-[4%] text-[11px] font-mono text-[#C6F75A]/45 animate-float-reverse hidden sm:block">
            &#123; data &#125;
          </div>
          <div className="absolute top-[48%] left-[24%] text-[10px] font-mono text-[#2DEB6A]/35 tracking-widest animate-pulse hidden lg:block">
            010101
          </div>
          <div className="absolute top-[48%] right-[24%] text-[10px] font-mono text-[#C6F75A]/35 tracking-widest animate-pulse hidden lg:block">
            [0, 1]
          </div>
        </M.div>

        {/* 2. MIDDLE LAYER: Transparent Cutout Portrait (larger & parallax-synced) */}
        <M.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          style={{ x: photoX, y: photoY }}
          className="absolute inset-0 z-10 flex items-end justify-center pointer-events-none"
        >
          {/* Subtle Green Rim Light behind silhouette */}
          <div
            aria-hidden="true"
            className="absolute bottom-[8vh] w-[360px] sm:w-[500px] h-[460px] sm:h-[620px] rounded-full blur-3xl opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(45,235,106,0.24) 0%, rgba(198,247,90,0.09) 45%, transparent 72%)",
            }}
          />

          <img
            src="./images/adarsh-hero.png"
            alt="Adarsh Vishwakarma"
            width="576"
            height="1024"
            fetchPriority="high"
            decoding="async"
            className="hero-photo relative h-[84svh] sm:h-[91svh] lg:h-[94svh] w-auto max-w-[96vw] object-contain object-bottom drop-shadow-[0_14px_45px_rgba(0,0,0,0.88)]"
          />
        </M.div>

        {/* 3. Bottom Shade Gradient (keeps Name & Designation crisp over jacket) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,7,6,0.25) 0%, rgba(5,7,6,0) 34%, rgba(5,7,6,0.82) 76%, #050706 96%)",
          }}
        />

        {/* 4. Top Meta Strip (fades out on scroll) */}
        <M.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.95, ease: EASE_OUT_EXPO }}
          className="hidden sm:block absolute top-24 left-6 right-6 max-w-[1200px] mx-auto z-20 pointer-events-none"
        >
          <div
            style={{ opacity: "clamp(0, calc(1 - var(--p, 0) * 3), 1)" }}
            className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#B8C9BD]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DEB6A] animate-pulse"></span>
              Currently: B.Sc.IT Student
            </span>
            <span>Based in: Mumbai</span>
          </div>
        </M.div>

        {/* 5. Name & Designation Block with Staggered Letter Reveal */}
        <div className="hero-name-block absolute inset-x-0 bottom-[5.5svh] sm:bottom-[6.5vh] z-30 px-4 text-center">
          <M.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mb-3"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111713]/80 backdrop-blur-md border border-[#2DEB6A]/30 text-[#6CF59A] text-xs font-semibold tracking-wider uppercase shadow-[0_0_20px_rgba(45,235,106,0.12)]">
              <Sparkles size={13} className="text-[#2DEB6A]" />
              Available for Opportunities
            </span>
          </M.div>

          <h1
            aria-label="Adarsh Vishwakarma"
            className="text-[clamp(2.4rem,8.5vw,6.4rem)] font-extrabold leading-[1.08] tracking-tight text-[#F2F7F4] overflow-visible"
          >
            <span aria-hidden="true" className="inline-block">
              {FIRST_NAME.map((char, idx) => (
                <M.span
                  key={`f-${idx}`}
                  initial={{ opacity: 0, y: 34 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.18 + idx * 0.035,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="inline-block"
                >
                  {char}
                </M.span>
              ))}
            </span>{" "}
            <span aria-hidden="true" className="inline-block sm:inline italic pr-[0.12em]">
              {LAST_NAME.map((char, idx) => (
                <M.span
                  key={`l-${idx}`}
                  initial={{ opacity: 0, y: 34 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.38 + idx * 0.032,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="inline-block px-[0.04em] -mx-[0.04em] bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] bg-clip-text text-transparent"
                >
                  {char}
                </M.span>
              ))}
            </span>
          </h1>

          <M.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.78, ease: EASE_OUT_EXPO }}
            className="mt-3.5 text-xs sm:text-sm md:text-base font-mono uppercase tracking-[0.14em] text-[#B8C9BD] flex items-center justify-center gap-2 flex-wrap"
          >
            <span>B.Sc.IT Student</span>
            <span className="text-[#2DEB6A]">•</span>
            <span>Developer</span>
            <span className="text-[#2DEB6A]">•</span>
            <span>AI Generalist</span>
          </M.p>

          {/* Scroll Cue */}
          <M.div
            initial={{ opacity: 0, y: 8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.5, delay: 1.0, ease: EASE_OUT_EXPO }}
            className="mt-5 flex flex-col items-center gap-2"
            aria-hidden="true"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9AABA1]">
              Scroll
            </span>
            <span className="w-px h-6 bg-gradient-to-b from-[#2DEB6A] to-transparent animate-pulse"></span>
          </M.div>
        </div>

        {/* 6. Scroll-Revealed Glass-3 Intro Card */}
        <div className="hero-next-card z-30">
          <div className="rounded-3xl p-6 sm:p-8 md:p-10 bg-[#111713]/85 backdrop-blur-2xl border border-[#2DEB6A]/25 shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(45,235,106,0.12)] text-center space-y-6">
            <p className="text-base sm:text-lg md:text-xl text-[#F2F7F4] leading-relaxed max-w-2xl mx-auto">
              I craft premium, responsive web applications with a focus on user experience, data architecture, and clean code. Passionate about building intelligent solutions to solve real-world problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 sm:px-8 py-3 bg-[#2DEB6A] hover:bg-[#5CF58D] text-[#04120A] rounded-lg font-semibold transition-all duration-150 active:scale-[0.97] flex items-center justify-center gap-2 group min-h-[48px] shadow-[0_0_24px_rgba(45,235,106,0.3)]"
              >
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={`${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`}
                download="Adarsh_Vishwakarma_Resume.pdf"
                className="px-6 sm:px-8 py-3 bg-[#161E19] hover:bg-[#1C261F] text-[#F2F7F4] border border-[#2A3A30] hover:border-[#2DEB6A] rounded-lg font-semibold transition-all duration-150 active:scale-[0.97] flex items-center justify-center gap-2 min-h-[48px]"
              >
                Download Resume
              </a>
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <a
                href="https://github.com/VishwaAdarsh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#0B100D] border border-[#1C261F] text-[#9AABA1] hover:text-[#2DEB6A] hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#0B100D] border border-[#1C261F] text-[#9AABA1] hover:text-[#2DEB6A] hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:vishwakarma1917adarsh@gmail.com"
                className="p-3 rounded-xl bg-[#0B100D] border border-[#1C261F] text-[#9AABA1] hover:text-[#2DEB6A] hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
