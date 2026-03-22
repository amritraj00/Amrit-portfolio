import { motion } from "framer-motion";
import { ShieldCheck, Award, Monitor, Wifi } from "lucide-react";
import { SectionHeading, GlassCard } from "../ui-elements";

const CERTS = [
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    issuer: "Amazon Web Services",
    year: "Dec 2025",
    icon: ShieldCheck,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  },
  {
    title: "Master Generative AI & Generative AI Tools",
    issuer: "Infosys Springboard",
    year: "Aug 2025",
    icon: Award,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
    year: "Sep 2024",
    icon: Monitor,
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    title: "Fundamental of Network Communication",
    issuer: "Coursera",
    year: "Sep 2024",
    icon: Wifi,
    color: "text-green-500",
    bg: "bg-green-500/10"
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Achievements" title="Certifications" />

        <div className="space-y-6">
          {CERTS.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <GlassCard
                key={cert.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-6 p-6 hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${cert.bg} ${cert.color}`}>
                  <Icon size={32} />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">{cert.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="font-medium">{cert.issuer}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border" />
                    <span>{cert.year}</span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
