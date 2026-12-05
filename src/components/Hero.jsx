import { useRef } from "react";
import { ArrowRight, Github, Linkedin, Mail, Sparkles, ChevronDown } from "lucide-react";
import { m as M, useMotionValue, useSpring, useTransform } from "motion/react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Hero() {
  const frameRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);

  const handlePhotoPointerMove = (e) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePhotoPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden transition-colors duration-300"
    >
      {/* ===== AMBIENT BACKGROUND (Dot Grid + Soft Green/Lime/Orange Blobs) ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(#94A89B_1px,transparent_1px)] dark:bg-[radial-gradient(#2DEB6A_1px,transparent_1px)] [background-size:36px_36px] opacity-30 dark:opacity-15"></div>
        <div className="absolute -top-10 left-1/4 w-72 md:w-[480px] h-72 md:h-[480px] bg-purple-500/10 dark:bg-[#2DEB6A]/[0.08] rounded-full blur-3xl md:blur-[120px]"></div>
        <div className="absolute top-1/2 right-0 w-72 md:w-[440px] h-72 md:h-[440px] bg-blue-500/10 dark:bg-[#C6F75A]/[0.06] rounded-full blur-3xl md:blur-[120px]"></div>
        <div className="hidden md:block absolute bottom-10 left-10 w-64 h-64 bg-[#FF8A3D]/[0.05] rounded-full blur-[100px]"></div>
      </div>

      {/* ===== HERO 12-COLUMN SPLIT ===== */}
      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait Column (Mobile First, Desktop Right 5 cols) */}
          <M.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 lg:order-2 flex flex-col items-center justify-center relative"
          >
            <div
              ref={frameRef}
              onPointerMove={handlePhotoPointerMove}
              onPointerLeave={handlePhotoPointerLeave}
              className="relative"
              style={{ perspective: 900 }}
            >
              {/* Soft green glow behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 bg-gradient-to-tr from-[#0E7A3A]/20 via-[#2DEB6A]/15 to-[#4D7C0F]/20 dark:from-[#2DEB6A]/20 dark:to-[#C6F75A]/15 rounded-full blur-2xl"
              ></div>

              {/* Gradient Ring + Rounded 28px Frame */}
              <M.div
                style={{ rotateX, rotateY }}
                className="relative p-1.5 rounded-[28px] bg-gradient-to-tr from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A] shadow-2xl"
              >
                <div className="w-[220px] h-[240px] sm:w-[280px] sm:h-[310px] xl:w-[320px] xl:h-[350px] rounded-[24px] overflow-hidden bg-white dark:bg-[#070A08] p-1">
                  <img
                    src="./images/adarsh.jpeg"
                    alt="Adarsh Vishwakarma"
                    width="320"
                    height="350"
                    fetchPriority="high"
                    className="w-full h-full object-cover rounded-[20px]"
                    style={{ objectPosition: "center 15%" }}
                  />
                </div>
              </M.div>

              {/* Desktop Floating Glass-1 Chips */}
              <M.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7, ease: EASE_OUT_EXPO }}
                className="hidden lg:flex absolute -top-4 -left-10 glass-1 px-3.5 py-1.5 rounded-full items-center gap-2 text-xs font-medium text-[#08140C] dark:text-[#F2F7F4] animate-float-slow pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-[#0E7A3A] dark:bg-[#2DEB6A]"></span>
                Python &amp; Data Science
              </M.div>

              <M.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.78, ease: EASE_OUT_EXPO }}
                className="hidden lg:flex absolute top-1/2 -right-10 glass-1 px-3.5 py-1.5 rounded-full items-center gap-2 text-xs font-medium border-orange-200 dark:border-pink-500/35 text-orange-800 dark:text-pink-400 animate-float-reverse pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                React &amp; Modern Web
              </M.div>

              <M.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.85, ease: EASE_OUT_EXPO }}
                className="hidden lg:flex absolute -bottom-4 -left-6 glass-1 px-4 py-2 rounded-2xl items-center gap-2.5 text-xs font-semibold text-[#08140C] dark:text-[#F2F7F4] animate-float-diagonal pointer-events-none"
              >
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DEB6A] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0E7A3A] dark:bg-[#2DEB6A]"></span>
                </span>
                AI &amp; Web Developer
              </M.div>
            </div>

            {/* Mobile Wrapped Chip Row */}
            <div className="flex lg:hidden flex-wrap justify-center gap-2 mt-5">
              <span className="glass-1 px-3 py-1 rounded-full text-xs font-medium text-[#08140C] dark:text-[#F2F7F4] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E7A3A] dark:bg-[#2DEB6A]"></span>
                AI &amp; Web Developer
              </span>
              <span className="glass-1 px-3 py-1 rounded-full text-xs font-medium text-orange-800 dark:text-pink-400 border-orange-200 dark:border-pink-500/35 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                React &amp; Modern Web
              </span>
              <span className="glass-1 px-3 py-1 rounded-full text-xs font-medium text-[#08140C] dark:text-[#F2F7F4] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E7A3A] dark:bg-[#2DEB6A]"></span>
                Python &amp; Data Science
              </span>
            </div>
          </M.div>

          {/* Content Column (Desktop Left 7 cols) */}
          <div className="lg:col-span-7 lg:order-1 space-y-6 text-center lg:text-left">
            {/* Availability Badge */}
            <M.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-purple-200 dark:border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-semibold tracking-wider uppercase">
                <Sparkles size={14} className="text-[#0E7A3A] dark:text-[#2DEB6A]" />
                <span>Available for Opportunities</span>
              </div>
            </M.div>

            {/* Headline */}
            <M.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-4 text-[#08140C] dark:text-[#F2F7F4]">
                Hi, I&apos;m{" "}
                <span className="gradient-text block">Adarsh Vishwakarma</span>
              </h1>
            </M.div>

            {/* Subtitle & Paragraph */}
            <M.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="space-y-4"
            >
              <h2 className="text-lg sm:text-2xl md:text-3xl text-[#4A5D52] dark:text-[#9AABA1] font-light flex items-center justify-center lg:justify-start gap-2 flex-wrap">
                <span>B.Sc.IT Student</span>
                <span className="text-[#0E7A3A] dark:text-[#2DEB6A]">•</span>
                <span>Developer</span>
                <span className="text-[#0E7A3A] dark:text-[#2DEB6A]">•</span>
                <span>AI Generalist</span>
              </h2>

              <p className="text-base sm:text-lg text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed max-w-xl mx-auto lg:mx-0">
                I craft premium, responsive web applications with a focus on user experience, data architecture, and clean code. Passionate about building intelligent solutions to solve real-world problems.
              </p>
            </M.div>

            {/* CTA Buttons & Social Icons */}
            <M.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: EASE_OUT_EXPO }}
              className="space-y-6 pt-2"
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="btn-primary glow-button flex items-center justify-center gap-2 group w-full sm:w-auto min-h-[48px]"
                >
                  View My Work
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href={`${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`}
                  download="Adarsh_Vishwakarma_Resume.pdf"
                  className="btn-secondary flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px]"
                >
                  Download Resume
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-3">
                <a
                  href="https://github.com/VishwaAdarsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-1 p-3 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] hover:-translate-y-0.5 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-1 p-3 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] hover:-translate-y-0.5 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:vishwakarma1917adarsh@gmail.com"
                  className="glass-1 p-3 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] hover:-translate-y-0.5 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </M.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-[#0E7A3A] dark:text-[#2DEB6A] animate-bounce p-2 rounded-full"
      >
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
}
