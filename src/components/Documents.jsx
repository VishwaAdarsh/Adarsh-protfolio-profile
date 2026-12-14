import { useState, useEffect } from "react";
import { FileText, Download, ShieldCheck, GraduationCap, Eye, Lock, X, EyeOff, CheckCircle2, ArrowUpRight } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

const docs = [
  {
    step: "01",
    title: "Professional Resume",
    type: "PDF Document",
    size: "140 KB",
    summary: "Comprehensive overview of technical skills, full-stack & AI projects, internship experience, and academic milestones.",
    icon: FileText,
    accent: "#2DEB6A",
    accentSoft: "rgba(45, 235, 106, 0.16)",
    file: `${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`,
    downloadName: "Adarsh_Vishwakarma_Resume.pdf",
  },
  {
    step: "02",
    title: "Class 12th Marksheet",
    type: "Academic Record",
    size: "344 KB",
    summary: "Higher Secondary Certificate (CD Inter College, Pratapgarh) with Science, Mathematics, and Computer Science.",
    icon: GraduationCap,
    accent: "#C6F75A",
    accentSoft: "rgba(198, 247, 90, 0.16)",
    file: `${import.meta.env.BASE_URL}documents/Class 12th marksheet.pdf`,
    downloadName: "Class_12th_Marksheet.pdf",
  },
  {
    step: "03",
    title: "Class 10th Marksheet",
    type: "Academic Record",
    size: "315 KB",
    summary: "Secondary School Certificate (CD Inter College, Pratapgarh) — 91% overall academic performance.",
    icon: GraduationCap,
    accent: "#FF8A3D",
    accentSoft: "rgba(255, 138, 61, 0.16)",
    file: `${import.meta.env.BASE_URL}documents/Class 10th marksheet.pdf`,
    downloadName: "Class_10th_Marksheet.pdf",
  }
];

const DOC_PASSWORD = String.fromCharCode(65, 100, 97, 114, 115, 104, 64, 49, 50, 51);
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Documents() {
  const [activeStep, setActiveStep] = useState(0);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [downloadDoc, setDownloadDoc] = useState(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!previewDoc && !downloadDoc) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreviewDoc(null);
        closeDownloadModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewDoc, downloadDoc]);

  const openDownloadModal = (doc) => {
    setDownloadDoc(doc);
    setPassword("");
    setShowPassword(false);
    setError("");
    setUnlocked(false);
  };

  const closeDownloadModal = () => {
    setDownloadDoc(null);
    setPassword("");
    setError("");
    setUnlocked(false);
  };

  const triggerFileDownload = (doc) => {
    const link = document.createElement("a");
    link.href = doc.file;
    link.download = doc.downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === DOC_PASSWORD) {
      setError("");
      setUnlocked(true);
      const targetDoc = downloadDoc;
      triggerFileDownload(targetDoc);
      setTimeout(() => {
        closeDownloadModal();
      }, 900);
    } else {
      setError("Incorrect password. Access denied.");
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveStep((index + 1) % docs.length);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveStep((index - 1 + docs.length) % docs.length);
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveStep(index);
    }
  };

  return (
    <section id="documents" className="section section-alt relative">
      <style>{`
        .doc-ips-root { container-type: inline-size; width: 100%; }
        .doc-ips-row { display: flex; align-items: stretch; gap: 14px; width: 100%; min-width: 0; }
        .doc-ips-card {
          position: relative;
          display: flex;
          flex-direction: column;
          flex: 1 1 0;
          min-width: 0;
          height: 452px;
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          outline: none;
          transition:
            flex-grow 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            transform 0.35s ease;
        }
        .doc-ips-card[data-active="true"] {
          flex-grow: 2.4;
        }
        .doc-ips-photo {
          width: 100%;
          height: 204px;
          min-height: 0;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          transition: height 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc-ips-visual-inner {
          width: 100%;
          height: 100%;
          transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc-ips-card[data-active="true"] .doc-ips-visual-inner {
          transform: scale(1.045);
        }
        .doc-ips-corner {
          opacity: 0;
          transform: translateY(7px) rotate(-45deg);
          transition: transform 0.35s ease, opacity 0.35s ease;
        }
        .doc-ips-card[data-active="true"] .doc-ips-corner {
          opacity: 1;
          transform: translateY(0) rotate(0deg);
        }
        .doc-ips-footer {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 20px 22px 22px;
        }
        .doc-ips-more {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transform: translateY(6px);
          transition:
            grid-template-rows 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.62s ease,
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
          min-width: 0;
        }
        .doc-ips-card[data-active="true"] .doc-ips-more {
          grid-template-rows: 1fr;
          opacity: 1;
          transform: translateY(0);
        }
        .doc-ips-card[data-active="false"] .doc-ips-more {
          pointer-events: none;
        }
        .doc-ips-more-inner {
          min-height: 0;
          overflow: hidden;
        }
        .doc-ips-unselected {
          position: absolute;
          right: 20px;
          bottom: 18px;
          font-size: 24px;
          line-height: 1;
          font-weight: 300;
          opacity: 0.55;
          transition: opacity 0.25s ease, transform 0.3s ease;
        }
        .doc-ips-card[data-active="true"] .doc-ips-unselected {
          opacity: 0;
          transform: rotate(45deg);
          pointer-events: none;
        }
        @container (max-width: 840px) {
          .doc-ips-row { flex-direction: column; }
          .doc-ips-card {
            flex: none;
            height: 92px;
            width: 100%;
            transition: height 0.62s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
          }
          .doc-ips-card[data-active="true"] {
            height: 430px;
          }
          .doc-ips-card[data-active="false"] .doc-ips-photo {
            height: 0;
          }
          .doc-ips-card[data-active="true"] .doc-ips-photo {
            height: 185px;
          }
          .doc-ips-card[data-active="false"] .doc-ips-footer {
            padding: 16px 20px;
            justify-content: center;
          }
          .doc-ips-card[data-active="false"] .doc-ips-unselected {
            bottom: 32px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .doc-ips-card, .doc-ips-photo, .doc-ips-visual-inner, .doc-ips-corner, .doc-ips-more, .doc-ips-unselected {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="section-container relative z-10">
        <SectionHeader
          align="center"
          title="Personal Documents"
          subtitle="Hover or select any of the 3 sections below to expand, preview, or unlock protected PDF downloads."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#2DEB6A] text-xs font-semibold">
              <ShieldCheck size={14} /> Verified Documents
            </div>
          }
        />

        {/* Framer InteractiveProcessSteps 3-Section Expanding Row */}
        <Reveal>
          <div className="doc-ips-root max-w-6xl mx-auto">
            <div className="doc-ips-row">
              {docs.map((doc, idx) => {
                const isActive = idx === activeStep;
                const DocIcon = doc.icon;

                return (
                  <div
                    key={doc.step}
                    role="button"
                    tabIndex={0}
                    aria-label={`Show document ${doc.step}: ${doc.title}`}
                    aria-pressed={isActive}
                    data-active={isActive ? "true" : "false"}
                    onClick={() => setActiveStep(idx)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveStep(idx);
                    }}
                    onFocus={() => setActiveStep(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`doc-ips-card ${
                      isActive
                        ? "glass-3 border-[#0E7A3A]/55 dark:border-[#2DEB6A]/55 shadow-[0_18px_42px_rgba(0,0,0,0.16)] dark:shadow-[0_20px_48px_rgba(45,235,106,0.12)]"
                        : "glass-1 hover:border-[#0E7A3A]/35 dark:hover:border-[#2DEB6A]/35"
                    }`}
                  >
                    {/* Top Visual Stage (ips-photo) */}
                    <div
                      className="doc-ips-photo border-b border-[#D6E6DB]/70 dark:border-[#1C261F]/80"
                      style={{
                        background: `radial-gradient(circle at 75% 25%, ${doc.accentSoft}, transparent 65%), linear-gradient(135deg, rgba(14,122,58,0.08), rgba(10,16,12,0.04))`,
                      }}
                    >
                      <div className="doc-ips-visual-inner relative flex items-center justify-center p-6">
                        {/* Subtle Technical Grid */}
                        <div
                          className="absolute inset-0 opacity-20 dark:opacity-25 pointer-events-none"
                          style={{
                            backgroundImage:
                              "radial-gradient(circle, currentColor 1px, transparent 1px)",
                            backgroundSize: "18px 18px",
                            color: doc.accent,
                          }}
                        />

                        {/* Stylized Document Card Wireframe Visual */}
                        <div className="relative z-10 flex items-center gap-4 px-5 py-4 rounded-2xl glass-2 border border-white/25 dark:border-white/10 shadow-lg max-w-[260px] w-full">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border"
                            style={{
                              backgroundColor: doc.accentSoft,
                              borderColor: `${doc.accent}55`,
                              color: doc.accent,
                            }}
                          >
                            <DocIcon className="w-6 h-6" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: doc.accent }}
                              />
                              <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] truncate">
                                {doc.type}
                              </span>
                            </div>
                            <div className="h-2 w-4/5 rounded-full bg-[#08140C]/15 dark:bg-white/15" />
                            <div className="h-2 w-3/5 rounded-full bg-[#08140C]/10 dark:bg-white/10" />
                          </div>
                        </div>
                      </div>

                      {/* Top-Left Step Number Pill (ips-number) */}
                      <span
                        className="absolute left-4 top-4 z-10 inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-mono font-bold tabular-nums shadow-sm border"
                        style={{
                          backgroundColor: isActive ? doc.accent : "rgba(11, 16, 13, 0.85)",
                          color: isActive ? "#04120A" : "#F2F7F4",
                          borderColor: isActive ? doc.accent : "rgba(255,255,255,0.14)",
                        }}
                      >
                        {doc.step}
                      </span>

                      {/* Top-Right Rotating Corner Badge (ips-media-corner) */}
                      <span
                        className="doc-ips-corner absolute right-4 top-4 z-10 flex items-center justify-center w-9 h-9 rounded-full shadow-md border border-white/20"
                        style={{
                          backgroundColor: doc.accent,
                          color: "#04120A",
                        }}
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    {/* Bottom Footer (ips-footer) */}
                    <div className="doc-ips-footer">
                      <div className="flex items-center justify-between gap-3 mb-2.5">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1] whitespace-nowrap">
                          {doc.step} / 03 &bull; {doc.size}
                        </span>
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{
                            backgroundColor: doc.accent,
                            boxShadow: isActive ? `0 0 10px ${doc.accent}` : "none",
                          }}
                        />
                      </div>

                      <h3
                        className={`text-xl sm:text-2xl font-bold tracking-tight leading-tight transition-colors duration-300 pr-6 ${
                          isActive
                            ? "text-[#0E7A3A] dark:text-[#2DEB6A]"
                            : "text-[#08140C] dark:text-[#F2F7F4]"
                        }`}
                      >
                        {doc.title}
                      </h3>

                      {/* Expandable Description & Actions (ips-more) */}
                      <div className="doc-ips-more" aria-hidden={!isActive}>
                        <div className="doc-ips-more-inner">
                          <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mt-3 max-w-md">
                            {doc.summary}
                          </p>

                          <div className="flex flex-wrap items-center gap-2.5 mt-4 pt-3 border-t border-[#D6E6DB]/70 dark:border-[#1C261F]/80">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewDoc(doc);
                              }}
                              className="btn-secondary inline-flex items-center justify-center gap-2 text-xs sm:text-sm px-4 py-2 min-h-[40px]"
                            >
                              <Eye size={15} />
                              Preview
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openDownloadModal(doc);
                              }}
                              className="btn-primary inline-flex items-center justify-center gap-2 text-xs sm:text-sm px-4 py-2 min-h-[40px]"
                            >
                              <Download size={15} />
                              Download PDF
                            </button>
                            <span className="ml-auto hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#4A5D52] dark:text-[#9AABA1]">
                              <Lock size={11} className="text-[#0E7A3A] dark:text-[#2DEB6A]" />
                              Protected
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Unselected '+' indicator */}
                      <span className="doc-ips-unselected text-[#08140C] dark:text-[#F2F7F4]" aria-hidden="true">
                        +
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* ===== DOCUMENT PREVIEW MODAL ===== */}
      <AnimatePresence>
        {previewDoc && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6"
            onClick={() => setPreviewDoc(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="glass-3 w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden bg-white dark:bg-[#0B100D]"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#D6E6DB] dark:border-[#1C261F]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-[#0E7A3A] dark:text-[#2DEB6A] flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-[#08140C] dark:text-[#F2F7F4] truncate">
                    {previewDoc.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const doc = previewDoc;
                      setPreviewDoc(null);
                      openDownloadModal(doc);
                    }}
                    className="btn-primary inline-flex items-center gap-1.5 text-xs px-3.5 py-2 min-h-[38px]"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    className="glass-1 p-2 rounded-lg text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] min-w-[38px] min-h-[38px] flex items-center justify-center"
                    aria-label="Close preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#070A08]">
                <iframe
                  src={`${previewDoc.file}#toolbar=0`}
                  title={previewDoc.title}
                  className="w-full h-full border-0"
                />
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>

      {/* ===== PASSWORD VERIFICATION MODAL ===== */}
      <AnimatePresence>
        {downloadDoc && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            onClick={closeDownloadModal}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="glass-3 w-full max-w-md p-6 sm:p-7 bg-white dark:bg-[#111713] space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-[#2DEB6A]/10 border border-purple-200 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A]">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#08140C] dark:text-[#F2F7F4]">
                      Password Required
                    </h3>
                    <p className="text-xs text-[#4A5D52] dark:text-[#9AABA1]">
                      {downloadDoc.title}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeDownloadModal}
                  className="glass-1 p-1.5 rounded-lg text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#4A5D52] dark:text-[#9AABA1]">
                Enter the access password to download this document.
              </p>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter password"
                    autoFocus
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-[#F5FAF6] dark:bg-[#070A08] border border-[#D6E6DB] dark:border-[#2A3A30] text-[#08140C] dark:text-[#F2F7F4] text-sm focus:outline-none focus:border-[#0E7A3A] dark:focus:border-[#2DEB6A]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                {unlocked && (
                  <p className="text-xs font-semibold text-[#0E7A3A] dark:text-[#2DEB6A] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified! Starting download...
                  </p>
                )}

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={closeDownloadModal}
                    className="flex-1 btn-secondary text-sm min-h-[44px] py-2"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary text-sm min-h-[44px] py-2 flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    Unlock &amp; Download
                  </button>
                </div>
              </form>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>
    </section>
  );
}
