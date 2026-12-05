import GlowCard from "@/components/ui/GlowCard";
import { FileText, Download, ShieldCheck, GraduationCap } from "lucide-react";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

const docs = [
  {
    title: "Professional Resume",
    type: "PDF Document",
    size: "140 KB",
    icon: FileText,
    file: `${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`,
    color: "text-[#0E7A3A] dark:text-[#2DEB6A]"
  },
  {
    title: "Class 12th Marksheet",
    type: "Academic Record",
    size: "344 KB",
    icon: GraduationCap,
    file: `${import.meta.env.BASE_URL}documents/Class 12th marksheet.pdf`,
    color: "text-[#0E7A3A] dark:text-[#2DEB6A]"
  },
  {
    title: "Class 10th Marksheet",
    type: "Academic Record",
    size: "315 KB",
    icon: GraduationCap,
    file: `${import.meta.env.BASE_URL}documents/Class 10th marksheet.pdf`,
    color: "text-[#4D7C0F] dark:text-[#C6F75A]"
  }
];

export default function Documents() {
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
                    <span>Secure Access</span>
                    <span>PDF Format</span>
                  </div>
                  <a
                    href={doc.file}
                    download
                    className="w-full btn-secondary flex items-center justify-center gap-2 text-xs sm:text-sm min-h-[44px] py-2"
                  >
                    <Download size={16} />
                    Download
                  </a>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
