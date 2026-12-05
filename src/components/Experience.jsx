import { Award, ExternalLink, ShieldCheck, Trophy, Sparkles, IdCard } from "lucide-react";

const experiences = [
  {
    title: "GenAI Powered Data Analytics Simulation",
    issuer: "TATA • Forage",
    date: "Nov 2026",
    type: "Industry Simulation",
    description: "Completed practical tasks in exploratory data analysis, AI risk profiling, business storytelling, and AI-driven collections strategy.",
    link: `${import.meta.env.BASE_URL}documents/TATA_GenAI_Data_Analytics.pdf`
  },
  {
    title: "Technology Job Simulation",
    issuer: "Deloitte • Forage",
    date: "Nov 2026",
    type: "Industry Simulation",
    description: "Completed practical software coding and development tasks modeled on real-world enterprise technology consulting workflows.",
    link: `${import.meta.env.BASE_URL}documents/Deloitte_Technology_Job_Simulation.pdf`
  },
  {
    title: "Prompt Master Participant",
    issuer: "Google Student Ambassador",
    date: "2025",
    type: "Participation",
    description: "Won competitive prompt engineering challenge demonstrating AI proficiency.",
    link: `${import.meta.env.BASE_URL}documents/Google Certificate_Adarsh Vishwakarma.pdf`
  },
  {
    title: "Generative AI Certification",
    issuer: "Outskill",
    date: "2025",
    type: "Certification",
    description: "Completed comprehensive course on generative AI concepts and applications.",
    link: `${import.meta.env.BASE_URL}documents/Adarsh_Vishwakarma_Certificate.pdf`
  },
  {
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    date: "2025",
    type: "Accreditation",
    description: "Earned accreditation in Databricks data engineering fundamentals.",
    link: `${import.meta.env.BASE_URL}documents/DATA_BRICKS CERTIFICATE.pdf`
  },
  {
    title: "AI Tool Workshop",
    issuer: "be10X",
    date: "Aug 2026",
    type: "Completion",
    description: "Completed AI tools and ChatGPT workshop for AI-assisted presentations, data analysis, and rapid debugging.",
    link: `${import.meta.env.BASE_URL}documents/be10X_AI_Tools_Certificate.pdf`
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/4 left-10 w-72 md:w-80 h-72 md:h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-72 md:w-80 h-72 md:h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-slate-900 dark:text-white">
            Leadership & Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
          <p className="text-slate-600 dark:text-gray-400 mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg">
            Campus leadership, industry simulations, and milestones validating practical skills and community impact.
          </p>
        </div>

        {/* Featured Campus Ambassador Card: Techfest, IIT Bombay */}
        <div className="mb-10 sm:mb-12 glass-premium p-5 sm:p-7 md:p-8 relative overflow-hidden ring-1 ring-purple-500/30 dark:ring-purple-400/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-purple-500/15 via-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            {/* Stylized Digital ID Badge */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[260px] rounded-2xl bg-gradient-to-b from-purple-50 to-indigo-50 dark:from-slate-900 dark:to-slate-950 border border-purple-200 dark:border-purple-500/30 p-5 text-center shadow-lg relative">
                <div className="w-10 h-1.5 bg-purple-300 dark:bg-purple-500/40 rounded-full mx-auto mb-4"></div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-3">
                  Techfest • IIT Bombay
                </p>
                <div className="w-20 h-20 mx-auto rounded-xl overflow-hidden border-2 border-purple-500/40 shadow-md mb-3 bg-white dark:bg-slate-800">
                  <img
                    src="./images/adarsh.jpeg"
                    alt="Adarsh Vishwakarma - IIT Bombay Techfest Campus Ambassador"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "center 15%" }}
                    loading="lazy"
                  />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Adarsh Vishwakarma
                </h3>
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  College Ambassador
                </div>
                <p className="mt-2.5 text-[11px] font-mono text-slate-500 dark:text-gray-400">
                  ID: CA-101719422036
                </p>
              </div>
            </div>

            {/* Ambassador Role Details & Impact */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Leadership Role
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-gray-400">
                  Asia&apos;s Largest Science &amp; Technology Festival
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Campus Ambassador — <span className="gradient-text">Techfest, IIT Bombay</span>
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed mt-2">
                  Representing IIT Bombay&apos;s flagship annual science and technology festival on campus—spearheading student outreach, promoting national competitions and workshops, and bridging campus innovators with Asia&apos;s premier tech community.
                </p>
              </div>

              {/* Verified CA Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold flex items-center gap-1.5">
                    <IdCard className="w-3.5 h-3.5 text-purple-500" /> CA ID
                  </p>
                  <p className="text-sm font-bold font-mono text-slate-900 dark:text-white mt-0.5 truncate">
                    CA-101719422036
                  </p>
                </div>
                <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" /> Points &amp; Credits
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    700 Pts • 55 Credits
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-blue-500" /> CA Rank
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    #2422
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href="https://ca.techfest.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-secondary text-sm min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" />
                  Techfest CA Program
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4 max-w-3xl">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item group">
              <div className="glass-card p-5 sm:p-6 transition-all duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                      <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
                        {exp.type}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-gray-500">• {exp.date}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-1 text-slate-900 dark:text-white group-hover:gradient-text transition-all">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-gray-400 mb-2">{exp.issuer}</p>
                    <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">{exp.description}</p>
                  </div>
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all flex-shrink-0 active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`View ${exp.title} certificate`}
                  >
                    <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
