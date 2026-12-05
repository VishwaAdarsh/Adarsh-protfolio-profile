import { SectionHeader, Reveal, CountUp } from "@/components/motion/MotionPrimitives";

export default function About() {
  return (
    <section id="about" className="section section-alt relative overflow-hidden">
      {/* Background blob */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-20 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 5 cols: Image */}
          <Reveal className="lg:col-span-5 relative flex justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#0E7A3A]/15 to-[#4D7C0F]/15 dark:from-[#2DEB6A]/15 dark:to-[#C6F75A]/10 rounded-3xl blur-xl md:blur-2xl"
            ></div>

            <div className="relative w-full max-w-[380px] aspect-[16/10] lg:aspect-[4/5] glass-2 p-2 rounded-3xl overflow-hidden">
              <img
                src="./images/about_img.jpg"
                alt="Adarsh Vishwakarma working on laptop"
                loading="lazy"
                width="384"
                height="480"
                className="w-full h-full object-cover rounded-2xl transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right 7 cols: Content */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader title="About Me" />

            <Reveal delay={0.1} className="space-y-4">
              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I’m a B.Sc. Information Technology student and an aspiring AI &amp; Data Science professional with a strong interest in building practical, technology-driven solutions. My core career focus is Artificial Intelligence, Machine Learning, and Data Science, while I actively develop my technical foundation through software development, databases, data analytics, and modern web technologies.
              </p>

              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I have hands-on experience building and deploying web applications using technologies such as React, JavaScript, HTML, CSS, SQL, GitHub, and cloud deployment platforms. I also work with data analysis and visualization tools including Power BI and Advanced Excel, and I am continuously developing my skills in Python, AI/ML, and Data Science.
              </p>

              <p className="text-[#4A5D52] dark:text-[#9AABA1] leading-relaxed text-base sm:text-lg">
                I believe in learning by building real projects. I enjoy transforming ideas into functional applications, experimenting with AI-powered solutions, working with data, and exploring new technologies. My long-term goal is to build a career in AI and Data Science, where I can combine software development, analytical thinking, and artificial intelligence to solve meaningful real-world problems.
              </p>
            </Reveal>

            {/* Quick Stats */}
            <Reveal delay={0.2} className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={5} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Projects</p>
              </div>
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={2} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Years</p>
              </div>
              <div className="glass-2 p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={3} suffix="+" />
                </div>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#9AABA1] mt-1">Certs</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
