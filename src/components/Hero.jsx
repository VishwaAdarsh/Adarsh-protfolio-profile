import { useRef } from "react";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { m as M } from "motion/react";
import { useHeroScroll } from "@/hooks/useHeroScroll";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Hero() {
  const heroRef = useRef(null);
  useHeroScroll(heroRef);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-scroll-section relative"
    >
      <div className="hero-stage">
        {/* 1. Full-Bleed / Centered Stage Portrait */}
        <M.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 z-0 flex items-center justify-center bg-[#050706]"
        >
          <div className="relative w-full sm:w-[min(620px,65vw)] lg:w-[min(580px,46vw)] h-full overflow-hidden">
            <img
              src="./images/adarsh.jpeg"
              alt="Adarsh Vishwakarma"
              width="540"
              height="1043"
              fetchPriority="high"
              decoding="async"
              className="hero-photo w-full h-full object-cover object-[50%_12%] sm:object-[50%_14%]"
            />
            {/* Soft side-edge feathering so portrait blends into the #050706 stage on desktop */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #050706 0%, transparent 18%, transparent 82%, #050706 100%)",
              }}
            />
          </div>
        </M.div>

        {/* 2. Cinematic Shade Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,7,6,0.42) 0%, rgba(5,7,6,0.12) 38%, rgba(5,7,6,0.92) 86%)",
          }}
        />

        {/* 3. Subtle Top Meta Strip (below floating navbar, fades out on scroll) */}
        <M.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85, ease: EASE_OUT_EXPO }}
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

        {/* 4. Name & Designation Block (rises in on load, drifts up on scroll) */}
        <div className="hero-name-block absolute inset-x-0 bottom-[7svh] sm:bottom-[8vh] z-20 px-4 text-center">
          <M.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111713]/75 backdrop-blur-md border border-[#2DEB6A]/30 text-[#6CF59A] text-xs font-semibold tracking-wider uppercase">
              <Sparkles size={13} className="text-[#2DEB6A]" />
              Available for Opportunities
            </span>
          </M.div>

          <M.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="text-[clamp(2.5rem,9vw,6.25rem)] font-extrabold leading-[0.98] tracking-tight text-[#F2F7F4]"
          >
            Adarsh{" "}
            <span className="bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] bg-clip-text text-transparent italic block sm:inline">
              Vishwakarma
            </span>
          </M.h1>

          <M.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65, ease: EASE_OUT_EXPO }}
            className="mt-4 text-xs sm:text-sm md:text-base font-mono uppercase tracking-[0.14em] text-[#B8C9BD] flex items-center justify-center gap-2 flex-wrap"
          >
            <span>B.Sc.IT Student</span>
            <span className="text-[#2DEB6A]">•</span>
            <span>Developer</span>
            <span className="text-[#2DEB6A]">•</span>
            <span>AI Generalist</span>
          </M.p>

          {/* Scroll Cue */}
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="mt-6 flex flex-col items-center gap-2"
            aria-hidden="true"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9AABA1]">
              Scroll
            </span>
            <span className="w-px h-7 bg-gradient-to-b from-[#2DEB6A] to-transparent animate-pulse"></span>
          </M.div>
        </div>

        {/* 5. Scroll-Revealed Glass-3 Intro Card (rises as photo blurs) */}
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
