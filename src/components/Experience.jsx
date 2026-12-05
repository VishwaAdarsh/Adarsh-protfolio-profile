import { Award, ExternalLink, ShieldCheck, Trophy, Sparkles, IdCard, Briefcase, Calendar, FileText, BadgeCheck } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt relative overflow-hidden">
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-10 w-72 md:w-80 h-72 md:h-80 bg-blue-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-10 w-72 md:w-80 h-72 md:h-80 bg-purple-500/10 dark:bg-[#C6F75A]/[0.05] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <SectionHeader
          title="Experience & Leadership"
          subtitle="Industry internship experience and campus leadership roles driving real-world impact."
        />

        <div className="space-y-8">
          {/* 1. Industry Internship: Bold Analytics */}
          <Reveal>
            <div className="glass-3 p-5 sm:p-7 md:p-8 relative overflow-hidden">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="glass-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0E7A3A] dark:text-[#6CF59A]">
                      <Briefcase className="w-3.5 h-3.5" />
                      Internship
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D52] dark:text-[#9AABA1]">
                      <Calendar className="w-3.5 h-3.5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                      25 Aug 2026 – 25 Oct 2026
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 text-orange-800 border border-orange-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/30">
                      <BadgeCheck className="w-3 h-3" />
                      Best Skills • #StartupIndia
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#08140C] dark:text-[#F2F7F4]">
                      Data Analyst Intern — <span className="gradient-text">Bold Analytics</span>
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mt-2 max-w-3xl">
                      Completed a 2-month Data Analyst internship under the guidance of Project Manager Mr. Yash Kale, applying strong analytical skills, data interpretation, and structured problem-solving in a professional Startup India environment.
                    </p>
                  </div>

                  {/* Internship Metadata Chips */}
                  <div className="flex flex-wrap gap-3 pt-1">
                    <div className="rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] px-3.5 py-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold block">
                        Certificate ID
                      </span>
                      <span className="text-xs sm:text-sm font-bold font-mono text-[#08140C] dark:text-[#F2F7F4]">
                        BFDA80963
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] px-3.5 py-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold block">
                        Mentor / Project Manager
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#08140C] dark:text-[#F2F7F4]">
                        Yash Kale
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] px-3.5 py-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold block">
                        Issued On
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#08140C] dark:text-[#F2F7F4]">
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
          </Reveal>

          {/* 2. Featured Campus Ambassador Card: Techfest, IIT Bombay */}
          <Reveal delay={0.1}>
            <div className="glass-2 p-5 sm:p-7 md:p-8 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
                {/* Stylized Digital ID Badge */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-full max-w-[260px] rounded-2xl bg-white/80 dark:bg-[#070A08]/80 border border-[#D6E6DB] dark:border-[#1C261F] p-5 text-center shadow-lg relative">
                    <div className="w-10 h-1.5 bg-[#0E7A3A]/30 dark:bg-[#2DEB6A]/40 rounded-full mx-auto mb-4"></div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] mb-3">
                      Techfest • IIT Bombay
                    </p>
                    <div className="w-20 h-20 mx-auto rounded-xl overflow-hidden border-2 border-[#0E7A3A]/40 dark:border-[#2DEB6A]/40 shadow-md mb-3 bg-white dark:bg-[#111713]">
                      <img
                        src="./images/adarsh.jpeg"
                        alt="Adarsh Vishwakarma - IIT Bombay Techfest Campus Ambassador"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: "center 15%" }}
                        loading="lazy"
                      />
                    </div>
                    <h3 className="text-base font-bold text-[#08140C] dark:text-[#F2F7F4]">
                      Adarsh Vishwakarma
                    </h3>
                    <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0E7A3A] dark:bg-[#2DEB6A] text-white dark:text-[#04120A] text-[11px] font-bold tracking-wider uppercase shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      College Ambassador
                    </div>
                    <p className="mt-2.5 text-[11px] font-mono text-[#4A5D52] dark:text-[#9AABA1]">
                      ID: CA-101719422036
                    </p>
                  </div>
                </div>

                {/* Ambassador Role Details & Impact */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="glass-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0E7A3A] dark:text-[#6CF59A]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Campus Leadership
                    </span>
                    <span className="text-xs font-medium text-[#4A5D52] dark:text-[#9AABA1]">
                      Asia&apos;s Largest Science &amp; Technology Festival
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#08140C] dark:text-[#F2F7F4]">
                      Campus Ambassador — <span className="gradient-text">Techfest, IIT Bombay</span>
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mt-2">
                      Representing IIT Bombay&apos;s flagship annual science and technology festival on campus—spearheading student outreach, promoting national competitions and workshops, and bridging campus innovators with Asia&apos;s premier tech community.
                    </p>
                  </div>

                  {/* Verified CA Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                    <div className="rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] p-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold flex items-center gap-1.5">
                        <IdCard className="w-3.5 h-3.5 text-[#0E7A3A] dark:text-[#2DEB6A]" /> CA ID
                      </p>
                      <p className="text-sm font-bold font-mono text-[#08140C] dark:text-[#F2F7F4] mt-0.5 truncate">
                        CA-101719422036
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] p-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-[#FF8A3D]" /> Points &amp; Credits
                      </p>
                      <p className="text-sm font-bold text-[#08140C] dark:text-[#F2F7F4] mt-0.5">
                        700 Pts • 55 Credits
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-xl bg-white/70 dark:bg-[#070A08]/60 border border-[#D6E6DB] dark:border-[#1C261F] p-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#4A5D52] dark:text-[#9AABA1] font-semibold flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-[#C6F75A]" /> CA Rank
                      </p>
                      <p className="text-sm font-bold text-[#08140C] dark:text-[#F2F7F4] mt-0.5">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
