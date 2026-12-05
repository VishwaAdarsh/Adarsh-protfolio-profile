import { ExternalLink, Github, ArrowUpRight, Sparkles } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import { SectionHeader, Stagger, StaggerItem, Reveal } from "@/components/motion/MotionPrimitives";

const projects = [
  {
    title: "Chroma Studio",
    featured: "Top Pick • SaaS Creative Suite",
    problem: "Creators and designers often juggle multiple disconnected tools for photo editing, social media templates, collages, carousels, and AI image generation without seamless cloud project syncing.",
    solution: "Engineered an all-in-one creative SaaS studio featuring a Photo Editor, AI Image Generator, Templates Studio with 20+ category filters, Collage & Carousel builders, cloud project sync, storage quota tracking, and multi-provider authentication.",
    tags: ["React", "Vite", "TailwindCSS", "Supabase", "Cloud Sync", "AI Studio"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://chroma-studio-ecru.vercel.app/",
  },
  {
    title: "CTRL + ALT + ESCAPE",
    featured: "Interactive Web Game",
    problem: "College tech-fest coding events often rely on static quizzes or basic forms that lack immersive gameplay, real-time team countdowns, and automated penalty or hint tracking.",
    solution: "Built an interactive 4-stage cyberpunk escape-room web game (Binary Breaker, QR Quest, The Glitch, Omega Protocol) for TECHBIT 7.0 with a 20-minute mission timer, automated hint/wrong-key penalties, audio controls, and Supabase team progress sync with local fallback.",
    tags: ["React", "Vite", "TailwindCSS", "Supabase", "Game Logic"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://ctrl-alt-escape-game-two.vercel.app/",
  },
  {
    title: "SUPERNOVA 2026 // Quantum Hack",
    featured: "Hackathon Platform",
    problem: "Managing college hackathon registrations, live slot availability, multi-member squad details, track selection, and fee payments manually across forms and spreadsheets leads to delays and errors.",
    solution: "Developed an official hackathon web platform for Tolani College with live slot tracking, multi-step DUO/TRIO squad registration, track-based selection, UPI QR payment verification, NOVA AI assistant, Web Audio synth, and a live Render-hosted REST API.",
    tags: ["HTML5", "TailwindCSS", "JavaScript", "REST API", "Render", "Web Audio"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://supernova-hackathon-frontend.vercel.app/",
  },
  {
    title: "QR-Canvas Studio",
    problem: "Most online QR code generators provide only basic QR creation with limited customization. Advanced features such as logo embedding, custom shapes, gradients, multiple QR types, and scan validation are often unavailable or restricted.",
    solution: "A modern QR generation platform that supports 13+ QR types, advanced design customization, logo embedding, scan testing, history management, and high-resolution exports through a clean and responsive interface.",
    tags: ["React", "FastAPI", "Python", "SQLite", "TailwindCSS"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://qr-canvas-ten.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/QR-Canvas"
  },
  {
    title: "Attendance System Web Application",
    problem: "College events often rely on Excel sheets or manual attendance registers. This makes the process time-consuming, increases the chances of duplicate or missing entries, and makes it difficult to track attendance or generate reports efficiently.",
    solution: "Built a full-stack web application with separate Member and Admin portals. Members can register their details through a simple interface, while administrators can securely manage participant records, monitor attendance, update information, and maintain all event data from a centralized dashboard.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "TailwindCSS", "FastAPI"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://tech-bit-attendence.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/TechBit-Attendence"
  },
  {
    title: "E-commerce Website",
    problem: "Traditional e-commerce experiences can become difficult to navigate, manage, and scale while providing customers with a seamless shopping journey.",
    solution: "Built a full-stack e-commerce platform with product discovery, secure authentication, cart and checkout workflows, order management, customer accounts, reviews, and an admin control system for managing products, inventory, customers, and orders.",
    tags: ["Next.js", "React", "Supabase", "REST API"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://e-commerce-website-bay-eight.vercel.app/",
    githubLink: "https://github.com/VishwaAdarsh/E-commerce-website.git"
  },
  {
    title: "Vishwa Solutions",
    problem: "Many small businesses rely on phone calls, WhatsApp messages, and manual record-keeping to manage customer inquiries. Without a professional online presence, showcasing services, collecting project requests, and organizing customer information becomes difficult.",
    solution: "Developed a responsive business website for Vishwa Solutions that showcases services, completed projects, and company information while providing an inquiry form for customers. Submitted inquiries are organized in an Excel-based system, allowing business owners to manage customer requests without requiring a dedicated database.",
    tags: ["HTML5", "CSS3", "JavaScript", "GoogleSheets"],
    gradient: "from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A]",
    liveLink: "https://vishwasolutions.netlify.app/",
    githubLink: "https://github.com/VishwaAdarsh/Vishwa-Solutions"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section relative overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.08] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#C6F75A]/[0.06] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-1/2 right-10 w-64 h-64 bg-[#FF8A3D]/[0.05] rounded-full blur-[100px] pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of projects that showcase my ability to build elegant, production-ready solutions."
        />

        <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <StaggerItem
              key={index}
              className={index === 0 ? "lg:col-span-2" : ""}
            >
              <GlowCard
                level={index === 0 ? "3" : "2"}
                className="p-5 sm:p-7 md:p-8 flex flex-col h-full"
              >
                {/* Gradient accent bar */}
                <div className={`h-1 w-12 bg-gradient-to-r ${project.gradient} rounded-full mb-5 group-hover:w-full transition-all duration-500`}></div>

                {/* Header */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#08140C] dark:text-[#F2F7F4] group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="glass-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0E7A3A] dark:text-[#6CF59A] border-purple-200 dark:border-purple-500/30">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.featured}
                    </span>
                  )}
                </div>

                {/* Problem & Solution */}
                <div className={`space-y-4 mb-6 flex-grow ${index === 0 ? "grid grid-cols-1 md:grid-cols-2 gap-6 space-y-0" : ""}`}>
                  <div>
                    <p className="text-xs font-semibold text-[#0E7A3A] dark:text-[#2DEB6A] uppercase tracking-widest mb-1.5">
                      Problem
                    </p>
                    <p className="text-[#4A5D52] dark:text-[#9AABA1] text-sm sm:text-base leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#4D7C0F] dark:text-[#C6F75A] uppercase tracking-widest mb-1.5">
                      Solution
                    </p>
                    <p className="text-[#4A5D52] dark:text-[#9AABA1] text-sm sm:text-base leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-6 py-5 border-t border-[#D6E6DB] dark:border-[#1C261F]">
                  <p className="text-xs font-semibold text-[#4A5D52] dark:text-[#9AABA1] uppercase tracking-widest mb-2.5">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tag}
                        className={`px-2.5 sm:px-3 py-1 text-xs rounded-full font-medium transition-all duration-300 ${
                          tagIdx === project.tags.length - 1
                            ? "bg-orange-100 text-orange-800 border border-orange-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/30"
                            : "bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/25 text-purple-700 dark:text-purple-300"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm min-h-[44px]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-secondary flex items-center justify-center gap-2 text-sm min-h-[44px]"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>

        {/* View All CTA */}
        <Reveal delay={0.1} className="mt-12 sm:mt-16 text-center">
          <a
            href="https://github.com/VishwaAdarsh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 btn-secondary group hover:glow-button min-h-[44px]"
          >
            Explore More Projects
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
