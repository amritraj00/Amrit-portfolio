import { motion } from "framer-motion";
import { GraduationCap, Code2, MapPin, Calendar } from "lucide-react";
import { SectionHeading, GlassCard } from "../ui-elements";

export function Education() {
  return (
    <section id="education" className="py-24 bg-primary/5 dark:bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Journey" title="Education & Role" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Education Card */}
          <GlassCard
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
            
            <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
              <GraduationCap size={32} />
            </div>
            
            <h3 className="text-2xl font-bold mb-2">B.Tech - Computer Science</h3>
            <p className="text-lg text-primary font-medium mb-6">Lovely Professional University</p>
            
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-primary/70" />
                <span>2023 – 2027</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-primary/70" />
                <span>Punjab, India</span>
              </div>
            </div>
          </GlassCard>

          {/* Role Card */}
          <GlassCard
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl group-hover:bg-secondary/30 transition-all" />
            
            <div className="w-14 h-14 rounded-xl bg-secondary/20 text-primary flex items-center justify-center mb-6">
              <Code2 size={32} />
            </div>
            
            <h3 className="text-2xl font-bold mb-2">Full Stack Developer</h3>
            <p className="text-lg text-primary font-medium mb-6">& Cloud Learner</p>
            
            <p className="text-muted-foreground leading-relaxed">
              Building robust projects with MERN Stack while actively learning AWS, Docker, and scalable cloud architecture. Focused on writing clean code and efficient deployments.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
