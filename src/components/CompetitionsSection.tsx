import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const competitions = [
  {
    title: "Agri AI",
    event: "Smart India Hackathon (SIH) 2025",
    result_badge: "Top 45 from 200+ teams (Top 22%)",
    description:
      "Hybrid RAG + agentic multimodal AI assistant for agriculture — voice, text, and image advisory.",
    tags: ["RAG", "LangGraph", "ChromaDB", "FastAPI", "CNN"],
    problem: "Farmers lack accessible, real-time advisory on crop diseases, pest management, and best practices — existing tools are text-only and don't support regional languages or image-based diagnosis.",
    solution: "Architected a hybrid RAG + agentic, multimodal AI assistant enabling advisory via voice, text, and image. Trained and integrated ML models (Random Forest, CNN) for pest identification. Engineered the serving layer using FastAPI + ChromaDB + LangGraph with async batching for high concurrency.",
    result: "~25% accuracy gain in pest identification, ~40% pest risk reduction. p95 retrieval latency <600ms. ~15% reduced cost per request. Selected among top 45 teams from 200+ (Top 22%).",
  },
  {
    title: "Excavate DS",
    event: "Excavate Data Science Challenge, IIT Kharagpur",
    result_badge: "National Finale — Top 10 nationally",
    description:
      "Deep learning ANN for material classification and band gap prediction on 5,000+ entries.",
    tags: ["ANN", "Scikit-learn", "Pandas", "GridSearch"],
    problem: "Classifying novel materials and predicting their band gap properties from crystal structure data is experimentally expensive and slow, limiting materials discovery.",
    solution: "Developed a deep learning-based ANN model for material classification and band gap prediction on 5,000+ entries. Engineered a robust feature pipeline using Pandas + Scikit-learn to handle missing crystal data. Optimized hyperparameters via GridSearch with Early Stopping.",
    result: "~87% model accuracy, r² = 0.92, ~5% MSE. Training loss convergence time reduced by ~35%. Ranked among the leading 10 national teams in IIT-KGP's flagship data science competition.",
  },
];

const DetailBlock = ({ label, text, dark }: { label: string; text: string; dark?: boolean }) => (
  <div>
    <span className={`text-label block mb-1 ${dark ? "text-card-foreground/40" : "text-card-foreground/40"}`}>{label}</span>
    <p className={`font-body text-sm leading-relaxed ${dark ? "text-card-foreground/80" : "text-card-foreground/80"}`}>{text}</p>
  </div>
);

const CompetitionsSection = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="competitions" className="section-dark px-8 py-24 md:px-16 lg:px-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-label mb-4 text-muted-foreground"
      >
        Competitions
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-display mb-16 text-5xl text-primary-foreground sm:text-6xl md:text-7xl"
      >
        Competed<span className="accent-dot">.</span>
      </motion.h2>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {competitions.map((comp, i) => {
          const isOpen = expanded === comp.title;
          return (
            <motion.div
              key={comp.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              layout
              onClick={() => setExpanded(isOpen ? null : comp.title)}
              className={`group relative cursor-pointer border p-8 transition-colors ${
                isOpen ? "border-accent bg-accent/10" : "border-card-foreground/10 hover:border-accent"
              }`}
            >
              <div className="mb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                <div>
                  <p className="text-label text-muted-foreground text-[0.65rem] sm:text-xs">{comp.event}</p>
                  <h3 className="text-display mt-2 text-2xl sm:text-3xl text-card-foreground">
                    {comp.title}
                  </h3>
                </div>
                <span className="shrink-0 self-start bg-accent px-2 py-1 text-label text-accent-foreground text-[0.6rem] sm:text-xs">
                  {comp.result_badge}
                </span>
              </div>
              <p className="font-body text-sm leading-relaxed text-card-foreground/70 mb-6">
                {comp.description}
              </p>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-6 overflow-hidden border-t border-card-foreground/10 pt-6 space-y-5"
                  >
                    <DetailBlock label="Problem" text={comp.problem} />
                    <DetailBlock label="Solution" text={comp.solution} />
                    <DetailBlock label="Result" text={comp.result} />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                {comp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-label border border-card-foreground/20 px-3 py-1 text-card-foreground/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default CompetitionsSection;
