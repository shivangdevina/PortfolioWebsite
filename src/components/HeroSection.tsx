import { motion } from "framer-motion";

const HeroSection = () => {
  const firstName = "SHIVANG";
  const lastName = "DEVINA";

  return (
    <section className="section-light relative flex min-h-screen flex-col justify-center px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* Giant background name */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <span
            className="font-display font-black text-[12vw] leading-[0.85] tracking-[-0.04em] uppercase"
            style={{
              WebkitTextStroke: "1.5px hsl(var(--foreground))",
              WebkitTextFillColor: "transparent",
              opacity: 0.08,
            }}
          >
            {firstName}
          </span>
          <span
            className="font-display font-black text-[12vw] leading-[0.85] tracking-[-0.04em] uppercase"
            style={{
              WebkitTextStroke: "1.5px hsl(var(--foreground))",
              WebkitTextFillColor: "transparent",
              opacity: 0.08,
            }}
          >
            {lastName}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-5xl"
      >
        <p className="text-label mb-8 text-muted-foreground">
          AI Engineer · IIT Kharagpur · Chemical Engineering
        </p>
        <h1 className="text-display text-5xl leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
          Building
          <br />
          intelligent
          <br />
          systems<span className="accent-dot">.</span>
        </h1>
      </motion.div>

      {/* Animated name reveal at bottom */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-12 left-8 md:left-16 lg:left-24 flex items-end gap-4"
      >
        <div className="flex flex-col">
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 block h-[2px] bg-accent"
          />
          <span className="font-display text-2xl font-black uppercase tracking-[-0.02em] sm:text-3xl md:text-4xl">
            Shivang
          </span>
          <span className="font-display text-2xl font-black uppercase tracking-[-0.02em] sm:text-3xl md:text-4xl">
            Devina<span className="accent-dot">.</span>
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-12 right-8 md:right-16 lg:right-24"
      >
        <p className="text-label text-muted-foreground">Scroll ↓</p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
