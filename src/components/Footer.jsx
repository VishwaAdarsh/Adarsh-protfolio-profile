import { Github, Linkedin, Mail, ArrowUp, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D6E6DB] dark:border-[#1C261F] bg-[#F5FAF6] dark:bg-[#070A08] pt-14 pb-8 sm:pt-16 sm:pb-10 transition-colors duration-300">
      {/* Ambient Glass Backdrop Glows */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#2DEB6A]/[0.08] blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-20 right-1/4 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-[#C6F75A]/[0.06] blur-[100px] pointer-events-none"
      />

      <div className="section-container relative z-10 space-y-8">
        {/* Premium Glass-3 Footer Card */}
        <Reveal>
          <div className="glass-3 p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Brand & Status */}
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
                    <p className="text-xl font-extrabold gradient-text leading-tight">
                      Adarsh Vishwakarma
                    </p>
                    <p className="text-xs font-mono text-[#4A5D52] dark:text-[#9AABA1]">
                      B.Sc.IT Student • Developer • AI Generalist
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed max-w-sm">
                  Building thoughtful, high-performance web applications and AI-driven tools with clean architecture and modern UX.
                </p>

                <div className="glass-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-[#0E7A3A] dark:text-[#6CF59A]">
                  <span className="w-2 h-2 rounded-full bg-[#0E7A3A] dark:bg-[#2DEB6A] animate-pulse"></span>
                  Open to Internships &amp; Collaborations
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="md:col-span-4 space-y-3">
                <p className="text-xs font-mono uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold">
                  Navigation
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {quickLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => scrollTo(link.href)}
                      className="text-left text-sm text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors py-1"
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Connect & Back to Top */}
              <div className="md:col-span-3 space-y-4 md:flex md:flex-col md:items-end">
                <p className="text-xs font-mono uppercase tracking-widest text-[#0E7A3A] dark:text-[#2DEB6A] font-semibold">
                  Connect
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/VishwaAdarsh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-1 p-2.5 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#08140C] dark:hover:text-white hover:!border-white/50 hover:!shadow-[0_0_18px_rgba(255,255,255,0.3)] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-1 p-2.5 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:!border-[#3B82F6]/60 hover:!shadow-[0_0_18px_rgba(59,130,246,0.35)] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:vishwakarma1917adarsh@gmail.com"
                    className="glass-1 p-2.5 rounded-xl text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:!border-[#2DEB6A]/60 hover:!shadow-[0_0_18px_rgba(45,235,106,0.35)] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Send Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>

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
                  className="glass-1 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-all min-h-[40px]"
                  aria-label="Back to top"
                >
                  Back to Top
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4A5D52] dark:text-[#9AABA1] px-2">
          <p>© {new Date().getFullYear()} Adarsh Vishwakarma. All rights reserved.</p>
          <p className="font-mono">React • Tailwind CSS • Vite</p>
        </div>
      </div>
    </footer>
  );
}
