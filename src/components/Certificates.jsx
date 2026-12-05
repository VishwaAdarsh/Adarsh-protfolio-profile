import GlowCard from "@/components/ui/GlowCard";
import { Award, FileText, BadgeCheck } from "lucide-react";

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
      <div className="absolute top-1/4 left-0 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <div className="mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-semibold mb-3">
            <BadgeCheck size={14} /> Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-slate-900 dark:text-white">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
          <p className="text-slate-600 dark:text-gray-400 mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg">
            Industry simulations, technical courses, and recognitions that validate my engineering and AI skills.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {certificates.map((cert, index) => (
            <GlowCard
              key={index}
              className="p-5 sm:p-6 flex flex-col justify-between h-full group hover:scale-[1.01] transition-transform duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-600 dark:text-purple-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/20">
                    {cert.date}
                  </span>
                </div>

                <span className="text-[11px] uppercase tracking-wider text-purple-600 dark:text-purple-400 font-semibold block mb-1.5">
                  {cert.type}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug mb-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                  {cert.issuer}
                </p>

                <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed mb-5">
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
          ))}
        </div>
      </div>
    </section>
  );
}
