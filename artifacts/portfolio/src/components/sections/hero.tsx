import { motion } from "framer-motion";
import { Github, Linkedin, ArrowRight, Download } from "lucide-react";
import { Button } from "../ui-elements";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl opacity-40 dark:opacity-20 pointer-events-none -z-10">
        <motion.img 
          animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          src={`${import.meta.env.BASE_URL}images/hero-shape.png`} 
          alt="" 
          className="w-full h-auto blur-3xl object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-medium text-muted-foreground">Hello, I'm</h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
                Amrit Raj
              </h1>
              <h3 className="text-2xl md:text-3xl font-semibold text-gradient mt-2">
                Cloud Engineer & Web Developer
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              I build scalable web applications and cloud-native solutions. Passionate about creating efficient, user-friendly digital experiences that make a difference.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button size="lg" onClick={() => document.getElementById('projects')?.scrollIntoView()}>
                View Projects <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
                Contact Me
              </Button>
            </div>
            
            <div className="flex items-center gap-5 pt-6 text-muted-foreground">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all">
                <Github size={28} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all">
                <Linkedin size={28} />
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer glowing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary animate-pulse opacity-50 blur-xl" />
              
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-accent to-secondary p-1">
                <div className="w-full h-full bg-background rounded-full overflow-hidden relative">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/profile.png`} 
                    alt="Amrit Raj" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-2xl flex items-center gap-3"
              >
                <div className="text-4xl">🚀</div>
                <div>
                  <div className="font-bold text-foreground">Cloud</div>
                  <div className="text-xs text-muted-foreground">Enthusiast</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "2+", label: "Years Coding" },
            { value: "5+", label: "Projects Built" },
            { value: "6+", label: "CGPA" },
            { value: "10+", label: "Certifications" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="glass rounded-2xl px-6 py-5 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
