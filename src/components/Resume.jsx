import { Download, Mail, ExternalLink } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/motion/MotionPrimitives";

export default function Resume() {
  return (
    <section id="resume" className="section section-alt relative overflow-hidden">
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/3 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container max-w-3xl relative z-10">
        <SectionHeader title="Resume" />

        <Reveal>
          <div className="glass-3 p-6 sm:p-8 md:p-12 text-center space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-[#08140C] dark:text-[#F2F7F4]">Get My Resume</h3>
              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base max-w-xl mx-auto">
                Download my comprehensive resume to learn about my technical foundation, project portfolio, educational credentials, and career achievements.
              </p>

              <a
                href={`${import.meta.env.BASE_URL}documents/Adarsh_Resume.pdf`}
                download="Adarsh_Vishwakarma_Resume.pdf"
                className="btn-primary glow-button inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px]"
              >
                <Download className="w-5 h-5" />
                Download Resume (PDF)
              </a>
            </div>

            <div className="border-t border-[#D6E6DB] dark:border-[#1C261F] pt-6 sm:pt-8">
              <p className="text-[#4A5D52] dark:text-[#9AABA1] mb-4 sm:mb-6 text-sm">Or reach out directly</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a
                  href="mailto:vishwakarma1917adarsh@gmail.com"
                  className="btn-secondary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px]"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-[#4D7C0F] dark:text-[#C6F75A]" />
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
