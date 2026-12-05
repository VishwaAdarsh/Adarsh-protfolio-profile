import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#D6E6DB] dark:border-[#1C261F] bg-[#F5FAF6] dark:bg-[#070A08] py-10 sm:py-12 relative overflow-hidden transition-colors duration-300">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 mb-8">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold gradient-text mb-1">Adarsh Vishwakarma</p>
            <p className="text-[#4A5D52] dark:text-[#9AABA1] text-xs sm:text-sm">
              Designed &amp; built with React • Tailwind CSS • Vite
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/VishwaAdarsh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5 text-[#4A5D52] hover:text-[#0E7A3A] dark:text-[#9AABA1] dark:hover:text-[#2DEB6A]" />
            </a>
            <a
              href="https://www.linkedin.com/in/vishwakarma-adarsh-b08566387"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5 text-[#4A5D52] hover:text-[#0E7A3A] dark:text-[#9AABA1] dark:hover:text-[#2DEB6A]" />
            </a>
          </div>
        </div>

        <div className="border-t border-[#D6E6DB] dark:border-[#1C261F] pt-6 sm:pt-8">
          <p className="text-center text-[#4A5D52] dark:text-[#9AABA1] text-xs sm:text-sm">
            © {new Date().getFullYear()} Adarsh Vishwakarma. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
