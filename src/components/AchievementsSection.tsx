import { motion } from "framer-motion";

const achievements = [
  {
    metric: "Top 2.8%",
    label: "JEE Advanced 2023",
    detail: "Among 2.5 lakh+ participants nationwide",
  },
  {
    metric: "Top 10%",
    label: "Department Change",
    detail: "Secured via high CGPA in first-year coursework",
  },
  {
    metric: "1499",
    label: "Codeforces Specialist",
    detail: "Strong algorithmic problem-solving — Rank 1464 in Div 2 Round 169",
  },
  {
    metric: "8.54",
    label: "CGPA at IIT Kharagpur",
    detail: "B.Tech (Hons.) Chemical Engineering · Micro Spl. in AI",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="section-light px-8 py-24 md:px-16 lg:px-24 relative overflow-hidden">
      {/* Big background text */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none">
        <span
          className="font-display font-black text-[18vw] uppercase leading-none tracking-[-0.04em]"
          style={{
            WebkitTextStroke: "1px hsl(var(--foreground))",
            WebkitTextFillColor: "transparent",
            opacity: 0.04,
          }}
        >
          Wins
        </span>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-label mb-4 text-muted-foreground"
      >
        Achievements
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-display mb-16 text-5xl sm:text-6xl md:text-7xl"
      >
        Highlights<span className="accent-dot">.</span>
      </motion.h2>

      <div className="grid gap-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="group relative border-t sm:border-t-0 sm:border-l border-border p-6 md:p-8 first:border-t-0 sm:first:border-l-0 hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            <span className="text-display text-5xl md:text-6xl text-accent group-hover:text-accent">
              {a.metric}
            </span>
            <h3 className="text-display mt-4 text-lg">{a.label}</h3>
            <p className="mt-2 font-body text-sm text-muted-foreground group-hover:text-background/60">
              {a.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
