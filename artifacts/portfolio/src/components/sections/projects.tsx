import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading, GlassCard, Button, Badge } from "../ui-elements";

const PROJECTS = [
  {
    title: "Movie Booking System",
    description: "A full-featured movie ticket booking platform with seat selection, payment integration, and admin panel for managing shows and theaters.",
    image: "project-movie.png",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Food Delivery App",
    description: "MERN stack food delivery application with real-time order tracking, restaurant management, and customer delivery features.",
    image: "project-food.png",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Climate Chatbot",
    description: "An AI-powered chatbot that provides real-time climate data, weather forecasts, and environmental awareness information using NLP.",
    image: "project-climate.png",
    tech: ["Python", "NLP", "React", "API Integration"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Cloud Architecture Project",
    description: "Designed and deployed a highly available, scalable cloud architecture on AWS using EC2, S3, RDS, and CloudFront for a web application.",
    image: "project-cloud.png",
    tech: ["AWS", "EC2", "S3", "RDS", "CloudFront"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary/5 dark:bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Portfolio" title="Featured Projects" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <GlassCard
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col p-0 overflow-hidden"
            >
              {/* Image Thumbnail */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img 
                  src={`${import.meta.env.BASE_URL}images/${project.image}`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 flex-1">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                  <Button variant="default" className="flex-1 gap-2" onClick={() => window.open(project.liveUrl, "_blank")}>
                    <ExternalLink size={18} />
                    View Project
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2" onClick={() => window.open(project.githubUrl, "_blank")}>
                    <Github size={18} />
                    GitHub
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
