import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const experiences = [
  {
    id: "internship",
    label: "Dec 2025 — Feb 2026",
    title: "AI Engineer Intern",
    org: "Meetha Pitara · Remote",
    summary: "Built automated R&D optimization engine with LLM and RAG-based orchestration workflows.",
    details: [
      "Developed an automated R&D optimization engine to replace manual experimentation, targeting ~65% reduction in cycles.",
      "Architected an intelligent data retrieval and calculation system using FastAPI, Supabase, and Python for modeling logic.",
      "Designed LLM- and RAG-based orchestration workflows to enable contextual retrieval and reasoning for R&D queries.",
      "Established an automated validation and monitoring workflow; ensured 100% data consistency and system reliability.",
    ],
  },
  {
    id: "education",
    label: "Education",
    title: "IIT Kharagpur",
    org: "B.Tech (Hons.) Chemical Engineering · Micro Spl. in AI",
    summary: "CGPA: 8.54 / 10 · JEE Advanced Top 2.8% · Codeforces Specialist",
    details: [
      "CGPA: 8.54 / 10",
      "JEE Advanced 2023 — All India Rank within the top 2.8% among 2.5 lakh+ participants.",
      "Secured a department change by achieving high CGPA in first-year coursework, ranking among the top 10% students.",
      "Codeforces Specialist — Rating 1499, demonstrating strong algorithmic problem-solving skills.",
      "Rank 1464 in Codeforces Round 169 (Div 2) among 26k+ global registered participants.",
    ],
  },
  {
    id: "por",
    label: "2024 — 2025",
    title: "Secretary",
    org: "Communique — Official Soft Skills & Personality Development Society, IIT Kharagpur",
    summary: "Spearheaded flagship events like GMUN IIT Kharagpur and mentored junior members.",
    details: [
      "Spearheaded planning and execution of flagship events like GMUN IIT Kharagpur, aligning activities with the society's vision.",
      "Mentored junior members and led initiatives to strengthen communication and personal growth through activities in campus.",
    ],
  },
];

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="experience" className="section-light px-8 py-24 md:px-16 lg:px-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-label mb-4 text-muted-foreground"
      >
        Experience
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-display mb-16 text-5xl sm:text-6xl md:text-7xl"
      >
        Currently<span className="accent-dot">.</span>
      </motion.h2>

      <div className="space-y-4">
        {experiences.map((exp, i) => {
          const isOpen = expanded === exp.id;
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              layout
              onClick={() => setExpanded(isOpen ? null : exp.id)}
              className={`group cursor-pointer border-b border-border p-8 transition-colors ${
                isOpen ? "bg-foreground text-background" : "hover:bg-foreground/5"
              }`}
            >
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                <div className="flex-1">
                  <p className={`text-label mb-2 ${isOpen ? "text-background/50" : "text-muted-foreground"}`}>
                    {exp.label}
                  </p>
                  <h3 className="text-display text-3xl mb-2">{exp.title}</h3>
                  <p className={`font-body text-lg ${isOpen ? "text-background/60" : "text-muted-foreground"}`}>
                    {exp.org}
                  </p>
                </div>
                <p className={`font-body text-sm max-w-md ${isOpen ? "text-background/60" : "text-foreground/60"}`}>
                  {exp.summary}
                </p>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 space-y-3 overflow-hidden border-t border-background/20 pt-6"
                  >
                    {exp.details.map((detail, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.08, duration: 0.4 }}
                        className="font-body text-sm leading-relaxed text-background/80 pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-background/40"
                      >
                        {detail}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
