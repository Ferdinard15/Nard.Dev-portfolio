
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { ContactOpportunitySection } from "./ContactOpportunitySection";

// ANIMATION
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export function LetsConnect() {
  useEffect(() => {
    document.title = "Contact | Nard.Dev";
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050b16] dark:text-white">

      {/* CONTACT HERO */}
      <motion.div
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="scroll-mt-24 bg-slate-50 px-5 pb-12 pt-24 text-center transition-colors duration-300 dark:bg-[#050b16] sm:px-8"
      >
        {/* BADGE */}
        <motion.div variants={fadeUp}>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-50 px-4 py-2 text-xs font-semibold tracking-widest text-cyan-700 transition-colors duration-300 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
            <Sparkles size={14} />
            LET'S CONNECT
          </span>
        </motion.div>

        {/* HEADING */}
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-black tracking-tight text-slate-900 transition-colors duration-300 dark:text-white sm:text-5xl lg:text-6xl"
        >
          Let's build something
          <span className="block bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-cyan-400 dark:to-blue-500">
            extraordinary.
          </span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-600 transition-colors duration-300 dark:text-slate-400 sm:text-base"
        >
          Have a project in mind, an exciting opportunity, or just want to
          talk technology? I'd love to hear from you. Let's turn your ideas
          into something meaningful.
        </motion.p>
      </motion.div>

      {/* CONTACT FORM */}
      <ContactForm />

      {/* OPPORTUNITY SECTION */}
      <ContactOpportunitySection />

    </div>
  );
}
