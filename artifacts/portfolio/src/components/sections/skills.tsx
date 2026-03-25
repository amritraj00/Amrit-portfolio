import { motion } from "framer-motion";
import { SectionHeading } from "../ui-elements";
import { Code2, Layers, Cloud, Users } from "lucide-react";

const CATEGORIES = [
  {
    label: "Programming Languages",
    icon: Code2,
    emoji: "💻",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-200 dark:border-violet-800",
    skills: ["HTML", "CSS", "JavaScript", "C", "C++", "Python", "Java"],
  },
  {
    label: "Frameworks & Libraries",
    icon: Layers,
    emoji: "🧩",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-200 dark:border-blue-800",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    label: "Cloud & Tools",
    icon: Cloud,
    emoji: "☁️",
    color: "text-sky-500",
    bg: "bg-sky-500/10",
    border: "border-sky-200 dark:border-sky-800",
    skills: ["AWS", "Docker", "Git", "GitHub", "VS Code", "GCP", "Microsoft Azure", "Oracle Cloud"],
  },
  {
    label: "Soft Skills",
    icon: Users,
    emoji: "🤝",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-200 dark:border-emerald-800",
    skills: ["Problem Solving", "Adaptability", "Teamwork", "Leadership", "Communication", "Time Management"],
  },
];

const chipVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, delay: i * 0.07, ease: "easeOut" },
  }),
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Expertise" title="My Skills" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, catIndex) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: catIndex * 0.12 }}
                className="glass-card p-7"
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.bg}`}>
                    <Icon size={22} className={cat.color} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{cat.label}</h3>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      custom={i}
                      variants={chipVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${cat.bg} ${cat.color} ${cat.border} hover:scale-105 transition-transform duration-200 cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
