import { useState } from "react";
import { Award, FileText, BadgeCheck, ChevronLeft, ChevronRight, Hand } from "lucide-react";
import { m as M } from "motion/react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

const certificates = [
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA • Forage",
    date: "Nov 2026",
    type: "Job Simulation",
    credential: "Exploratory Data Analysis, AI Risk Profiling & Collections Strategy",
    file: `${import.meta.env.BASE_URL}documents/TATA_GenAI_Data_Analytics.pdf`,
  },
  {
    title: "Technology Job Simulation",
    issuer: "Deloitte • Forage",
    date: "Nov 2026",
    type: "Job Simulation",
    credential: "Practical Tasks in Coding & Software Development",
    file: `${import.meta.env.BASE_URL}documents/Deloitte_Technology_Job_Simulation.pdf`,
  },
  {
    title: "AI Tools & ChatGPT Workshop",
    issuer: "be10X",
    date: "Aug 2026",
    type: "Workshop",
    credential: "AI Presentations, Data Analysis & Rapid Debugging",
    file: `${import.meta.env.BASE_URL}documents/be10X_AI_Tools_Certificate.pdf`,
  },
  {
    title: "Introduction to SQL",
    issuer: "Simplilearn SkillUP",
    date: "Aug 2026",
    type: "Course Completion",
    credential: "Certificate Code: 10623990",
    file: `${import.meta.env.BASE_URL}documents/Simplilearn_Introduction_to_SQL.pdf`,
  },
  {
    title: "Prompt Master Competition",
    issuer: "Google Student Ambassador",
    date: "2025",
    type: "Professional Certificate",
    credential: "Prompt Engineering & Generative AI",
    file: `${import.meta.env.BASE_URL}documents/Google Certificate_Adarsh Vishwakarma.pdf`,
  },
  {
    title: "Generative AI Certificate",
    issuer: "Outskill",
    date: "2025",
    type: "Completion",
    credential: "Generative AI Workflows & Applications",
    file: `${import.meta.env.BASE_URL}documents/Adarsh_Vishwakarma_Certificate.pdf`,
  },
  {
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    date: "2025",
    type: "Accreditation",
    credential: "Lakehouse Architecture & Data Engineering",
    file: `${import.meta.env.BASE_URL}documents/DATA_BRICKS CERTIFICATE.pdf`,
  },
  {
    title: "Essay Writing Competition",
    issuer: "Google Student Ambassador",
    date: "2025",
    type: "Participation",
    credential: "Technical Communication & Writing",
    file: `${import.meta.env.BASE_URL}documents/Google certificate essay writing.pdf`,
  }
];

const STACK_SPRING = { type: "spring", stiffness: 260, damping: 24 };
const ROTATIONS = [0, -2.5, 2.2, -3.2];

export default function Certificates() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextCard = () => setActiveIndex((prev) => (prev + 1) % certificates.length);
  const prevCard = () => setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);

  // Build visible ordered stack (front card first, up to 4 visible layers)
  const orderedCards = certificates.map((cert, idx) => {
    const offset = (idx - activeIndex + certificates.length) % certificates.length;
    return { cert, idx, offset };
  });

  return (
    <section id="certificates" className="section relative overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#C6F75A]/[0.05] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <SectionHeader
          title="Certifications"
          subtitle="Drag, swipe, or click through the interactive stack of verified industry simulations and credentials."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#6CF59A] text-xs font-semibold">
              <BadgeCheck size={14} /> Verified Credentials
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7 Cols: Interactive Framer-Style CardStack */}
          <Reveal className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[440px] h-[340px] sm:h-[360px] flex items-center justify-center">
              {orderedCards.map(({ cert, idx, offset }) => {
                // Only render top 4 cards in the stack for 60fps performance
                if (offset > 3) return null;
                const isFront = offset === 0;

                return (
                  <M.div
                    key={cert.title}
                    style={{
                      zIndex: certificates.length - offset,
                      originX: 0.5,
                      originY: 0.5,
                    }}
                    initial={false}
                    animate={{
                      y: offset * 14,
                      scale: 1 - offset * 0.05,
                      rotate: ROTATIONS[offset] ?? 0,
                      opacity: isFront ? 1 : Math.max(0.55, 1 - offset * 0.16),
                    }}
                    transition={STACK_SPRING}
                    drag={isFront ? true : false}
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    dragElastic={0.45}
                    whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                    onDragEnd={(_, info) => {
                      if (
                        Math.abs(info.offset.x) > 75 ||
                        Math.abs(info.offset.y) > 75 ||
                        Math.abs(info.velocity.x) > 400
                      ) {
                        nextCard();
                      }
                    }}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                    }}
                    className={`absolute inset-x-0 top-0 mx-auto w-full rounded-3xl p-6 sm:p-7 select-none ${
                      isFront
                        ? "glass-3 cursor-grab active:cursor-grabbing bg-white/95 dark:bg-[#111713]/90"
                        : "glass-2 cursor-pointer bg-white/80 dark:bg-[#0D130F]/85"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-[#2DEB6A]/10 border border-purple-200 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A]">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold block">
                            {cert.type}
                          </span>
                          <span className="text-xs font-medium text-[#4A5D52] dark:text-[#9AABA1]">
                            {cert.issuer}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-200 dark:bg-[#FF8A3D]/15 dark:text-[#FFA05C] dark:border-[#FF8A3D]/35">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug mb-3">
                      {cert.title}
                    </h3>

                    <p className="text-sm text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mb-6 min-h-[44px]">
                      {cert.credential}
                    </p>

                    <div className="pt-4 border-t border-[#D6E6DB] dark:border-[#1C261F] flex items-center justify-between gap-3">
                      <a
                        href={cert.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        className="btn-primary inline-flex items-center justify-center gap-2 text-xs sm:text-sm px-5 py-2.5 min-h-[42px]"
                      >
                        <FileText className="w-4 h-4" />
                        View Certificate
                      </a>

                      <span className="text-xs font-mono text-[#4A5D52] dark:text-[#9AABA1]">
                        {idx + 1} / {certificates.length}
                      </span>
                    </div>
                  </M.div>
                );
              })}
            </div>

            {/* Stack Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevCard}
                className="glass-1 p-2.5 rounded-full text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1]">
                <Hand className="w-3.5 h-3.5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                Drag card or tap Next
              </span>

              <button
                type="button"
                onClick={nextCard}
                className="glass-1 p-2.5 rounded-full text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Next certificate"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>

          {/* Right 5 Cols: Quick-Select Certificate Index */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-2.5">
            {certificates.map((cert, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3 rounded-2xl transition-all duration-200 flex items-center justify-between gap-3 ${
                    isSelected
                      ? "glass-3 border-[#0E7A3A]/50 dark:border-[#2DEB6A]/50"
                      : "glass-1 hover:border-[#0E7A3A]/30 dark:hover:border-[#2DEB6A]/30 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold truncate ${
                        isSelected
                          ? "text-[#0E7A3A] dark:text-[#2DEB6A]"
                          : "text-[#08140C] dark:text-[#F2F7F4]"
                      }`}
                    >
                      {cert.title}
                    </p>
                    <p className="text-xs text-[#4A5D52] dark:text-[#9AABA1] truncate">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-[#4A5D52] dark:text-[#9AABA1] flex-shrink-0">
                    {cert.date}
                  </span>
                </button>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
