/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap, 
  Globe2, 
  ExternalLink,
  ChevronRight,
  User
} from "lucide-react";

const DATA = {
  name: "Priscilla Obenewaa Awuku",
  location: "Accra, Ghana",
  phone: "0596896417",
  email: "Priscillaawuku88@gmail.com",
  objective: "To work in a challenging yet rewarding position that would assist your institution in achieving growth and a higher level of productivity through the maximum use of accumulated knowledge and experience.",
  skills: [
    "Service prioritization",
    "Effective customer upselling",
    "Relationship management",
    "Project Management",
    "Training Facilitation",
    "File Documentation",
    "Microsoft 365"
  ],
  experience: [
    {
      company: "Datamaker Ghana Limited",
      role: "Training Facilitator",
      period: "2026 - Present",
      achievements: [
        "Promoted to training facilitator, leading company-wide training initiatives for incoming staff."
      ]
    },
    {
      company: "Datamaker Ghana Limited",
      role: "Project Manager",
      period: "Dec 2022 - Dec 2024",
      highlights: "Promoted from Training Facilitator to Project Manager on 14th Dec 2022.",
      achievements: [
        "Managed, assisted, and successfully completed 22 projects.",
        "Tracked project reports, progress, and maintained critical files and documentation.",
        "Utilized Notion for tracking overall attendance, upcoming projects, and project progress.",
        "Maintained and updated the employee database and company management systems."
      ]
    },
    {
      company: "Datamaker Ghana Limited",
      role: "Training Facilitator",
      period: "June 2022 - Dec 2022",
      achievements: [
        "Promoted from Labeler after six months of high performance.",
        "Trained and assessed 358 trainees in Data Labeling methodologies.",
        "Managed comprehensive training reports and documentation flows."
      ]
    },
    {
      company: "Datamaker Ghana Limited",
      role: "Data Labeler / Data Annotator",
      period: "Oct 2021 - June 2022",
      achievements: [
        "Utilized labeled data for training artificial intelligence systems, specializing in comprehensive visual information extraction.",
        "Initially joined as a Trainee (Oct 2021) before transitioning to full employment."
      ]
    },
    {
      company: "P/J Chemicals",
      role: "Customer Service & Assistant",
      period: "2020 - 2021",
      achievements: [
        "Diligently attended to customers seeking relief from ailments.",
        "Organized and indexed pharmaceuticals for efficient retrieval.",
        "Maintained expertise in first aid to assist with prescriptions and customer care.",
        "Ensured workspace organization and tidiness throughout all shifts."
      ]
    }
  ],
  education: [
    {
      school: "SDA Senior High School, Ghana",
      degree: "West Africa Senior Secondary Certificate Examination",
      year: "2020"
    },
    {
      school: "Kotobabi '2' Junior High School, Accra",
      degree: "Basic Education Certificate Examination",
      year: "2017"
    }
  ],
  languages: ["English", "Twi"],
  referee: {
    name: "Desmond Paa-Obeng",
    position: "Senior IT Assistant (Electricity Company of Ghana)",
    contact: "0243292194"
  }
};

const Section = ({ 
  children, 
  title, 
  id, 
  delay = 0 
}: { 
  children: React.ReactNode; 
  title?: string; 
  id?: string;
  delay?: number;
}) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="py-12 md:py-20 border-b border-[var(--color-brand-border)] last:border-0"
  >
    {title && <span className="section-label">{title}</span>}
    {children}
  </motion.section>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`glass-card rounded-2xl p-6 hover:shadow-xl hover:shadow-black/5 ${className}`}>
    {children}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[var(--color-brand-border)]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono text-sm font-bold tracking-tighter flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-brand-accent)]" />
            P.O.A.
          </motion.span>
          <div className="flex gap-6">
            <a href="#experience" className="text-[10px] font-mono hover:text-[var(--color-brand-accent)] transition-colors tracking-widest text-black/60 uppercase">Experience</a>
            <a href="#skills" className="text-[10px] font-mono hover:text-[var(--color-brand-accent)] transition-colors tracking-widest text-black/60 uppercase">Skills</a>
            <a href="mailto:Priscillaawuku88@gmail.com" className="text-[10px] font-mono hover:text-[var(--color-brand-accent)] transition-colors tracking-widest text-black/60 uppercase">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20 relative">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-[var(--color-brand-accent)]/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Hero Section */}
        <Section id="about">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <motion.h1 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-6xl md:text-8xl font-medium tracking-tight leading-[0.9] mb-8"
              >
                {DATA.name.split(" ").map((word, i) => (
                  <span key={i} className="block last:text-[var(--color-brand-accent)]">{word}</span>
                ))}
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="max-w-lg"
              >
                <p className="text-xl text-[var(--color-brand-secondary)] leading-relaxed mb-8">
                  {DATA.objective}
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm font-mono text-[var(--color-brand-secondary)]">
                    <MapPin size={14} />
                    {DATA.location}
                  </div>
                  <a href={`tel:${DATA.phone}`} className="flex items-center gap-2 text-sm font-mono text-[var(--color-brand-secondary)] hover:text-black transition-colors">
                    <Phone size={14} />
                    {DATA.phone}
                  </a>
                  <a href={`mailto:${DATA.email}`} className="flex items-center gap-2 text-sm font-mono text-[var(--color-brand-secondary)] hover:text-black transition-colors">
                    <Mail size={14} />
                    {DATA.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* Skills Section */}
        <Section title="Capabilities" id="skills">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full flex flex-col justify-between group hover:bg-[var(--color-brand-accent-soft)]">
                  <span className="text-sm font-medium mb-4">{skill}</span>
                  <CheckCircle2 size={20} className="text-black/10 group-hover:text-[var(--color-brand-accent)] transition-colors" />
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Experience Section */}
        <Section title="Professional Narrative" id="experience">
          <div className="space-y-12">
            {DATA.experience.map((exp, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-6 group">
                <div className="md:col-span-3">
                  <span className="font-mono text-sm text-[var(--color-brand-secondary)]">{exp.period}</span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-xl font-medium mb-1 group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                    {exp.role} 
                    <span className="text-[var(--color-brand-secondary)] font-normal text-lg">at</span> 
                    {exp.company}
                  </h3>
                  {exp.highlights && (
                    <p className="text-sm italic text-[var(--color-brand-secondary)] mb-4">{exp.highlights}</p>
                  )}
                  <ul className="space-y-4 mt-6">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-4 text-base leading-relaxed text-[var(--color-brand-secondary)]">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent)]/30 mt-2.5" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Education & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-brand-border)]">
          <div className="bg-[var(--color-brand-bg)] py-12 md:py-20 pr-0 md:pr-12">
            <span className="section-label">Academic Background</span>
            <div className="space-y-10">
              {DATA.education.map((edu, index) => (
                <div key={index} className="flex gap-6">
                  <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg mb-1">{edu.school}</h4>
                    <p className="text-sm text-[var(--color-brand-secondary)] mb-2">{edu.degree}</p>
                    <span className="font-mono text-xs text-black/40">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[var(--color-brand-bg)] py-12 md:py-20 pl-0 md:pl-12">
            <span className="section-label">Linguistic Fluency</span>
            <div className="flex flex-wrap gap-4">
              {DATA.languages.map((lang) => (
                <div key={lang} className="flex items-center gap-3 px-6 py-4 bg-black/5 rounded-2xl">
                  <Globe2 size={16} />
                  <span className="font-medium">{lang}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Referee Section */}
        <Section title="Endorsement">
          <Card className="max-w-md border-l-4 border-l-[var(--color-brand-accent)]">
            <div className="flex gap-4 items-start mb-6">
              <div className="w-12 h-12 rounded-full bg-[var(--color-brand-accent-soft)] flex items-center justify-center text-[var(--color-brand-accent)] border border-[var(--color-brand-accent)]/20">
                <User size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-lg">{DATA.referee.name}</h4>
                <p className="text-sm text-[var(--color-brand-secondary)]">{DATA.referee.position}</p>
              </div>
            </div>
            <a 
              href={`tel:${DATA.referee.contact}`}
              className="flex items-center justify-between p-4 rounded-xl bg-black/5 hover:bg-[var(--color-brand-accent)] group transition-colors"
            >
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-black group-hover:text-white" />
                <span className="text-sm font-mono text-black group-hover:text-white">{DATA.referee.contact}</span>
              </div>
              <ExternalLink size={14} className="text-black/40 group-hover:text-white" />
            </a>
          </Card>
        </Section>

        {/* Footer */}
        <footer className="pt-20 border-t border-[var(--color-brand-border)] flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-mono text-xs text-black/40">© 2026 {DATA.name}</span>
          <div className="flex gap-8">
            <a href={`mailto:${DATA.email}`} className="text-xs font-mono hover:text-black transition-colors uppercase tracking-widest">Connect</a>
            <span className="text-xs font-mono text-black/20 uppercase tracking-widest">Built in Accra</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

