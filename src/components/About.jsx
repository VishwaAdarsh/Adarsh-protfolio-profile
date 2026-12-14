import { useRef } from "react";
import { m as M, useMotionValue, useSpring, useTransform } from "motion/react";
import { SectionHeader, Reveal, CountUp } from "@/components/motion/MotionPrimitives";

function LanyardCard() {
  const cardRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 170, damping: 14, mass: 0.9 };
  const rotateZ = useSpring(useTransform(pointerX, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), springConfig);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), springConfig);

  const handlePointerMove = (e) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex flex-col items-center select-none"
      style={{ perspective: 1000 }}
    >
      {/* Ambient soft glow behind lanyard */}
      <div
        aria-hidden="true"
        className="absolute top-24 inset-x-4 bottom-4 bg-gradient-to-br from-[#0E7A3A]/20 to-[#4D7C0F]/15 dark:from-[#2DEB6A]/18 dark:to-[#C6F75A]/10 rounded-3xl blur-2xl pointer-events-none"
      />

      {/* Swinging Lanyard Assembly pivoted from top */}
      <M.div
        style={{
          rotateZ,
          rotateY,
          rotateX,
          transformOrigin: "50% 0%",
        }}
        className="relative flex flex-col items-center"
      >
        {/* Woven Lanyard Strap with Printed Name */}
        <div className="relative w-12 sm:w-14 h-20 sm:h-24 rounded-t-md overflow-hidden border-x border-[#0E7A3A]/35 dark:border-[#2DEB6A]/30 bg-gradient-to-b from-[#08140C] via-[#0E2416] to-[#111713] shadow-lg flex items-center justify-center">
          {/* Subtle woven fabric stripes */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(45,235,106,0.35) 0px, rgba(45,235,106,0.35) 1px, transparent 1px, transparent 6px)",
            }}
          />
          <span className="relative z-10 text-[9px] font-mono font-bold tracking-[0.22em] uppercase text-[#6CF59A] [writing-mode:vertical-rl] rotate-180">
            ADARSH
          </span>
        </div>

        {/* Metallic Swivel Clasp & Ring */}
        <div className="relative z-20 -mt-1 flex flex-col items-center" aria-hidden="true">
          <div className="w-8 h-3 rounded-sm bg-gradient-to-r from-[#6E8277] via-[#C9D6CE] to-[#6E8277] border border-black/30 shadow" />
          <div className="w-5 h-5 -mt-0.5 rounded-full border-[3px] border-[#9AABA1] bg-transparent shadow-sm" />
          <div className="w-3.5 h-4 -mt-1.5 rounded-b-md bg-gradient-to-b from-[#C9D6CE] to-[#4A5D52] border border-black/30 shadow" />
        </div>

        {/* Hanging Lanyard Badge Card */}
        <div className="relative -mt-2 w-[290px] sm:w-[330px] glass-3 p-4 sm:p-5 rounded-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
          {/* Plastic Sleeve Glossy Diagonal Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 w-56 h-72 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />

          {/* Top Slot Punch-Hole */}
          <div className="flex justify-center mb-3">
            <div className="w-12 h-2.5 rounded-full bg-[#F5FAF6] dark:bg-[#070A08] border border-[#D6E6DB] dark:border-[#2A3A30] shadow-inner" />
          </div>

          {/* Badge Top Meta Strip */}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0E7A3A] dark:text-[#2DEB6A] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E7A3A] dark:bg-[#2DEB6A] animate-pulse" />
              DEV STUDIO PRO
            </span>
            <span className="text-[10px] font-mono text-[#4A5D52] dark:text-[#9AABA1]">
              ID // 2026
            </span>
          </div>

          {/* Portrait inside Lanyard Frame */}
          <div className="relative w-full aspect-[4/4.3] rounded-2xl overflow-hidden border border-[#D6E6DB] dark:border-[#2DEB6A]/25 bg-[#070A08] mb-4">
            <img
              src="./images/about_img.jpg"
              alt="Adarsh Vishwakarma working on laptop"
              loading="lazy"
              width="384"
              height="412"
              className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Name & Designation on Lanyard Card */}
          <div className="space-y-1.5 px-1">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#08140C] dark:text-[#F2F7F4] leading-tight">
              Adarsh{" "}
              <span className="gradient-text">Vishwakarma</span>
            </h3>
            <p className="text-xs font-mono uppercase tracking-wider text-[#0E7A3A] dark:text-[#6CF59A] font-semibold">
              B.Sc.IT • AI &amp; Web Developer
            </p>
          </div>

          {/* Bottom Micro Barcode & Location */}
          <div className="mt-4 pt-3 border-t border-[#D6E6DB] dark:border-[#1C261F] flex items-center justify-between px-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1]">
              Mumbai, IN
            </span>
            {/* Minimalist Vector Barcode */}
            <div className="flex items-center gap-[2px] h-4 opacity-70" aria-hidden="true">
              <span className="w-[2px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[1px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[3px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[1px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[2px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[1px] h-full bg-[#08140C] dark:bg-[#C6F75A]" />
              <span className="w-[3px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
              <span className="w-[2px] h-full bg-[#08140C] dark:bg-[#2DEB6A]" />
            </div>
          </div>
        </div>
      </M.div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section section-alt relative overflow-hidden">
      {/* Background blob */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-20 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 cols: Interactive Hanging Lanyard Card */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <LanyardCard />
          </Reveal>

          {/* Right 7 cols: Content */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader title="About Me" />

            <Reveal delay={0.1} className="space-y-4">
              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I’m a B.Sc. Information Technology student and an aspiring AI &amp; Data Science professional with a strong interest in building practical, technology-driven solutions. My core career focus is Artificial Intelligence, Machine Learning, and Data Science, while I actively develop my technical foundation through software development, databases, data analytics, and modern web technologies.
              </p>

              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I have hands-on experience building and deploying web applications using technologies such as React, JavaScript, HTML, CSS, SQL, GitHub, and cloud deployment platforms. I also work with data analysis and visualization tools including Power BI and Advanced Excel, and I am continuously developing my skills in Python, AI/ML, and Data Science.
              </p>

              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I believe in learning by building real projects. I enjoy transforming ideas into functional applications, experimenting with AI-powered solutions, working with data, and exploring new technologies. My long-term goal is to build a career in AI and Data Science, where I can combine software development, analytical thinking, and artificial intelligence to solve meaningful real-world problems.
              </p>
            </Reveal>

            {/* Quick Stats */}
            <Reveal delay={0.2} className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={5} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Projects</p>
              </div>
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={2} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Years</p>
              </div>
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={3} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Certs</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
