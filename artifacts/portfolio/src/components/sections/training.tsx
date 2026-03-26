import { motion } from "framer-motion";
import { HeartHandshake, Zap, ExternalLink } from "lucide-react";
import { SectionHeading, GlassCard, Badge } from "../ui-elements";

const EXPERIENCES = [
  {
    title: "NGO Experience",
    org: "Neta Ji Seva Sansthan",
    duration: "2024",
    type: "Social Work & Teaching",
    desc: "Contributed to community education by teaching underprivileged children and participating in social welfare activities.",
    icon: HeartHandshake,
    certUrl: "https://drive.google.com/file/d/163p1qGoiZp_lzdgMKRPr5KrOgMJZp3W4/view?usp=sharing"
  },
  {
    title: "Skill Development Program",
    org: "Lovely Professional University",
    duration: "2025",
    type: "Professional Development",
    desc: "Participated in university-organized skill development workshops covering industry tools, soft skills, and emerging technologies.",
    icon: Zap,
    certUrl: "https://drive.google.com/file/d/1rPLipANpyn7UvpuKGf7MNos6SUBjc6b4/view?usp=sharing"
  }
];

export function Training() {
  return (
    <section id="training" className="py-24 bg-primary/5 dark:bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Experience" title="Training & Social Work" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EXPERIENCES.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <GlassCard
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <Badge>{exp.type}</Badge>
                </div>

                <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                <div className="text-primary font-medium mb-4 flex justify-between items-center">
                  <span>{exp.org}</span>
                  <span className="text-sm text-muted-foreground bg-background px-2 py-1 rounded-md">{exp.duration}</span>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {exp.desc}
                </p>

                {exp.certUrl && (
                  <div className="mt-5">
                    <a
                      href={exp.certUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-200"
                    >
                      <ExternalLink size={16} />
                      View Certificate
                    </a>
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
