import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { GraduationCap, Briefcase, Award } from "lucide-react";

const education = [
  { title: "Bachelor of Accounting", school: "University", year: "2022 – 2026", description: "Specializing in financial accounting and auditing." },
];

const experience = [
  { title: "Accounting Intern", company: "Company Name", year: "Summer 2025", description: "Assisted with financial reporting and data analysis." },
];

const skills = ["Financial Reporting", "Excel & Spreadsheets", "Data Analysis", "Attention to Detail", "Problem Solving", "Team Collaboration"];

const Career = () => (
  <PageLayout title="Career" subtitle="Resume & Education">
    <div className="space-y-16">
      {/* Education */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg gradient-sage flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">Education</h2>
        </div>
        <div className="space-y-4">
          {education.map((ed) => (
            <motion.div
              key={ed.title}
              className="bg-card border border-border rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{ed.title}</h3>
                  <p className="text-muted-foreground">{ed.school}</p>
                </div>
                <span className="text-sm text-primary font-semibold">{ed.year}</span>
              </div>
              <p className="mt-3 text-foreground/80">{ed.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg gradient-sage flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">Experience</h2>
        </div>
        <div className="space-y-4">
          {experience.map((exp) => (
            <motion.div
              key={exp.title}
              className="bg-card border border-border rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                </div>
                <span className="text-sm text-primary font-semibold">{exp.year}</span>
              </div>
              <p className="mt-3 text-foreground/80">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg gradient-sage flex items-center justify-center">
            <Award className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">Skills</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <motion.span
              key={skill}
              className="px-4 py-2 bg-card border border-border rounded-full text-sm font-body font-medium text-foreground"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary))" }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </section>
    </div>
  </PageLayout>
);

export default Career;
