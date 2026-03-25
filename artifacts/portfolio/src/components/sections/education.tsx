import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { SectionHeading } from "../ui-elements";

const EDUCATION = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "Lovely Professional University",
    duration: "Aug 2023 – Present",
    location: "Punjab, India",
    grade: "CGPA: 6.37",
    color: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-500",
    borderColor: "border-violet-200 dark:border-violet-800",
  },
  {
    degree: "Intermediate (12th)",
    field: "Science",
    institution: "Ram Rati Devi College",
    duration: "Apr 2021 – Mar 2022",
    location: "Siwan, Bihar",
    grade: "Percentage: 63.5%",
    color: "from-blue-500 to-sky-600",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  {
    degree: "Matriculation (10th)",
    field: "General Studies",
    institution: "S.R Public School",
    duration: "Apr 2019 – Mar 2020",
    location: "Patna, Bihar",
    grade: "Percentage: 69.5%",
    color: "from-emerald-500 to-green-600",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-500",
    borderColor: "border-emerald-200 dark:border-emerald-800",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-primary/5 dark:bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Journey" title="Education" />

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-400 via-blue-400 to-emerald-400 hidden sm:block" />

          <div className="space-y-8">
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.15 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 top-6 w-12 h-12 rounded-full hidden sm:flex items-center justify-center bg-gradient-to-br ${edu.color} shadow-lg z-10`}>
                  <GraduationCap size={22} className="text-white" />
                </div>

                {/* Card */}
                <div className={`glass-card p-7 border ${edu.borderColor} hover:-translate-y-1 transition-all duration-300`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      {/* Mobile icon */}
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 sm:hidden ${edu.iconBg}`}>
                        <GraduationCap size={22} className={edu.iconColor} />
                      </div>

                      <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                      <p className={`font-semibold mt-0.5 bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                        {edu.field}
                      </p>
                      <p className="text-muted-foreground font-medium mt-1">{edu.institution}</p>
                    </div>

                    {/* Grade badge */}
                    <div className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold ${edu.iconBg} ${edu.iconColor} self-start shrink-0`}>
                      <Award size={14} />
                      {edu.grade}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={15} className={edu.iconColor} />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={15} className={edu.iconColor} />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
