import { useState, useEffect } from "react";
import { Sun, Moon, ArrowUpRight } from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";
import { useTheme } from "@/context/useTheme";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
];

const SPRING_NAV = { type: "spring", bounce: 0, duration: 0.55 };

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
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

  const scrollToSection = (href) => {
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 md:pt-4 pointer-events-none">
      <M.nav
        layout
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_NAV}
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-[1160px] glass-2 overflow-hidden transition-shadow duration-300 ${
          isMobileMenuOpen ? "rounded-3xl" : "rounded-2xl md:rounded-full"
        } ${
          isScrolled
            ? "shadow-[0_14px_40px_rgba(0,0,0,0.22)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
            : "shadow-md"
        }`}
      >
        {/* Top Row: Logo + Desktop Links + Theme & CTA / Mobile Toggle */}
        <div className="px-4 sm:px-6 py-2.5 md:py-3 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setIsMobileMenuOpen(false);
            }}
            className="group relative flex items-center focus:outline-none min-h-[40px] flex-shrink-0"
            aria-label="Scroll to top"
          >
            <div className="flex items-center gap-2.5">
              <img
                src="./favicon-adarsh.png"
                alt="Adarsh Logo"
                width="36"
                height="36"
                className="w-9 h-9 rounded-full object-cover border border-[#1C261F]/20 dark:border-[#2DEB6A]/35 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-lg md:text-xl font-extrabold tracking-tight gradient-text">
                Adarsh<span className="text-[#0E7A3A] dark:text-[#2DEB6A]">.</span>
              </span>
            </div>
          </button>

          {/* Center: Modern Navbar Pill Hover Group (Desktop) */}
          <div
            className="hidden md:flex items-center gap-1"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((link) => {
              const isHovered = hoveredLink === link.name;
              return (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollToSection(link.href)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onFocus={() => setHoveredLink(link.name)}
                  className="relative px-3.5 lg:px-4 py-2 rounded-full text-sm font-medium text-[#37483E] dark:text-[#D5E1DA] hover:text-[#08140C] dark:hover:text-white transition-colors duration-200 focus:outline-none"
                >
                  {isHovered && (
                    <M.span
                      layoutId="modern-nav-hover-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0E7A3A]/12 dark:bg-[#2DEB6A]/18 border border-[#0E7A3A]/20 dark:border-[#2DEB6A]/30"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Theme Toggle + CTA Button (Desktop) + Animated MenuIcon (Mobile) */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-white/80 dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] text-[#0E7A3A] dark:text-[#2DEB6A] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] transition-colors duration-200 min-w-[38px] min-h-[38px] flex items-center justify-center"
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

            {/* Desktop CTA Pill (Modern Navbar style) */}
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#08140C] text-white dark:bg-[#F2F7F4] dark:text-[#070A08] hover:bg-[#0E7A3A] dark:hover:bg-[#2DEB6A] transition-colors duration-200 shadow-sm cursor-pointer"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile Animated 2-Bar Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="md:hidden relative w-10 h-10 rounded-full bg-white/80 dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] flex flex-col items-center justify-center gap-1.5 focus:outline-none"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`block w-4 h-[1.8px] rounded-full bg-[#08140C] dark:bg-[#F2F7F4] transition-transform duration-300 ${
                  isMobileMenuOpen ? "translate-y-[3.8px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-4 h-[1.8px] rounded-full bg-[#08140C] dark:bg-[#F2F7F4] transition-transform duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[3.8px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Integrated Expandable Mobile Drawer ("Phone Opened" variant) */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <M.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={SPRING_NAV}
              className="md:hidden overflow-hidden border-t border-[#D6E6DB]/70 dark:border-[#1C261F]/80"
            >
              <div className="px-4 py-4 space-y-1.5">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => scrollToSection(link.href)}
                    className="w-full text-left px-4 min-h-[46px] text-base font-medium text-[#08140C] dark:text-[#F2F7F4] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] hover:bg-[#DDF7E6]/60 dark:hover:bg-[#2DEB6A]/10 rounded-xl transition-colors duration-200 flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <span className="text-[#0E7A3A] dark:text-[#2DEB6A] text-sm">→</span>
                  </button>
                ))}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection("#contact")}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold bg-[#08140C] text-white dark:bg-[#2DEB6A] dark:text-[#04120A] shadow-md"
                  >
                    <span>Contact Me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </M.div>
          )}
        </AnimatePresence>
      </M.nav>
    </header>
  );
}
