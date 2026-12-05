import { Award, ExternalLink, ShieldCheck, Trophy, Sparkles, IdCard, Briefcase, Calendar, FileText, BadgeCheck } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/4 left-10 w-72 md:w-80 h-72 md:h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-72 md:w-80 h-72 md:h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-2xl md:blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-slate-900 dark:text-white">
            Experience &amp; Leadership
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
          <p className="text-slate-600 dark:text-gray-400 mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg">
            Industry internship experience and campus leadership roles driving real-world impact.
          </p>
        </div>

        <div className="space-y-8">
          {/* 1. Industry Internship: Bold Analytics */}
          <div className="glass-premium p-5 sm:p-7 md:p-8 relative overflow-hidden ring-1 ring-blue-500/30 dark:ring-blue-400/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/15 via-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                    <Briefcase className="w-3.5 h-3.5" />
                    Internship
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    25 Aug 2026 – 25 Oct 2026
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                    <BadgeCheck className="w-3 h-3" />
                    Best Skills • #StartupIndia
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    Data Analyst Intern — <span className="gradient-text">Bold Analytics</span>
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed mt-2 max-w-3xl">
                    Completed a 2-month Data Analyst internship under the guidance of Project Manager Mr. Yash Kale, applying strong analytical skills, data interpretation, and structured problem-solving in a professional Startup India environment.
                  </p>
                </div>

                {/* Internship Metadata Chips */}
                <div className="flex flex-wrap gap-3 pt-1">
                  <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 py-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold block">
                      Certificate ID
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-white">
                      BFDA80963
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 py-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold block">
                      Mentor / Project Manager
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      Yash Kale
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 py-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold block">
                      Issued On
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      25 Oct 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Certificate Action */}
              <div className="flex-shrink-0">
                <a
                  href={`${import.meta.env.BASE_URL}documents/Bold_Analytics_Internship_Certificate.jpg`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2 text-sm min-h-[44px] w-full sm:w-auto"
                >
                  <FileText className="w-4 h-4" />
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          {/* 2. Featured Campus Ambassador Card: Techfest, IIT Bombay */}
          <div className="glass-premium p-5 sm:p-7 md:p-8 relative overflow-hidden ring-1 ring-purple-500/30 dark:ring-purple-400/30">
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
                    Campus Leadership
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
        </div>
      </div>
    </section>
  );
}
