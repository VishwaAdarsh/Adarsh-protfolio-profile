import { useRef, useState } from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { m as M, useScroll, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { SectionHeader } from "@/components/motion/MotionPrimitives";

const educationData = [
  {
    degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institution: "Tolani College of Commerce, Mumbai",
    location: "Mumbai, Maharashtra",
    duration: "2025 - Present",
    grade: "Pursuing",
    description: "Focusing on Artificial Intelligence, Machine Learning, Data Analytics, Software Development, and Database Management Systems.",
    highlights: [
      "AI & Machine Learning",
      "Web Technologies & SQL",
      "Data Science & Analytics"
    ],
    threshold: 0.04,
  },
  {
    degree: "Higher Secondary Education (12th Standard)",
    institution: "CD Inter College, Pratapgarh, Uttar Pradesh",
    location: "Pratapgarh, Uttar Pradesh",
    duration: "2024 - 2025",
    grade: "Percentage: 69.8%",
    description: "Completed Higher Secondary Certificate with a focus on Science and Mathematics.",
    highlights: [
      "Science & Mathematics",
      "Computer Science Fundamentals"
    ],
    threshold: 0.38,
  },
  {
    degree: "Secondary School Certificate (10th Standard)",
    institution: "CD Inter College, Pratapgarh, Uttar Pradesh",
    location: "Pratapgarh, Uttar Pradesh",
    duration: "2022 - 2023",
    grade: "Percentage: 91%",
    description: "Completed secondary school education with strong academic performance.",
    highlights: [
      "Mathematics & Science",
      "Academic Foundations"
    ],
    threshold: 0.72,
  }
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Education() {
  const timelineRef = useRef(null);
  const [reached, setReached] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return [true, true, true];
    }
    return [false, false, false];
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const tipTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setReached((prev) => {
      const next = educationData.map((item) => latest >= item.threshold);
      if (next.every((v, i) => v === prev[i])) return prev;
      return next;
    });
  });

  return (
    <section id="education" className="section relative overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-10 w-64 md:w-96 h-64 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute -bottom-20 left-10 w-56 md:w-80 h-56 md:h-80 bg-blue-500/10 dark:bg-[#C6F75A]/[0.05] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <SectionHeader
          title="Education"
          subtitle="My academic qualifications and educational background."
        />

        {/* Scroll-linked Vertical Timeline (Line, Tip & Dots share exact center axis) */}
        <div ref={timelineRef} className="relative py-2">
          {/* Shared Centered Track Wrapper */}
          <div
            aria-hidden="true"
            className="absolute left-4 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px]"
          >
            {/* Base Track Line */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#D6E6DB] dark:bg-[#1C261F] rounded-full" />

            {/* Glowing Active Progress Line */}
            <M.div
              style={{ scaleY: smoothProgress, transformOrigin: "top" }}
              className="absolute inset-0 bg-gradient-to-b from-[#0E7A3A] via-[#2DEB6A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:via-[#6CF59A] dark:to-[#C6F75A] rounded-full shadow-[0_0_14px_rgba(45,235,106,0.55)]"
            />

            {/* Traveling Glowing Energy Tip (centered inside track wrapper) */}
            <M.div
              style={{ top: tipTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#C6F75A] border-2 border-[#2DEB6A] shadow-[0_0_16px_#2DEB6A,0_0_32px_rgba(45,235,106,0.65)] z-20 pointer-events-none"
            />
          </div>

          <div className="space-y-8 lg:space-y-12">
            {educationData.map((item, index) => {
              const isLeft = index % 2 === 0;
              const isActive = reached[index];

              return (
                <div key={index} className="relative grid grid-cols-1 lg:grid-cols-12 items-start">
                  {/* Pixel-Centered Node Dot Wrapper */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 lg:left-1/2 top-7 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                  >
                    <M.div
                      animate={
                        isActive
                          ? { scale: 1.15, opacity: 1 }
                          : { scale: 0.85, opacity: 0.65 }
                      }
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className={`w-4 h-4 rounded-full ring-4 ring-[#F5FAF6] dark:ring-[#070A08] transition-colors duration-300 ${
                        isActive
                          ? "bg-[#0E7A3A] dark:bg-[#2DEB6A] shadow-[0_0_16px_rgba(45,235,106,0.75)]"
                          : "bg-[#D6E6DB] dark:bg-[#1C261F]"
                      }`}
                    />
                  </div>

                  {/* Card reveals when the scrolling line reaches this dot */}
                  <div
                    className={`pl-10 lg:pl-0 ${
                      isLeft
                        ? "lg:col-span-5 lg:col-start-1 lg:pr-8"
                        : "lg:col-span-5 lg:col-start-8 lg:pl-8"
                    }`}
                  >
                    <M.div
                      initial={false}
                      animate={
                        isActive
                          ? { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }
                          : {
                              opacity: 0.12,
                              x: isLeft ? -24 : 24,
                              scale: 0.97,
                              filter: "blur(6px)",
                            }
                      }
                      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    >
                      <div className="glass-2 p-5 sm:p-6 md:p-7 relative overflow-hidden group">
                        <div className="flex items-start gap-3 sm:gap-4 mb-4">
                          <div className="p-2.5 bg-purple-100 dark:bg-purple-500/10 rounded-xl border border-purple-200 dark:border-purple-500/20 text-purple-600 dark:text-purple-400 flex-shrink-0">
                            <GraduationCap className="w-6 h-6" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-lg sm:text-xl font-bold text-[#08140C] dark:text-[#F2F7F4] leading-snug">
                              {item.degree}
                            </h3>
                            <p className="text-sm sm:text-base font-medium text-[#0E7A3A] dark:text-[#2DEB6A] mt-1">
                              {item.institution}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D52] dark:text-[#9AABA1] mb-4">
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E9F2EC] dark:bg-white/5 border border-[#D6E6DB] dark:border-white/10">
                            <Calendar className="w-3.5 h-3.5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                            <span>{item.duration}</span>
                          </div>
                          {item.location && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E9F2EC] dark:bg-white/5 border border-[#D6E6DB] dark:border-white/10">
                              <MapPin className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-[#C6F75A]" />
                              <span>{item.location}</span>
                            </div>
                          )}
                        </div>

                        <p className="text-[#4A5D52] dark:text-[#9AABA1] text-sm leading-relaxed mb-4">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D6E6DB] dark:border-[#1C261F]">
                          <div className="flex flex-wrap gap-1.5">
                            {item.highlights.map((tech, i) => (
                              <span
                                key={i}
                                className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                  i === 2
                                    ? "bg-orange-100 text-orange-800 border border-orange-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/30"
                                    : "bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-300"
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {item.grade && (
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 px-3 py-1 rounded-full">
                              <Award className="w-3.5 h-3.5" />
                              <span>{item.grade}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </M.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
