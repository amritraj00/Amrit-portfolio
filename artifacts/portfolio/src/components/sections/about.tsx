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
              I am a B.Tech Computer Science student at Lovely Professional University. My area of interest is Cloud Engineering, and I have a solid background in MERN stack development. I have hands-on experience in developing and deploying scalable applications and developing user-friendly and responsive web interfaces using modern technologies.
            </p>
            <p>
              I have a keen interest in utilizing the power of cloud platforms to build efficient, secure, and high-performance systems. In addition, I have the ability to build complete and impactful solutions by utilizing my skills in full-stack development. I work on various projects to improve my skills in cloud and application development.
            </p>
            <p>
              My interest is to become a cloud-oriented software developer and make a contribution to the development of innovative and scalable technologies.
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
