import GlowCard from "@/components/ui/GlowCard";
import { Award, FileText, BadgeCheck } from "lucide-react";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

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

export default function Certificates() {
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
          subtitle="Industry simulations, technical courses, and recognitions that validate my engineering and AI skills."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#6CF59A] text-xs font-semibold">
              <BadgeCheck size={14} /> Verified Credentials
            </div>
          }
        />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {certificates.map((cert, index) => (
            <StaggerItem key={index}>
              <GlowCard className="p-5 sm:p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-[#0E7A3A] dark:text-[#2DEB6A]">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/20">
                      {cert.date}
                    </span>
                  </div>

                  <span className="text-[11px] uppercase tracking-wider text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold block mb-1.5">
                    {cert.type}
                  </span>

                  <h3 className="text-base sm:text-lg font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug mb-1.5 group-hover:text-[#0E7A3A] dark:group-hover:text-[#6CF59A] transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-[#4A5D52] dark:text-[#C9D6CE] mb-2">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mb-5">
                    {cert.credential}
                  </p>
                </div>

                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-secondary flex items-center justify-center gap-2 text-xs sm:text-sm min-h-[44px] py-2"
                >
                  <FileText className="w-4 h-4" />
                  View Certificate
                </a>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
