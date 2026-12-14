import { useState, useEffect } from "react";
import { Award, FileText, BadgeCheck, X, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { SectionHeader } from "@/components/motion/MotionPrimitives";

const certificates = [
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA • Forage",
    date: "Nov 2026",
    type: "Job Simulation",
    credential:
      "Completed practical industry tasks in Exploratory Data Analysis, Risk Profiling, Predicting Delinquency with AI, Business Reporting & Data Storytelling, and AI-Driven Collections Strategy.",
    file: `${import.meta.env.BASE_URL}documents/TATA_GenAI_Data_Analytics.pdf`,
  },
  {
    title: "Technology Job Simulation",
    issuer: "Deloitte • Forage",
    date: "Nov 2026",
    type: "Job Simulation",
    credential:
      "Completed practical enterprise technology tasks in Coding and Software Development modeled on Deloitte consulting workflows (Verification Code: At52erv6z4ueTpcPZ).",
    file: `${import.meta.env.BASE_URL}documents/Deloitte_Technology_Job_Simulation.pdf`,
  },
  {
    title: "AI Tools & ChatGPT Workshop",
    issuer: "be10X",
    date: "Aug 2026",
    type: "Workshop",
    credential:
      "Certified in leveraging AI tools and ChatGPT for rapid presentations, data analysis, and AI-assisted code debugging.",
    file: `${import.meta.env.BASE_URL}documents/be10X_AI_Tools_Certificate.pdf`,
  },
  {
    title: "Introduction to SQL",
    issuer: "Simplilearn SkillUP",
    date: "Aug 2026",
    type: "Course Completion",
    credential:
      "Mastered relational database querying, joins, aggregations, and schema fundamentals (Certificate Code: 10623990).",
    file: `${import.meta.env.BASE_URL}documents/Simplilearn_Introduction_to_SQL.pdf`,
  },
  {
    title: "Prompt Master Competition",
    issuer: "Google Student Ambassador",
    date: "2025",
    type: "Professional Certificate",
    credential:
      "Recognized for competitive prompt engineering and generative AI problem-solving.",
    file: `${import.meta.env.BASE_URL}documents/Google Certificate_Adarsh Vishwakarma.pdf`,
  },
  {
    title: "Generative AI Certificate",
    issuer: "Outskill",
    date: "2025",
    type: "Completion",
    credential:
      "Completed comprehensive training on Generative AI concepts, LLM workflows, and real-world applications.",
    file: `${import.meta.env.BASE_URL}documents/Adarsh_Vishwakarma_Certificate.pdf`,
  },
  {
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    date: "2025",
    type: "Accreditation",
    credential:
      "Earned official accreditation in Databricks Lakehouse architecture, Spark workflows, and data engineering fundamentals.",
    file: `${import.meta.env.BASE_URL}documents/DATA_BRICKS CERTIFICATE.pdf`,
  },
  {
    title: "Essay Writing Competition",
    issuer: "Google Student Ambassador",
    date: "2025",
    type: "Participation",
    credential:
      "Participated in technical communication and essay writing challenge organized by Google Student Ambassador.",
    file: `${import.meta.env.BASE_URL}documents/Google certificate essay writing.pdf`,
  },
];

const SPRING = { type: "spring", stiffness: 240, damping: 22, mass: 0.85 };
const REST_ROTATIONS = [-4, 3, -2.5, 4, -1.5, 2.5, -3, 1.5];

export default function Certificates() {
  const [isSpread, setIsSpread] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") setSelectedIdx((i) => (i + 1) % certificates.length);
      if (e.key === "ArrowLeft") setSelectedIdx((i) => (i - 1 + certificates.length) % certificates.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx]);

  const mid = (certificates.length - 1) / 2;

  return (
    <section id="certificates" className="section relative overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#C6F75A]/[0.05] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />

      <div className="section-container relative z-10">
        <SectionHeader
          align="center"
          title="Certifications"
          subtitle="Hover over the deck to spread all credentials, then pick any card to view its full details."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#6CF59A] text-xs font-semibold">
              <BadgeCheck size={14} /> Verified Credentials
            </div>
          }
        />

        {/* Desktop Centered Hover-to-Spread CardStack */}
        <div
          className="hidden md:flex flex-col items-center justify-center py-8"
          onMouseEnter={() => setIsSpread(true)}
          onMouseLeave={() => {
            setIsSpread(false);
            setHoveredIdx(null);
          }}
        >
          <div className="relative w-full max-w-[1120px] h-[340px] flex items-center justify-center">
            {certificates.map((cert, idx) => {
              const offsetFromCenter = idx - mid;
              const isCardHovered = hoveredIdx === idx;

              // At rest: all cards stacked together in center
              // On hover: spread into a wide interactive fan
              const targetX = isSpread ? offsetFromCenter * 105 : offsetFromCenter * 2.5;
              const targetY = isSpread
                ? Math.abs(offsetFromCenter) * 9 - (isCardHovered ? 26 : 0)
                : idx * -1.2;
              const targetRotate = isSpread
                ? offsetFromCenter * 4.5
                : REST_ROTATIONS[idx % REST_ROTATIONS.length];
              const targetScale = isCardHovered ? 1.07 : isSpread ? 0.96 : 1 - (certificates.length - 1 - idx) * 0.012;

              return (
                <M.button
                  key={cert.title}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setSelectedIdx(idx)}
                  style={{
                    zIndex: isCardHovered ? 60 : idx + 1,
                    transformOrigin: "50% 80%",
                  }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                  }}
                  transition={SPRING}
                  className={`absolute w-[230px] h-[290px] rounded-3xl p-5 text-left flex flex-col justify-between cursor-pointer transition-colors duration-200 ${
                    isCardHovered
                      ? "glass-3 bg-white dark:bg-[#131C16] !border-[#0E7A3A] dark:!border-[#2DEB6A] shadow-[0_20px_50px_rgba(45,235,106,0.28)]"
                      : "glass-2 bg-white/95 dark:bg-[#111713]/95"
                  }`}
                  aria-label={`Open ${cert.title} details`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2 rounded-xl bg-purple-100 dark:bg-[#2DEB6A]/10 border border-purple-200 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A]">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200 dark:bg-[#FF8A3D]/15 dark:text-[#FFA05C] dark:border-[#FF8A3D]/35">
                        {cert.date}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold block mb-1.5">
                      {cert.type}
                    </span>

                    <h3 className="text-base font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug line-clamp-3">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[#D6E6DB] dark:border-[#1C261F] flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#4A5D52] dark:text-[#9AABA1] truncate">
                      {cert.issuer}
                    </span>
                    <span className="text-[11px] font-mono text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold flex-shrink-0">
                      #{idx + 1}
                    </span>
                  </div>
                </M.button>
              );
            })}
          </div>

          <p className="mt-4 text-xs font-mono uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1] flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
            {isSpread ? "Click any card to view full certificate details" : "Hover over the stack to spread all 8 certificates"}
          </p>
        </div>

        {/* Mobile Tap-to-Spread & Pick View */}
        <div className="md:hidden flex flex-col items-center space-y-5">
          <button
            type="button"
            onClick={() => setIsSpread((prev) => !prev)}
            className="btn-secondary inline-flex items-center gap-2 text-xs px-5 py-2.5 min-h-[42px]"
          >
            <Layers className="w-4 h-4 text-[#0E7A3A] dark:text-[#2DEB6A]" />
            {isSpread ? "Collapse Stack" : "Spread All 8 Certificates"}
          </button>

          {!isSpread ? (
            <div
              onClick={() => setIsSpread(true)}
              className="relative w-full max-w-[300px] h-[300px] flex items-center justify-center cursor-pointer"
            >
              {certificates.slice(0, 4).map((cert, idx) => (
                <div
                  key={cert.title}
                  style={{
                    zIndex: 10 - idx,
                    transform: `translateY(${idx * 10}px) rotate(${REST_ROTATIONS[idx]}deg) scale(${1 - idx * 0.04})`,
                  }}
                  className="glass-2 absolute inset-x-0 top-0 rounded-3xl p-5 bg-white/95 dark:bg-[#111713]/95 h-[260px] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <Award className="w-5 h-5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                      <span className="text-[11px] font-mono text-[#FF8A3D] font-semibold">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-[#0E7A3A] dark:text-[#2DEB6A]">
                    Tap to spread all {certificates.length} cards →
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
              {certificates.map((cert, idx) => (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="glass-2 p-4 rounded-2xl text-left flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold">
                      {cert.type} • {cert.date}
                    </span>
                    <h3 className="text-sm font-bold text-[#08140C] dark:text-[#F2F7F4] truncate mt-0.5">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#4A5D52] dark:text-[#9AABA1] truncate">
                      {cert.issuer}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#0E7A3A] dark:text-[#2DEB6A] flex-shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== SELECTED CERTIFICATE FULL DETAIL MODAL ===== */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            onClick={() => setSelectedIdx(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={SPRING}
              onClick={(e) => e.stopPropagation()}
              className="glass-3 w-full max-w-lg p-6 sm:p-8 bg-white dark:bg-[#111713] space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-purple-100 dark:bg-[#2DEB6A]/10 border border-purple-200 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold block">
                      {certificates[selectedIdx].type}
                    </span>
                    <span className="text-sm font-medium text-[#4A5D52] dark:text-[#9AABA1]">
                      {certificates[selectedIdx].issuer}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  className="glass-1 p-2 rounded-full text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A]"
                  aria-label="Close certificate details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-200 dark:bg-[#FF8A3D]/15 dark:text-[#FFA05C] dark:border-[#FF8A3D]/35">
                  Issued: {certificates[selectedIdx].date}
                </div>
                <h3 className="text-2xl font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug">
                  {certificates[selectedIdx].title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed">
                  {certificates[selectedIdx].credential}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D6E6DB] dark:border-[#1C261F] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={certificates[selectedIdx].file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 text-sm px-6 py-2.5 min-h-[44px]"
                >
                  <FileText className="w-4 h-4" />
                  View Certificate PDF
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx((i) => (i - 1 + certificates.length) % certificates.length)
                    }
                    className="glass-1 p-2.5 rounded-full text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A]"
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-[#4A5D52] dark:text-[#9AABA1] min-w-[36px] text-center">
                    {selectedIdx + 1}/{certificates.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((i) => (i + 1) % certificates.length)}
                    className="glass-1 p-2.5 rounded-full text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A]"
                    aria-label="Next certificate"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>
    </section>
  );
}
