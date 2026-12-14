import { Github, Linkedin, Mail, ArrowUp, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D6E6DB] dark:border-[#1C261F] bg-[#F5FAF6] dark:bg-[#070A08] pt-10 sm:pt-14 transition-colors duration-300">
      {/* Subtle ambient glow behind oversized wordmark */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[85vw] max-w-[960px] h-56 rounded-full bg-[#2DEB6A]/[0.08] blur-[120px] pointer-events-none"
      />

      <div className="section-container relative z-10">
        {/* Top Multi-Column Grid (Framer Oversized Wordmark Structure) */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-10 sm:pb-14">
            {/* Left: Identity & App Download */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="./favicon-adarsh.png"
                  alt="Adarsh Logo"
                  width="40"
                  height="40"
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover border border-[#0E7A3A]/30 dark:border-[#2DEB6A]/40"
                />
                <div>
                  <p className="text-base font-bold text-[#08140C] dark:text-[#F2F7F4]">
                    Adarsh Vishwakarma
                  </p>
                  <p className="text-xs font-mono text-[#4A5D52] dark:text-[#9AABA1]">
                    B.Sc.IT Student • Developer • AI Generalist
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed max-w-sm">
                Building high-performance web applications, interactive UIs, and AI-powered tools.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`${import.meta.env.BASE_URL}downloads/Adarsh_Portfolio.apk`}
                  download="Adarsh_Portfolio.apk"
                  className="btn-primary inline-flex items-center gap-2 text-xs px-4 py-2 min-h-[40px]"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Download Android App (.apk)
                </a>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="glass-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors min-h-[40px]"
                  aria-label="Back to top"
                >
                  Top
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Center: Navigation Links */}
            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1]">
                Navigation
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollTo(link.href)}
                    className="text-left text-sm font-medium text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors py-0.5"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Connect & Meta */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#4A5D52] dark:text-[#9AABA1]">
                Connect
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <a
                  href="https://github.com/VishwaAdarsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors w-fit"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#08140C] dark:text-[#F2F7F4] hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors w-fit"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="mailto:vishwakarma1917adarsh@gmail.com"
                  className="inline-flex items-center gap-2 text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Divider + Copyright Meta Row */}
        <div className="border-t border-[#D6E6DB] dark:border-[#1C261F] pt-5 pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4A5D52] dark:text-[#9AABA1]">
          <p>© {new Date().getFullYear()} Adarsh Vishwakarma. All rights reserved.</p>
          <p className="font-mono">Mumbai, India • Built with React &amp; Vite</p>
        </div>
      </div>

      {/* Oversized Edge-to-Edge Wordmark */}
      <div className="w-full overflow-hidden pt-2 pb-3 sm:pb-4 px-2 sm:px-6 select-none">
        <p
          aria-hidden="true"
          className="text-center font-black uppercase tracking-[-0.04em] leading-[0.85] text-[clamp(3.6rem,18vw,14.5rem)] bg-gradient-to-r from-[#0E7A3A] via-[#16A34A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:via-[#6CF59A] dark:to-[#C6F75A] bg-clip-text text-transparent opacity-90"
        >
          ADARSH.
        </p>
      </div>
    </footer>
  );
}
