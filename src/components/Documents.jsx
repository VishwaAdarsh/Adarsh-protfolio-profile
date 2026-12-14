import { useState, useEffect } from "react";
import { FileText, Download, ShieldCheck, GraduationCap, Eye, Lock, X, EyeOff, CheckCircle2, ArrowRight } from "lucide-react";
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

  const currentDoc = docs[activeStep];
  const ActiveIcon = currentDoc.icon;

  return (
    <section id="documents" className="section section-alt relative">
      <div className="section-container relative z-10">
        <SectionHeader
          align="center"
          title="Personal Documents"
          subtitle="Select any step to inspect, preview, or unlock protected downloads."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#2DEB6A] text-xs font-semibold">
              <ShieldCheck size={14} /> Verified Documents
            </div>
          }
        />

        {/* Interactive Process Steps Layout */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
            {/* Left 5 Cols: Interactive Step Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {docs.map((doc, idx) => {
                const isActive = idx === activeStep;
                const StepIcon = doc.icon;

                return (
                  <button
                    key={doc.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`relative text-left rounded-2xl p-4 sm:p-5 transition-colors duration-200 overflow-hidden ${
                      isActive
                        ? "glass-3 border-[#0E7A3A]/50 dark:border-[#2DEB6A]/50"
                        : "glass-1 hover:border-[#0E7A3A]/30 dark:hover:border-[#2DEB6A]/30 opacity-80 hover:opacity-100"
                    }`}
                  >
                    {/* Animated Left Active Indicator */}
                    {isActive && (
                      <M.div
                        layoutId="active-doc-indicator"
                        transition={{ type: "spring", stiffness: 280, damping: 26 }}
                        className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-3 pl-2">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${
                            isActive
                              ? "bg-[#0E7A3A] text-white border-[#0E7A3A] dark:bg-[#2DEB6A] dark:text-[#04120A] dark:border-[#2DEB6A]"
                              : "bg-white/60 dark:bg-white/5 text-[#4A5D52] dark:text-[#9AABA1] border-[#D6E6DB] dark:border-[#1C261F]"
                          }`}
                        >
                          {doc.step}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`text-sm sm:text-base font-bold truncate ${
                              isActive
                                ? "text-[#0E7A3A] dark:text-[#2DEB6A]"
                                : "text-[#08140C] dark:text-[#F2F7F4]"
                            }`}
                          >
                            {doc.title}
                          </h3>
                          <p className="text-xs text-[#4A5D52] dark:text-[#9AABA1]">
                            {doc.type} • {doc.size}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StepIcon
                          size={16}
                          className={
                            isActive
                              ? "text-[#0E7A3A] dark:text-[#2DEB6A]"
                              : "text-[#4A5D52] dark:text-[#9AABA1]"
                          }
                        />
                        <ArrowRight
                          size={14}
                          className={`transition-transform duration-200 ${
                            isActive
                              ? "translate-x-0.5 text-[#0E7A3A] dark:text-[#2DEB6A]"
                              : "opacity-40"
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Animated Active Document Stage */}
            <div className="lg:col-span-7">
              <div className="glass-3 p-6 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <M.div
                    key={currentDoc.step}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="glass-1 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold text-[#0E7A3A] dark:text-[#6CF59A]">
                          STEP {currentDoc.step} / 03
                        </span>
                        <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-200 dark:bg-[#FF8A3D]/15 dark:text-[#FFA05C] dark:border-[#FF8A3D]/35">
                          {currentDoc.size} • PDF
                        </span>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3.5 rounded-2xl bg-purple-100 dark:bg-[#2DEB6A]/10 border border-purple-200 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A] flex-shrink-0">
                          <ActiveIcon className="w-7 h-7" />
                        </div>
                        <div>
                          <span className="text-xs font-mono uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1] block mb-1">
                            {currentDoc.type}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-bold text-[#08140C] dark:text-[#F2F7F4]">
                            {currentDoc.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed">
                        {currentDoc.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#D6E6DB] dark:border-[#1C261F]">
                      <div className="flex items-center justify-between text-xs text-[#4A5D52] dark:text-[#9AABA1]">
                        <span className="inline-flex items-center gap-1.5">
                          <Lock size={13} className="text-[#0E7A3A] dark:text-[#2DEB6A]" />
                          Password-Protected Download
                        </span>
                        <span className="font-mono">Verified Record</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(currentDoc)}
                          className="btn-secondary flex items-center justify-center gap-2 text-sm min-h-[46px]"
                        >
                          <Eye size={16} />
                          Preview Document
                        </button>
                        <button
                          type="button"
                          onClick={() => openDownloadModal(currentDoc)}
                          className="btn-primary flex items-center justify-center gap-2 text-sm min-h-[46px]"
                        >
                          <Download size={16} />
                          Download PDF
                        </button>
                      </div>
                    </div>
                  </M.div>
                </AnimatePresence>
              </div>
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
