import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "DevCollab",
    subtitle: "Gemini 3 Hackathon · Jan 2026 – Feb 2026",
    description: "Multi-Agent System using LangGraph — PRD-to-ticket automation with weighted semantic task allocation.",
    tags: ["LangGraph", "FastAPI", "NLP"],
    problem: "Converting product requirement documents into actionable development tickets is manual, slow, and inconsistent — leading to poor resource allocation across teams.",
    solution: "Architected a Multi-Agent System using LangGraph that automates PRD-to-ticket conversion via verified task decomposition. Built an NLP-powered teammate search engine that normalizes vague queries into skill vectors, and engineered a stateful FastAPI agentic workflow orchestrating research-to-ticket reasoning without human intervention.",
    result: "~30% improvement in team resource utilization through weighted semantic task allocation. Fully automated end-to-end PRD-to-ticket pipeline with zero human intervention.",
  },
  {
    title: "Text Summarizer",
    subtitle: "Self-Project · Dec 2025 – Feb 2026",
    description: "Fine-tuned Pegasus transformer for conversational summarization. Deployed on AWS with p95 latency <2.3s.",
    tags: ["PyTorch", "AWS", "Docker"],
    problem: "Summarizing long conversational text manually is time-consuming, and existing models lack accuracy on dialogue-heavy data formats.",
    solution: "Fine-tuned Pegasus transformer using PyTorch for automated conversational summarization. Engineered Python ETL pipelines to ingest 14k+ rows and productionized the FastAPI inference service on AWS via Docker. Resolved OOM issues using gradient accumulation (16 steps) and integrated GitHub Actions CI/CD.",
    result: "High ROUGE scores on conversational data. Stable real-time summaries with p95 latency <2.3s in production. 100% uptime via CI/CD pipeline.",
  },
  {
    title: "Sudoku GRPO",
    subtitle: "Self-Project · Aug 2025 – Oct 2025",
    description: "GRPO fine-tuning for Gemma-3-4B on 2k+ puzzles achieving 96%+ accuracy with 30% reduced variance.",
    tags: ["GRPO", "Gemma", "RL"],
    problem: "Supervised fine-tuning of LLMs on logical reasoning tasks like Sudoku leads to high output variance and inconsistent format compliance.",
    solution: "Implemented GRPO (Group Relative Policy Optimization) fine-tuning for Gemma-3-4B-it on 2k+ puzzles with optimized reward dimensions. Built a robust evaluation harness using regex extraction and a 4×4 validator to track Exact-Match and format validity metrics.",
    result: ">96% accuracy. Exact-Match improved +12%, Valid-Grid +18% over SFT baseline. ~30% reduced output variance with stronger generalization.",
  },
  {
    title: "Churn Predict",
    subtitle: "Self-Project · Aug 2025 – Sep 2025",
    description: "Churn prediction with SMOTE, Stratified K-fold, and Hard Voting Ensemble. F1 boosted by ~12%.",
    tags: ["Scikit-learn", "SMOTE", "Ensemble"],
    problem: "Predicting customer churn on imbalanced datasets leads to biased models that fail to identify at-risk customers accurately.",
    solution: "Engineered a churn prediction pipeline with ordinal/one-hot encoding, quantile binning, SMOTE oversampling, and Stratified K-fold cross-validation. Trained & optimized 5 classifiers and deployed a Hard Voting Ensemble for prediction stability.",
    result: "F1-score boosted by ~12%, minority-class recall improved by ~18%. Variance reduced by ~25% with consistent cross-validation performance.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const DetailBlock = ({ label, text }: { label: string; text: string }) => (
  <div>
    <span className="text-label text-accent-foreground/50 block mb-1">{label}</span>
    <p className="font-body text-sm leading-relaxed text-accent-foreground/80">{text}</p>
  </div>
);

const ProjectsSection = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" className="section-dark px-8 py-24 md:px-16 lg:px-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-label mb-4 text-muted-foreground"
      >
        Selected Work
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-display mb-16 text-5xl text-primary-foreground sm:text-6xl md:text-7xl"
      >
        Projects<span className="accent-dot">.</span>
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-4 grid-cols-1 sm:grid-cols-2"
      >
        {projects.map((project) => {
          const isOpen = expanded === project.title;
          return (
            <motion.div
              key={project.title}
              variants={item}
              layout
              onClick={() => setExpanded(isOpen ? null : project.title)}
              className={`group flex cursor-pointer flex-col justify-between p-8 transition-colors min-h-[320px] ${isOpen
                  ? "bg-accent text-accent-foreground"
                  : "bg-card hover:bg-accent hover:text-accent-foreground"
                }`}
            >
              <div>
                <p
                  className={`text-label mb-2 ${isOpen ? "text-accent-foreground/60" : "text-muted-foreground group-hover:text-accent-foreground/60"
                    }`}
                >
                  {project.subtitle}
                </p>
                <h3
                  className={`text-display text-3xl mb-4 ${isOpen ? "text-accent-foreground" : "text-card-foreground group-hover:text-accent-foreground"
                    }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`font-body text-sm leading-relaxed ${isOpen ? "text-accent-foreground/80" : "text-card-foreground/70 group-hover:text-accent-foreground/80"
                    }`}
                >
                  {project.description}
                </p>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-6 overflow-hidden border-t border-accent-foreground/20 pt-6 space-y-5"
                    >
                      <DetailBlock label="Problem" text={project.problem} />
                      <DetailBlock label="Solution" text={project.solution} />
                      <DetailBlock label="Result" text={project.result} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-label border px-3 py-1 ${isOpen
                        ? "border-accent-foreground/30 text-accent-foreground/60"
                        : "border-card-foreground/20 text-card-foreground/50 group-hover:border-accent-foreground/30 group-hover:text-accent-foreground/60"
                      }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
