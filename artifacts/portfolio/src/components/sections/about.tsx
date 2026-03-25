import { motion } from "framer-motion";
import { SectionHeading, GlassCard } from "../ui-elements";

const STATS = [
  { value: "2+", label: "Years Coding" },
  { value: "5+", label: "Projects Built" },
  { value: "6.37", label: "CGPA" },
  { value: "10+", label: "Certifications" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Discover" title="About Me" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
        >
          {/* Left: Bio Text */}
          <div className="space-y-5 text-muted-foreground text-base leading-relaxed">
            <p>
              I'm a B.Tech Computer Science student at Lovely Professional University, passionate about building scalable systems and solving real-world problems through technology.
            </p>
            <p>
              My approach is hands-on — I build projects to understand how real-world systems work, from frontend interfaces to cloud infrastructure and backend services.
            </p>
            <p>
              Currently focused on full-stack web development and cloud engineering, while actively working on projects that demonstrate clean architecture and scalable design.
            </p>
            <p>
              I believe in continuous learning and building incrementally — starting with solid fundamentals before moving to advanced implementations using AWS, Docker, and modern DevOps practices.
            </p>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="text-center py-8 px-4 hover:-translate-y-1 transition-transform duration-300">
                  <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
