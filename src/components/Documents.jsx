import { useState, useEffect } from "react";
import GlowCard from "@/components/ui/GlowCard";
import { FileText, Download, ShieldCheck, GraduationCap, Eye, Lock, X, EyeOff, CheckCircle2 } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

const docs = [
  {
    title: "Professional Resume",
    type: "PDF Document",
    size: "140 KB",
    icon: FileText,
    file: `${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`,
    downloadName: "Adarsh_Vishwakarma_Resume.pdf",
    color: "text-[#0E7A3A] dark:text-[#2DEB6A]"
  },
  {
    title: "Class 12th Marksheet",
    type: "Academic Record",
    size: "344 KB",
    icon: GraduationCap,
    file: `${import.meta.env.BASE_URL}documents/Class 12th marksheet.pdf`,
    downloadName: "Class_12th_Marksheet.pdf",
    color: "text-[#0E7A3A] dark:text-[#2DEB6A]"
  },
  {
    title: "Class 10th Marksheet",
    type: "Academic Record",
    size: "315 KB",
    icon: GraduationCap,
    file: `${import.meta.env.BASE_URL}documents/Class 10th marksheet.pdf`,
    downloadName: "Class_10th_Marksheet.pdf",
    color: "text-[#4D7C0F] dark:text-[#C6F75A]"
  }
];

const DOC_PASSWORD = String.fromCharCode(65, 100, 97, 114, 115, 104, 64, 49, 50, 51);

export default function Documents() {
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

  return (
    <section id="documents" className="section section-alt relative">
      <div className="section-container relative z-10">
        <SectionHeader
          align="center"
          title="Personal Documents"
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#2DEB6A] text-xs font-semibold">
              <ShieldCheck size={14} /> Verified Documents
            </div>
          }
        />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {docs.map((doc, index) => (
            <StaggerItem key={index}>
              <GlowCard className="p-5 sm:p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 ${doc.color}`}>
                      <doc.icon size={24} />
                    </div>
                    <span className="text-xs font-mono text-[#4A5D52] dark:text-[#9AABA1] px-2.5 py-1 rounded-full bg-white/60 dark:bg-white/5 border border-[#D6E6DB] dark:border-[#1C261F]">
                      {doc.size}
                    </span>
                  </div>

                  <div className="space-y-1 mb-5">
                    <h3 className="text-base sm:text-lg font-semibold text-[#08140C] dark:text-[#F2F7F4] group-hover:text-[#0E7A3A] dark:group-hover:text-[#6CF59A] transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1]">{doc.type}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="pt-3 border-t border-[#D6E6DB] dark:border-[#1C261F] flex justify-between items-center text-xs text-[#4A5D52] dark:text-[#9AABA1]">
                    <span className="inline-flex items-center gap-1">
                      <Lock size={12} className="text-[#0E7A3A] dark:text-[#2DEB6A]" />
                      Protected Download
                    </span>
                    <span>PDF Format</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="btn-secondary flex items-center justify-center gap-1.5 text-xs sm:text-sm min-h-[44px] px-3 py-2"
                    >
                      <Eye size={15} />
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => openDownloadModal(doc)}
                      className="btn-primary flex items-center justify-center gap-1.5 text-xs sm:text-sm min-h-[44px] px-3 py-2"
                    >
                      <Download size={15} />
                      Download
                    </button>
                  </div>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
