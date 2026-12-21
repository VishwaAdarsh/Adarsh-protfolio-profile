import { useState } from "react";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Sparkles,
  Bot,
  ShieldAlert,
  MonitorPlay,
  Trophy,
  Layers,
  Code2,
} from "lucide-react";
import { m as M } from "motion/react";
import GlowCard from "@/components/ui/GlowCard";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

const categories = ["All", "AI & Agents", "Security & Systems", "Full-Stack", "Events & Web"];

const projects = [
  {
    title: "WhatsApp Personal AI Agent & Android Bridge",
    category: "AI & Agents",
    featured: "Latest • AI Agent",
    icon: Bot,
    problem:
      "Operating a personal AI assistant over WhatsApp typically relies on brittle unofficial protocol automation or enterprise Business APIs that cannot run directly inside a user's everyday WhatsApp account.",
    solution:
      "Engineered a single-owner Personal AI Agent powered by an Android NotificationListenerService + RemoteInput companion bridge, a FastAPI backend, PostgreSQL persistence, and Sarvam AI (sarvam-105b, saaras:v3, bulbul:v3) with OpenAI-compatible fallback.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Sarvam AI", "Android Bridge", "AI Agent"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://whatsapp-bot-chi-tawny.vercel.app",
    githubLink: "https://github.com/VishwaAdarsh/Whatsapp-bot",
  },
  {
    title: "UPI Scam Shield",
    category: "Security & Systems",
    featured: "ML + Rule Engine",
    icon: ShieldAlert,
    problem:
      "Indian digital-payment users receive phishing and UPI scam messages in English, Hindi, Marathi, and Hinglish, while existing detectors lack multilingual support and sensitive-data masking.",
    solution:
      "Created a mobile-first multilingual scam-message assessment platform combining a React 19 + Vite + Tailwind v4 frontend with a Next.js 16 API backend featuring rule-based detection, a TF-IDF + Logistic Regression ML classifier, sensitive-data masking, and optional Gemini analysis.",
    tags: ["React 19", "Next.js 16", "TypeScript", "Tailwind v4", "TF-IDF ML", "Security"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    githubLink: "https://github.com/VishwaAdarsh/upi-scam-msg-detector",
  },
  {
    title: "ScreenWatch Monitor",
    category: "Security & Systems",
    featured: "Real-Time Relay",
    icon: MonitorPlay,
    problem:
      "Long-running remote proctoring or session monitoring (2–4 hours) often suffers from high bandwidth overhead, lack of explicit user consent controls, and fragile playback timelines.",
    solution:
      "Built a consent-first continuous screen monitoring platform with adaptive 720p/1080p (1–15 FPS) capture, pixel-delta keyframe filtering, MediaRecorder WebM chunk uploads, real-time WebSocket relay (/ws), and a timeline playback console.",
    tags: ["TypeScript", "WebSockets", "MediaRecorder", "Adaptive Capture", "Live Relay"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    githubLink: "https://github.com/VishwaAdarsh/web-survilance",
  },
  {
    title: "TECHITHON'27 — Beyond the Horizon",
    category: "Events & Web",
    featured: "Hackathon Website",
    icon: Trophy,
    problem:
      "University tech-fest and hackathon platforms need a high-impact digital identity to showcase event schedules, tracks, and registrations smoothly across mobile and desktop devices.",
    solution:
      "Built the official TECHITHON'27 web platform for Atharva University featuring interactive event sections, responsive layouts, smooth motion transitions, and fast Vercel edge deployment.",
    tags: ["React", "TailwindCSS", "Framer Motion", "Event Platform", "Vercel"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://techithon-website.vercel.app",
  },
  {
    title: "Chroma Studio",
    category: "Full-Stack",
    featured: "SaaS Creative Suite",
    icon: Layers,
    problem:
      "Creators and designers often juggle multiple disconnected tools for photo editing, social media templates, collages, carousels, and AI image generation without seamless cloud project syncing.",
    solution:
      "Engineered an all-in-one creative SaaS studio featuring a Photo Editor, AI Image Generator, Templates Studio with 20+ category filters, Collage & Carousel builders, cloud project sync, storage quota tracking, and multi-provider authentication.",
    tags: ["React", "Vite", "TailwindCSS", "Supabase", "Cloud Sync", "AI Studio"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://chroma-studio-ecru.vercel.app/",
  },
  {
    title: "CTRL + ALT + ESCAPE",
    category: "Events & Web",
    featured: "Interactive Web Game",
    icon: Code2,
    problem:
      "College tech-fest coding events often rely on static quizzes or basic forms that lack immersive gameplay, real-time team countdowns, and automated penalty or hint tracking.",
    solution:
      "Built an interactive 4-stage cyberpunk escape-room web game (Binary Breaker, QR Quest, The Glitch, Omega Protocol) for TECHBIT 7.0 with a 20-minute mission timer, automated hint/wrong-key penalties, audio controls, and Supabase team progress sync with local fallback.",
    tags: ["React", "Vite", "TailwindCSS", "Supabase", "Game Logic"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://ctrl-alt-escape-game-two.vercel.app/",
  },
  {
    title: "QR-Canvas Studio",
    category: "Full-Stack",
    icon: Layers,
    problem:
      "Most online QR code generators provide only basic QR creation with limited customization. Advanced features such as logo embedding, custom shapes, gradients, multiple QR types, and scan validation are often unavailable or restricted.",
    solution:
      "A modern QR generation platform that supports 13+ QR types, advanced design customization, logo embedding, scan testing, history management, and high-resolution exports through a clean and responsive interface.",
    tags: ["React", "FastAPI", "Python", "SQLite", "TailwindCSS"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://qr-canvas-ten.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/QR-Canvas",
  },
  {
    title: "Attendance System Web Application",
    category: "Full-Stack",
    icon: Layers,
    problem:
      "College events often rely on Excel sheets or manual attendance registers. This makes the process time-consuming, increases the chances of duplicate or missing entries, and makes it difficult to track attendance or generate reports efficiently.",
    solution:
      "Built a full-stack web application with separate Member and Admin portals. Members can register their details through a simple interface, while administrators can securely manage participant records, monitor attendance, update information, and maintain all event data from a centralized dashboard.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "TailwindCSS", "FastAPI"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://tech-bit-attendence.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/TechBit-Attendence",
  },
  {
    title: "E-commerce Website",
    category: "Full-Stack",
    icon: Layers,
    problem:
      "Traditional e-commerce experiences can become difficult to navigate, manage, and scale while providing customers with a seamless shopping journey.",
    solution:
      "Built a full-stack e-commerce platform with product discovery, secure authentication, cart and checkout workflows, order management, customer accounts, reviews, and an admin control system for managing products, inventory, customers, and orders.",
    tags: ["Next.js", "React", "Supabase", "REST API"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://e-commerce-website-bay-eight.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/E-commerce-website.git",
  },
  {
    title: "Vishwa Solutions",
    category: "Events & Web",
    icon: Code2,
    problem:
      "Many small businesses rely on phone calls, WhatsApp messages, and manual record-keeping to manage customer inquiries. Without a professional online presence, showcasing services, collecting project requests, and organizing customer information becomes difficult.",
    solution:
      "Developed a responsive business website for Vishwa Solutions that showcases services, completed projects, and company information while providing an inquiry form for customers. Submitted inquiries are organized in an Excel-based system, allowing business owners to manage customer requests without requiring a dedicated database.",
    tags: ["HTML5", "CSS3", "JavaScript", "GoogleSheets"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://vishwasolutions.netlify.app/",
    githubLink: "https://github.com/VishwaAdarsh/Vishwa-Solutions",
  },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="section relative overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.08] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#C6F75A]/[0.06] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-1/2 right-10 w-64 h-64 bg-[#FF8A3D]/[0.05] rounded-full blur-[100px] pointer-events-none"
      />

      <div className="section-container relative z-10">
        <SectionHeader
          title="Featured Projects"
          subtitle="Production-grade AI agents, security monitors, full-stack platforms, and interactive web experiences."
          badge={
            <div className="glass-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#0E7A3A] dark:text-[#2DEB6A] text-xs font-semibold">
              <Code2 size={14} /> Engineering Showcase
            </div>
          }
        />

        {/* Developer Category Filter Bar */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-[#04120A] dark:text-[#04120A]"
                      : "glass-1 text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#08140C] dark:hover:text-[#F2F7F4]"
                  }`}
                >
                  {active && (
                    <M.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2DEB6A] to-[#C6F75A] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => {
            const isHeroCard = selectedCategory === "All" && index === 0;
            const ProjectIcon = project.icon || Code2;
            const num = String(index + 1).padStart(2, "0");

            return (
              <M.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={isHeroCard ? "lg:col-span-2" : ""}
              >
                <GlowCard
                  level={isHeroCard ? "3" : "2"}
                  className="p-5 sm:p-7 md:p-8 flex flex-col h-full"
                >
                  {/* Top Meta Row: Index + Category + Featured Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0E7A3A]/10 dark:bg-[#2DEB6A]/15 border border-[#0E7A3A]/25 dark:border-[#2DEB6A]/30 text-[#0E7A3A] dark:text-[#2DEB6A]">
                        <ProjectIcon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-mono font-bold text-[#4A5D52] dark:text-[#9AABA1]">
                        {num} / {project.category.toUpperCase()}
                      </span>
                    </div>

                    {project.featured && (
                      <span className="glass-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0E7A3A] dark:text-[#6CF59A] border border-[#0E7A3A]/20 dark:border-[#2DEB6A]/30">
                        <Sparkles className="w-3.5 h-3.5" />
                        {project.featured}
                      </span>
                    )}
                  </div>

                  {/* Gradient accent bar */}
                  <div
                    className={`h-1 w-12 bg-gradient-to-r ${project.gradient} rounded-full mb-4 group-hover:w-full transition-all duration-500`}
                  />

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#08140C] dark:text-[#F2F7F4] group-hover:gradient-text transition-all mb-5">
                    {project.title}
                  </h3>

                  {/* Problem & Solution */}
                  <div
                    className={`space-y-4 mb-6 flex-grow ${
                      isHeroCard ? "grid grid-cols-1 md:grid-cols-2 gap-6 space-y-0" : ""
                    }`}
                  >
                    <div className="pl-3.5 border-l-2 border-[#0E7A3A]/40 dark:border-[#2DEB6A]/40">
                      <p className="text-xs font-mono font-semibold text-[#0E7A3A] dark:text-[#2DEB6A] uppercase tracking-widest mb-1.5">
                        Problem
                      </p>
                      <p className="text-[#4A5D52] dark:text-[#9AABA1] text-sm sm:text-base leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div className="pl-3.5 border-l-2 border-[#4D7C0F]/40 dark:border-[#C6F75A]/40">
                      <p className="text-xs font-mono font-semibold text-[#4D7C0F] dark:text-[#C6F75A] uppercase tracking-widest mb-1.5">
                        Solution
                      </p>
                      <p className="text-[#4A5D52] dark:text-[#9AABA1] text-sm sm:text-base leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6 py-4 border-t border-[#D6E6DB] dark:border-[#1C261F]">
                    <p className="text-[11px] font-mono font-semibold text-[#4A5D52] dark:text-[#9AABA1] uppercase tracking-widest mb-2.5">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={tag}
                          className={`px-2.5 sm:px-3 py-1 text-xs rounded-full font-medium transition-all duration-300 ${
                            tagIdx === project.tags.length - 1
                              ? "bg-orange-100 text-orange-800 border border-orange-200 dark:bg-[#FF8A3D]/15 dark:text-[#FFA05C] dark:border-[#FF8A3D]/35"
                              : "bg-[#0E7A3A]/10 dark:bg-[#2DEB6A]/10 border border-[#0E7A3A]/20 dark:border-[#2DEB6A]/25 text-[#0E7A3A] dark:text-[#6CF59A]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm min-h-[44px]"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-2 text-sm min-h-[44px] ${
                          project.liveLink ? "btn-secondary" : "btn-primary"
                        }`}
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </a>
                    )}
                  </div>
                </GlowCard>
              </M.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <Reveal delay={0.1} className="mt-12 sm:mt-16 text-center">
          <a
            href="https://github.com/VishwaAdarsh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 btn-secondary group hover:glow-button min-h-[44px]"
          >
            Explore More on GitHub
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
