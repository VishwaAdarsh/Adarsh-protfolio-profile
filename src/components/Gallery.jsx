import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import GlowCard from "@/components/ui/GlowCard";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

const photos = [
  {
    src: "./images/ai.jpg",
    label: "Artificial Intelligence",
    tag: "AI Core",
    caption: "Exploring generative models, intelligent agents, and next-gen compute.",
  },
  {
    src: "./images/dev_workspace.jpg",
    label: "Developer Life & Late-Night Builds",
    tag: "Developer Life",
    caption: "Where ideas turn into production code, APIs, and polished interfaces.",
  },
  {
    src: "./images/coding.jpg",
    label: "Software Engineering",
    tag: "Coding",
    caption: "Clean architecture, React, Python, and full-stack problem solving.",
  },
  {
    src: "./images/neural_network.jpg",
    label: "Neural Networks & Data Science",
    tag: "Deep Learning",
    caption: "Transforming raw datasets into predictive insights and AI workflows.",
  },
  {
    src: "./images/robot.jpg",
    label: "Machine Learning & Robotics",
    tag: "Automation",
    caption: "Bridging human creativity with autonomous intelligent systems.",
  },
  {
    src: "./images/cloud_architecture.jpg",
    label: "Cloud & System Architecture",
    tag: "Tech Stack",
    caption: "Scalable backends, databases, and fast cloud deployments.",
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section id="gallery" className="section relative overflow-hidden">
      {/* Background decorative blob */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-72 md:w-[450px] h-72 md:h-[450px] bg-pink-500/10 dark:bg-[#FF8A3D]/[0.06] rounded-full blur-2xl md:blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-10 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />

      <div className="section-container relative z-10">
        <SectionHeader
          title="Gallery"
          subtitle="Visual highlights representing technology, developer life, coding, and artificial intelligence."
        />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7">
          {photos.map((photo, index) => (
            <StaggerItem key={index}>
              <GlowCard
                className="aspect-[4/3] overflow-hidden group rounded-2xl cursor-pointer"
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`View ${photo.label}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top-left tag & top-right expand icon */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
                      index === 1 || index === 5
                        ? "bg-[#111713]/75 text-[#FFA05C] border-[#FF8A3D]/40"
                        : "bg-[#111713]/75 text-[#6CF59A] border-[#2DEB6A]/35"
                    }`}
                  >
                    {photo.tag}
                  </span>
                  <span className="p-1.5 rounded-full bg-[#111713]/75 border border-white/15 text-[#F2F7F4] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 sm:opacity-75 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-white text-sm sm:text-base font-bold drop-shadow">
                    {photo.label}
                  </span>
                  <span className="text-xs text-[#C9D6CE] mt-0.5 line-clamp-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    {photo.caption}
                  </span>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* ===== LIGHTBOX MODAL ===== */}
      <AnimatePresence>
        {activeIndex !== null && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-3 w-full max-w-3xl overflow-hidden bg-[#0B100D]"
            >
              <div className="relative aspect-[4/3] bg-[#070A08]">
                <img
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].label}
                  className="w-full h-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="glass-1 absolute top-3 right-3 p-2 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Close gallery preview"
                >
                  <X className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i - 1 + photos.length) % photos.length)}
                  className="glass-1 absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i + 1) % photos.length)}
                  className="glass-1 absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full text-white hover:text-[#2DEB6A]"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#1C261F]">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F2F7F4]">
                    {photos[activeIndex].label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9AABA1] mt-0.5">
                    {photos[activeIndex].caption}
                  </p>
                </div>
                <span className="text-xs font-mono text-[#2DEB6A] flex-shrink-0">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>
    </section>
  );
}
