import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Languages & Libraries",
    skills: ["Python", "C++", "SQL", "JavaScript", "TensorFlow", "Keras", "Scikit-learn", "PyTorch"],
  },
  {
    label: "Tools & Technologies",
    skills: ["FastAPI", "Node.js", "React", "Docker", "PostgreSQL", "MongoDB", "AWS", "Git", "CI/CD"],
  },
  {
    label: "Domains",
    skills: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "LLMs", "GenAI", "Prompt Engineering", "RAG"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-dark px-8 py-24 md:px-16 lg:px-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-label mb-4 text-muted-foreground"
      >
        Expertise
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-display mb-16 text-5xl text-primary-foreground sm:text-6xl md:text-7xl"
      >
        Skills<span className="accent-dot">.</span>
      </motion.h2>

      <div className="space-y-12">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <p className="text-label mb-4 text-muted-foreground">{group.label}</p>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-primary-foreground/20 px-5 py-2.5 font-body text-sm text-primary-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
