import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = ["Projects", "Competitions", "Achievements", "Experience", "Skills", "Contact"];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-8 md:py-6 ${
          menuOpen ? "" : "mix-blend-difference"
        }`}
      >
        <span className={`text-display text-xl ${menuOpen ? "text-background" : "text-primary-foreground"}`}>SD</span>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-label text-primary-foreground transition-opacity hover:opacity-60"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile hamburger / close */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden z-[60]"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X className="w-7 h-7 text-[hsl(0,0%,98%)]" />
          ) : (
            <div className="flex flex-col gap-1.5">
              <span className="block w-6 h-[2px] bg-primary-foreground" />
              <span className="block w-6 h-[2px] bg-primary-foreground" />
              <span className="block w-6 h-[2px] bg-primary-foreground" />
            </div>
          )}
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-[hsl(0,0%,4%)] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* Close button - top right */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-5 right-6"
              aria-label="Close menu"
            >
              <X className="w-8 h-8 text-[hsl(0,0%,98%)]" />
            </button>

            {links.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="text-display text-3xl text-[hsl(0,0%,98%)] transition-opacity hover:opacity-60"
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
