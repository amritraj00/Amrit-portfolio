import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SectionHeading, GlassCard, Button, Badge } from "../ui-elements";
import { useToast } from "@/hooks/use-toast";

const SKILLS = ["React", "Node.js", "AWS", "MongoDB", "Docker"];

export function About() {
  const { toast } = useToast();

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}Amrit_Raj_Resume.pdf`;
    link.download = "Amrit_Raj_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Downloading Resume",
      description: "Amrit_Raj_Resume.pdf is being downloaded.",
    });
  };

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Discover" title="About Me" />
        
        <GlassCard 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto overflow-hidden"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-2xl overflow-hidden border-4 border-background shadow-xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/profile.png`} 
                alt="Amrit Raj" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 space-y-6 text-center md:text-left">
              <h3 className="text-2xl font-bold">Amrit Raj</h3>
              
              <p className="text-muted-foreground leading-relaxed text-lg">
                I am a B.Tech Computer Science student at Lovely Professional University, passionate about cloud technologies and web development. I build responsive web applications using React and have hands-on experience with AWS, Docker, and cloud services. My goal is to become a skilled cloud engineer who bridges the gap between software development and cloud infrastructure.
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Core Focus Areas:</h4>
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  {SKILLS.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
              
              <div className="pt-4">
                <Button onClick={handleDownload} variant="outline" className="gap-2">
                  <Download size={18} />
                  Download Resume
                </Button>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
