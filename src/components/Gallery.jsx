import GlowCard from "@/components/ui/GlowCard";
import { SectionHeader, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

const photos = [
  { src: "./images/ai.jpg", label: "Artificial Intelligence" },
  { src: "./images/robot.jpg", label: "Machine Learning & Robotics" },
  { src: "./images/coding.jpg", label: "Software Engineering" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section relative overflow-hidden">
      {/* Background decorative blob */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-72 md:w-[450px] h-72 md:h-[450px] bg-pink-500/10 dark:bg-[#FF8A3D]/[0.06] rounded-full blur-2xl md:blur-[100px] pointer-events-none"
      />

      <div className="section-container relative z-10">
        <SectionHeader
          title="Gallery"
          subtitle="Visual highlights representing my passions for AI, computation, and programming."
        />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {photos.map((photo, index) => (
            <StaggerItem key={index}>
              <GlowCard className="aspect-[4/3] sm:aspect-square md:aspect-[4/3] overflow-hidden group rounded-2xl">
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                  width="600"
                  height="450"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6">
                  <span className="text-white text-sm sm:text-base font-semibold drop-shadow">{photo.label}</span>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
