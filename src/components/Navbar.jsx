import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { useTheme } from "@/context/useTheme";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Certificates", href: "#certificates" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href) => {
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 md:pt-4 pointer-events-none">
      <M.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-[920px] glass-2 !rounded-full transition-all duration-300 px-4 sm:px-6 flex items-center justify-between ${
          isScrolled ? "h-14 shadow-lg" : "h-16"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group relative flex items-center focus:outline-none min-h-[44px]"
          aria-label="Scroll to top"
        >
          <div className="flex items-center gap-2.5">
            <img
              src="./favicon-adarsh.png"
              alt="Adarsh Logo"
              width="36"
              height="36"
              className="w-9 h-9 rounded-full object-cover border border-[#1C261F]/20 dark:border-[#2DEB6A]/30 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-lg md:text-xl font-extrabold tracking-tight gradient-text">
              Adarsh<span className="text-[#0E7A3A] dark:text-[#2DEB6A]">.</span>
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] font-medium text-sm transition-colors duration-200 relative py-1.5 group focus:outline-none"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0E7A3A] to-[#4D7C0F] dark:from-[#2DEB6A] dark:to-[#C6F75A] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/80 dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] text-[#0E7A3A] dark:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors duration-200 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <M.span
              key={theme}
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-center"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </M.span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#08140C] dark:text-[#F2F7F4] bg-white/80 dark:bg-[#111713] rounded-full border border-[#D6E6DB] dark:border-[#1C261F] transition-colors duration-200 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </M.nav>

      {/* Mobile Glass-3 Sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <M.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-2 mx-auto max-w-[920px] glass-3 rounded-2xl p-4 space-y-1.5"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="w-full text-left px-4 min-h-[48px] text-base font-medium text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:bg-[#DDF7E6]/60 dark:hover:bg-[#2DEB6A]/10 rounded-xl transition-colors duration-200 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-[#0E7A3A] dark:text-[#2DEB6A] text-sm">→</span>
              </button>
            ))}
          </M.div>
        )}
      </AnimatePresence>
    </header>
  );
}
