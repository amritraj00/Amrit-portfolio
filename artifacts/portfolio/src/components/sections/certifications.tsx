import { ShieldCheck, Award, Monitor, Wifi, ExternalLink } from "lucide-react";
import { SectionHeading, GlassCard } from "../ui-elements";

const CERTS = [
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    issuer: "Amazon Web Services",
    year: "Dec 2025",
    icon: ShieldCheck,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    url: "https://drive.google.com/file/d/1fRPRVxBsvQfZEJo0cn5N-ZZYGzIlSqal/view?usp=sharing"
  },
  {
    title: "Master Generative AI & Generative AI Tools",
    issuer: "Infosys Springboard",
    year: "Aug 2025",
    icon: Award,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    url: "https://drive.google.com/file/d/1lcjSj4vZS6VPPKBT4Eh6gcg29x_GNvDR/view?usp=sharing"
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
    year: "Sep 2024",
    icon: Monitor,
    color: "text-primary",
    bg: "bg-primary/10",
    url: "https://drive.google.com/file/d/1JSM9ElTSdrx-VknOko4MrpUn2vEYlw4e/view?usp=sharing"
  },
  {
    title: "Fundamental of Network Communication",
    issuer: "Coursera",
    year: "Sep 2024",
    icon: Wifi,
    color: "text-green-500",
    bg: "bg-green-500/10",
    url: "https://drive.google.com/file/d/1wjUYs4IzpeBLm3m_pFfnLF1vzrtvHjXM/view?usp=sharing"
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
              <div
                key={cert.title}
                className="glass-card flex flex-col sm:flex-row sm:items-center gap-6 p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${cert.bg} ${cert.color}`}>
                  <Icon size={32} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-foreground mb-1 leading-snug">{cert.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="font-medium">{cert.issuer}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border inline-block" />
                    <span>{cert.year}</span>
                  </div>
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-200 shrink-0"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
