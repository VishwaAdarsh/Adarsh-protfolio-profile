import { useState, useRef, useEffect } from "react";
import {
  X,
  Send,
  Sparkles,
  HelpCircle,
  MessageSquare,
  ChevronDown,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import { m as M, AnimatePresence } from "motion/react";

const QUICK_PROMPTS = [
  { label: "Tour Website", query: "Give me a quick tour of the website", section: null },
  { label: "Latest Projects", query: "Tell me about Adarsh's latest projects", section: "projects" },
  { label: "Skills & AI", query: "What is Adarsh's tech stack and AI experience?", section: "skills" },
  { label: "Resume & Docs", query: "How can I preview or download the resume and marksheets?", section: "documents" },
  { label: "Contact / Hire", query: "How can I contact or hire Adarsh?", section: "contact" },
];

const FAQS = [
  {
    q: "Who is Adarsh Vishwakarma?",
    a: "Adarsh is a B.Sc.IT student, Full-Stack Developer, and AI Generalist based in Mumbai, India. He also serves as a Campus Ambassador for IIT Bombay Techfest.",
    section: "about",
    sectionLabel: "About Me",
  },
  {
    q: "What are Adarsh's latest & featured projects?",
    a: "His newest builds include the WhatsApp Personal AI Agent (FastAPI + Sarvam AI + Android Bridge), UPI Scam Shield (multilingual ML detector), ScreenWatch Monitor (WebSocket live relay), TECHITHON'27 website, and Chroma Studio.",
    section: "projects",
    sectionLabel: "Featured Projects",
  },
  {
    q: "How do I preview or download the Resume & Marksheets?",
    a: "Head to the Personal Documents section, hover or select any of the 3 cards (Resume, Class 12th, Class 10th), and click Preview to view in-browser or Download PDF (password-protected).",
    section: "documents",
    sectionLabel: "Personal Documents",
  },
  {
    q: "Is Adarsh available for internships or collaborations?",
    a: "Yes! He is open to AI/ML, Data Science, and Full-Stack Software Engineering internships, hackathons, and freelance builds. Reach out via the Contact section or email.",
    section: "contact",
    sectionLabel: "Contact Section",
  },
  {
    q: "Can I install this portfolio as an Android app?",
    a: "Yes — scroll to the Footer or Resume section and click 'Download Android App (.apk)' to install the mobile app build directly on Android.",
    section: "resume",
    sectionLabel: "Resume & App",
  },
];

const SITE_SECTIONS = [
  { id: "about", label: "About Me" },
  { id: "education", label: "Education" },
  { id: "documents", label: "Documents" },
  { id: "certificates", label: "Certificates" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "3D Gallery" },
  { id: "contact", label: "Contact" },
];

function getAIResponse(input) {
  const q = input.toLowerCase();

  if (q.includes("tour") || q.includes("guide") || q.includes("website") || q.includes("section")) {
    return {
      text: "Welcome! I'm Adarsh's AI clone. This portfolio is organized into interactive sections: About (3D Lanyard), Education Timeline, 3-Step Personal Documents, CardStack Certificates, Skills, Filtered Developer Projects, Experience, Endless 3D Gallery, and Dotmark Footer. Tap any jump chip below to go straight there!",
      sections: ["about", "projects", "certificates", "gallery", "contact"],
    };
  }
  if (q.includes("project") || q.includes("whatsapp") || q.includes("upi") || q.includes("techithon") || q.includes("chroma") || q.includes("screenwatch")) {
    return {
      text: "Adarsh's top builds include: 1) WhatsApp Personal AI Agent & Android Bridge (FastAPI + Sarvam AI), 2) UPI Scam Shield (React 19 + Next.js 16 + TF-IDF ML), 3) ScreenWatch Monitor (WebSockets + MediaRecorder), 4) TECHITHON'27 website, and 5) Chroma Studio. You can filter them by category in Featured Projects!",
      sections: ["projects"],
    };
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("python") || q.includes("react") || q.includes("ai") || q.includes("ml")) {
    return {
      text: "Core stack: Python, FastAPI, React, Next.js, TailwindCSS, PostgreSQL/Supabase, SQL, Power BI, and AI/ML tools (Sarvam AI, TF-IDF, GenAI workflows, Databricks). Check out the Skills section for the full breakdown.",
      sections: ["skills", "projects"],
    };
  }
  if (q.includes("doc") || q.includes("resume") || q.includes("marksheet") || q.includes("cv") || q.includes("download") || q.includes("preview")) {
    return {
      text: "You can inspect Adarsh's Professional Resume, Class 12th Marksheet, and Class 10th Marksheet in the Personal Documents section. Hover or tap any card to Preview it directly or unlock protected PDF downloads.",
      sections: ["documents", "resume"],
    };
  }
  if (q.includes("cert") || q.includes("experience") || q.includes("intern") || q.includes("iit") || q.includes("ambassador") || q.includes("tata") || q.includes("deloitte")) {
    return {
      text: "Adarsh has completed industry simulations with TATA (GenAI Data Analytics) & Deloitte, holds SQL/AI/Databricks certifications, and serves as an IIT Bombay Techfest Campus Ambassador. Explore the interactive CardStack in Certifications or the Experience section!",
      sections: ["certificates", "experience"],
    };
  }
  if (q.includes("gallery") || q.includes("photo") || q.includes("image") || q.includes("3d")) {
    return {
      text: "The Endless Digital Gallery is a draggable 3D infinite canvas featuring 12 curated AI & developer visuals. Grab, throw, or click any frame to open the lightbox!",
      sections: ["gallery"],
    };
  }
  if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("linkedin") || q.includes("github") || q.includes("apk") || q.includes("app")) {
    return {
      text: "You can reach Adarsh at vishwakarma1917adarsh@gmail.com, connect on GitHub/LinkedIn, or send a direct message via the Contact form. You can also download the Android Portfolio APK from the Footer!",
      sections: ["contact"],
    };
  }

  return {
    text: "I can help you navigate Adarsh's portfolio! Ask me about his latest AI & full-stack projects, tech stack, IIT Techfest & internship experience, certificates, resume/documents, or jump directly to any section below.",
    sections: ["about", "projects", "documents", "contact"],
  };
}

export default function AdarshAIGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("ai");
  const [openFaq, setOpenFaq] = useState(0);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hey! I'm Adarsh AI — your personal guide to this portfolio. Ask me anything or tap a quick topic below to explore!",
      sections: ["projects", "documents", "certificates", "contact"],
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && activeTab === "ai") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const jumpToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const reply = getAIResponse(query);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      { role: "ai", text: reply.text, sections: reply.sections },
    ]);
    if (!textToSend) setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[65] flex flex-col items-end">
      {/* Floating AI Guide & FAQs Panel */}
      <AnimatePresence>
        {isOpen && (
          <M.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[375px] max-h-[76vh] glass-3 rounded-3xl overflow-hidden flex flex-col shadow-[0_24px_64px_rgba(0,0,0,0.45)] border border-[#0E7A3A]/35 dark:border-[#2DEB6A]/35 bg-[#F5FAF6]/95 dark:bg-[#0B100D]/95"
          >
            {/* Header with Adarsh AI Clone Avatar */}
            <div className="px-4 py-3.5 border-b border-[#D6E6DB] dark:border-[#1C261F] flex items-center justify-between gap-3 bg-gradient-to-r from-[#0E7A3A]/10 to-[#4D7C0F]/10 dark:from-[#2DEB6A]/10 dark:to-[#C6F75A]/5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <img
                    src="./favicon-adarsh.png"
                    alt="Adarsh AI Clone"
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#0E7A3A] dark:border-[#2DEB6A]"
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#2DEB6A] border-2 border-[#F5FAF6] dark:border-[#0B100D]"
                    title="Online"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-[#08140C] dark:text-[#F2F7F4] truncate">
                      Adarsh AI Guide
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-[#0E7A3A]/15 text-[#0E7A3A] dark:bg-[#2DEB6A]/20 dark:text-[#2DEB6A]">
                      Clone
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4A5D52] dark:text-[#9AABA1] truncate">
                    Website navigator &amp; quick FAQs
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Guide"
                className="p-1.5 rounded-full text-[#4A5D52] dark:text-[#9AABA1] hover:text-[#08140C] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Switcher: AI Guide vs FAQs */}
            <div className="px-3 pt-2.5 pb-2 border-b border-[#D6E6DB]/70 dark:border-[#1C261F]/80 flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("ai")}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "ai"
                    ? "bg-[#0E7A3A] text-white dark:bg-[#2DEB6A] dark:text-[#04120A] shadow-sm"
                    : "text-[#4A5D52] dark:text-[#9AABA1] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                AI Guide
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("faqs")}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "faqs"
                    ? "bg-[#0E7A3A] text-white dark:bg-[#2DEB6A] dark:text-[#04120A] shadow-sm"
                    : "text-[#4A5D52] dark:text-[#9AABA1] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Quick FAQs
              </button>
            </div>

            {/* Body */}
            {activeTab === "ai" ? (
              <>
                <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 min-h-[240px] max-h-[44vh]">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[#0E7A3A] text-white dark:bg-[#2DEB6A] dark:text-[#04120A] font-medium rounded-br-sm"
                            : "bg-white/80 dark:bg-[#141D17] text-[#08140C] dark:text-[#E7EFEA] border border-[#D6E6DB] dark:border-[#1F2C24] rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {msg.sections && msg.sections.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.sections.map((secId) => {
                            const sec = SITE_SECTIONS.find((s) => s.id === secId);
                            if (!sec) return null;
                            return (
                              <button
                                key={secId}
                                type="button"
                                onClick={() => jumpToSection(secId)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0E7A3A]/10 text-[#0E7A3A] dark:bg-[#2DEB6A]/15 dark:text-[#6CF59A] border border-[#0E7A3A]/25 dark:border-[#2DEB6A]/30 hover:bg-[#0E7A3A] hover:text-white dark:hover:bg-[#2DEB6A] dark:hover:text-[#04120A] transition-colors cursor-pointer"
                              >
                                <Compass className="w-3 h-3" />
                                {sec.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {/* Quick Prompt Chips */}
                <div className="px-3 py-2 border-t border-[#D6E6DB]/60 dark:border-[#1C261F]/70 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {QUICK_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleSend(item.query)}
                      className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/75 dark:bg-white/5 border border-[#D6E6DB] dark:border-[#1C261F] text-[#08140C] dark:text-[#D5E1DA] hover:border-[#0E7A3A] dark:hover:border-[#2DEB6A] hover:text-[#0E7A3A] dark:hover:text-[#2DEB6A] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Chat Input */}
                <form
                  onSubmit={handleSubmit}
                  className="p-2.5 border-t border-[#D6E6DB] dark:border-[#1C261F] flex items-center gap-2 bg-white/60 dark:bg-[#070A08]/60"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Adarsh AI anything..."
                    className="flex-1 px-3 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#111713] border border-[#D6E6DB] dark:border-[#1C261F] text-[#08140C] dark:text-[#F2F7F4] placeholder-[#4A5D52]/70 dark:placeholder-[#9AABA1]/70 focus:outline-none focus:border-[#0E7A3A] dark:focus:border-[#2DEB6A]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="p-2.5 rounded-xl bg-[#0E7A3A] text-white dark:bg-[#2DEB6A] dark:text-[#04120A] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              /* Quick FAQs Accordion */
              <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-2 max-h-[54vh]">
                {FAQS.map((faq, idx) => {
                  const expanded = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-[#D6E6DB] dark:border-[#1F2C24] bg-white/75 dark:bg-[#111713]/90 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(expanded ? -1 : idx)}
                        className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold text-[#08140C] dark:text-[#F2F7F4] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 flex-shrink-0 text-[#0E7A3A] dark:text-[#2DEB6A] transition-transform duration-200 ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <M.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="px-3.5 pb-3 pt-0.5 text-xs text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed space-y-2">
                              <p>{faq.a}</p>
                              <button
                                type="button"
                                onClick={() => jumpToSection(faq.section)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7A3A] dark:text-[#2DEB6A] hover:underline cursor-pointer"
                              >
                                Go to {faq.sectionLabel}
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            </div>
                          </M.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}
          </M.div>
        )}
      </AnimatePresence>

      {/* Floating Adarsh Photo Clone Launcher */}
      <M.button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close Adarsh AI Guide" : "Open Adarsh AI Guide & FAQs"}
        className="group relative flex items-center gap-2.5 p-1.5 sm:pr-3.5 rounded-full glass-3 border border-[#0E7A3A]/45 dark:border-[#2DEB6A]/50 shadow-[0_10px_30px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_30px_rgba(45,235,106,0.2)] cursor-pointer"
      >
        {/* Subtle AI Pulse Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[#2DEB6A]/45 animate-ping opacity-30 pointer-events-none"
        />

        <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#0E7A3A] dark:border-[#2DEB6A] flex-shrink-0">
          <img
            src="./favicon-adarsh.png"
            alt="Adarsh AI Guide Avatar"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <div className="hidden sm:flex flex-col items-start text-left pr-0.5">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#08140C] dark:text-[#F2F7F4]">
            <Sparkles className="w-3 h-3 text-[#0E7A3A] dark:text-[#2DEB6A]" />
            {isOpen ? "Close Guide" : "Adarsh AI"}
          </span>
          <span className="text-[10px] font-mono text-[#4A5D52] dark:text-[#9AABA1]">
            Guide &amp; FAQs
          </span>
        </div>
      </M.button>
    </div>
  );
}
