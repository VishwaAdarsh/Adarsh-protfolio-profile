import { useState, useCallback } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Documents from "./components/Documents";
import Certificates from "@/components/Certificates";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import DevPreloader from "@/components/DevPreloader";
import AdarshAIGuide from "@/components/AdarshAIGuide";
import { ScrollProgressBar, ScrollToTopButton } from "@/components/motion/MotionPrimitives";

function App() {
  const [heroReady, setHeroReady] = useState(false);
  const handleLoaderComplete = useCallback(() => setHeroReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="min-h-screen bg-[#F5FAF6] dark:bg-[#070A08] text-[#08140C] dark:text-[#F2F7F4] font-sans selection:bg-purple-500/30 overflow-x-clip transition-colors duration-300">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2DEB6A] focus:text-[#04120A] focus:font-semibold"
          >
            Skip to content
          </a>

          <DevPreloader onComplete={handleLoaderComplete} />
          <ScrollProgressBar />
          <CursorGlow />
          <Navbar />

          <main id="main-content" className="flex flex-col">
            <Hero ready={heroReady} />
            <About />
            <Education />
            <Documents />
            <Certificates />
            <Skills />
            <Projects />
            <Experience />
            <Gallery />
            <Resume />
            <Contact />
          </main>

          <Footer />
          <ScrollToTopButton />
          <AdarshAIGuide />
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
