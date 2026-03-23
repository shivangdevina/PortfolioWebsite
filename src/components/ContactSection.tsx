import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="section-light px-8 py-24 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <p className="text-label mb-4 text-muted-foreground">Get in touch</p>
        <h2 className="text-display text-5xl sm:text-6xl md:text-8xl mb-12">
          Let's build
          <br />
          something<span className="accent-dot">.</span>
        </h2>

        <div className="flex flex-wrap gap-8">
          <a
            href="mailto:shivangdevinaiitkgp@gmail.com"
            className="text-label border-b border-foreground pb-1 transition-opacity hover:opacity-60"
          >
            Email
          </a>
          <a
            href="https://github.com/shivangdevina"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label border-b border-foreground pb-1 transition-opacity hover:opacity-60"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/shivang-devina"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label border-b border-foreground pb-1 transition-opacity hover:opacity-60"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>

      <div className="mt-24 flex items-end justify-between border-t border-foreground/10 pt-8">
        <p className="font-body text-xs text-muted-foreground">
          © 2026 Shivang Devina
        </p>
        <p className="font-body text-xs text-muted-foreground">
          IIT Kharagpur
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
