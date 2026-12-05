import { Code2, Server, Bot } from "lucide-react";
import { m as M } from "motion/react";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

const skillsGroups = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML/CSS", "Responsive Design"]
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Express", "Python", "REST APIs", "MySQL", "Data Validation"]
  },
  {
    category: "AI Tools & Platforms",
    icon: Bot,
    items: ["Gen AI", "Automation", "GitHub", "Vercel", "Netlify", "Antigravity", "SQL Server Studio"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt relative overflow-hidden">
      {/* Background blob */}
      <div
        aria-hidden="true"
        className="absolute top-20 right-10 w-64 md:w-80 h-64 md:h-80 bg-purple-500/10 dark:bg-[#2DEB6A]/[0.07] rounded-full blur-2xl md:blur-3xl pointer-events-none"
      ></div>

      <div className="section-container relative z-10">
        <SectionHeader
          title="Skills & Expertise"
          subtitle="A comprehensive overview of technologies and tools I use to build exceptional digital experiences."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 md:gap-8">
          {skillsGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <StaggerItem key={index} className="md:col-span-4">
                <div className="glass-2 p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 group h-full">
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <div className="p-2.5 sm:p-3 bg-purple-100 dark:bg-purple-500/10 rounded-xl border border-purple-200 dark:border-purple-500/20">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#0E7A3A] dark:text-[#2DEB6A]" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#08140C] dark:text-[#F2F7F4]">{group.category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill, idx) => (
                      <M.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                        className="px-3 py-1.5 bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/25 text-purple-700 dark:text-purple-300 rounded-full text-xs sm:text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 cursor-default"
                      >
                        {skill}
                      </M.span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
