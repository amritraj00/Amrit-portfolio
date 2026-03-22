import { motion } from "framer-motion";
import { SectionHeading, GlassCard } from "../ui-elements";
import { MessageSquare, Users, BrainCircuit, Lightbulb, Clock } from "lucide-react";

const TECH_SKILLS = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 78 },
  { name: "Node.js", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "AWS", level: 65 },
  { name: "Docker", level: 60 },
];

const PROF_SKILLS = [
  { name: "Communication", icon: MessageSquare },
  { name: "Teamwork", icon: Users },
  { name: "Problem Solving", icon: BrainCircuit },
  { name: "Creativity", icon: Lightbulb },
  { name: "Time Management", icon: Clock },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Expertise" title="My Skills" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <GlassCard
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">💻</span>
              Technical Proficiency
            </h3>
            
            <div className="space-y-6">
              {TECH_SKILLS.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Professional Skills */}
          <GlassCard
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-primary text-sm">🤝</span>
              Professional Skills
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROF_SKILLS.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-background/50 hover:bg-primary/5 hover:border-primary/20 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium text-foreground">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
