import { Mail, Github, Linkedin, Instagram, Twitter } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

export default function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden">
      {/* Background blob */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.08] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container max-w-[720px] relative z-10 text-center">
        <SectionHeader
          align="center"
          title="Let's Connect"
          subtitle="I'm always excited to discuss new opportunities, collaborate on creative projects, or talk about AI and software engineering. Don't hesitate to reach out!"
        />

        <Reveal>
          <div className="glass-3 p-6 sm:p-8 md:p-10 space-y-7">
            {/* Email CTA */}
            <div>
              <a
                href="mailto:vishwakarma1917adarsh@gmail.com"
                className="btn-primary glow-button inline-flex items-center justify-center gap-2 sm:gap-3 group text-[13px] sm:text-base md:text-lg px-4 sm:px-8 py-3.5 sm:py-4 max-w-full min-h-[48px]"
              >
                <Mail className="w-4 h-4 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="whitespace-nowrap font-medium">vishwakarma1917adarsh@gmail.com</span>
              </a>
            </div>

            <div className="border-t border-[#D6E6DB] dark:border-[#1C261F] pt-6 space-y-5">
              <p className="text-sm sm:text-base text-[#4A5D52] dark:text-[#9AABA1] font-medium">
                Or find me on social media
              </p>

              <div className="flex justify-center gap-3 sm:gap-5 flex-wrap">
                <a
                  href="https://github.com/VishwaAdarsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-2 p-3 sm:p-4 group min-w-[48px] min-h-[48px] flex items-center justify-center hover:!border-[#08140C]/40 dark:hover:!border-white/50 hover:!shadow-[0_0_24px_rgba(255,255,255,0.35)]"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-[#4A5D52] dark:text-[#9AABA1] group-hover:text-[#08140C] dark:group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.65)] transition-all" />
                </a>
                <a
                  href="https://www.instagram.com/vishwa.adarsh?igsh=dGJ3ZnM0bHA3Mjkw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-2 p-3 sm:p-4 group min-w-[48px] min-h-[48px] flex items-center justify-center hover:!border-[#EF4444]/60 hover:!shadow-[0_0_24px_rgba(239,68,68,0.4)]"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-[#4A5D52] dark:text-[#9AABA1] group-hover:text-[#EF4444] group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.65)] transition-all" />
                </a>
                <a
                  href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-2 p-3 sm:p-4 group min-w-[48px] min-h-[48px] flex items-center justify-center hover:!border-[#3B82F6]/60 hover:!shadow-[0_0_24px_rgba(59,130,246,0.4)]"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-[#4A5D52] dark:text-[#9AABA1] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.65)] transition-all" />
                </a>
                <a
                  href="https://x.com/Vishwa_adars"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-2 p-3 sm:p-4 group min-w-[48px] min-h-[48px] flex items-center justify-center hover:!border-[#A855F7]/60 hover:!shadow-[0_0_24px_rgba(168,85,247,0.4)]"
                  aria-label="Twitter Profile"
                >
                  <Twitter className="w-5 h-5 sm:w-6 sm:h-6 text-[#4A5D52] dark:text-[#9AABA1] group-hover:text-[#9333EA] dark:group-hover:text-[#A855F7] group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.65)] transition-all" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] pt-1">
                I typically respond within 24 hours
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
