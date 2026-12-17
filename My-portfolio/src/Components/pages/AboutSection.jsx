
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-slate-50 px-6 py-24 text-slate-900 transition-colors duration-300 dark:bg-[#050b16] dark:text-white lg:px-10"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      {/* SUBTLE LIGHT MODE BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] dark:opacity-20" />

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="mb-16 text-center"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
              <Sparkles size={14} />
              Get to know me
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl"
          >
            About
            <span className="bg-gradient-to-r from-cyan-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-cyan-400 dark:to-blue-500">
              {" "}Me.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            Discover the person behind the code, my passion for
            technology, and the ideas that inspire what I build.
          </motion.p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-transparent blur-2xl" />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white/90 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1729]/90 sm:p-7"
            >
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 blur-xl" />

                <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-100 p-2 dark:border-cyan-400/20 dark:bg-[#050b16]">
                  <img
                    src="/Images/Nard.png"
                    alt="Ferdinard - Full-Stack Developer"
                    className="h-[420px] w-full rounded-xl object-contain object-center"
                  />

                  <div className="pointer-events-none absolute inset-2 rounded-xl ring-1 ring-slate-900/10 dark:ring-white/10" />
                </div>
              </div>

              {/* NAME */}
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                  Ferdinard
                </h3>

                <p className="mt-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                  Full-Stack Developer
                </p>
              </div>

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                I enjoy exploring technology, solving problems, and
                transforming creative ideas into functional digital
                products. I believe technology should make life
                easier, experiences better, and possibilities bigger.
              </p>

              {/* PROFILE DETAILS */}
              <div className="mt-8 space-y-5">

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-700 dark:text-cyan-300">
                    <Code2 size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Specialization
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Full-Stack Development
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-700 dark:text-cyan-300">
                    <BriefcaseBusiness size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Interest
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Web Applications & UI/UX
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-700 dark:text-cyan-300">
                    <GraduationCap size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Personal Mindset
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Continuous Learning
                    </p>
                  </div>
                </div>

              </div>

              {/* AVAILABILITY */}
              <div className="mt-9 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />

                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Open to opportunities
                  </span>
                </div>

                <CheckCircle2 size={17} className="text-emerald-500" />
              </div>
            </motion.div>

            {/* FLOATING ICON */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-5 -top-6 hidden rounded-2xl border border-cyan-500/20 bg-white p-4 text-cyan-600 shadow-xl dark:border-cyan-400/20 dark:bg-[#0b1729] dark:text-cyan-300 sm:block"
            >
              <Code2 size={25} />
            </motion.div>
          </motion.div>

          {/* ABOUT TEXT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400"
            >
              Who I Am
            </motion.span>

            <motion.h3
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold leading-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl"
            >
              Hello, I'm Ferdinard.

              <span className="mt-3 block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:to-blue-500">
                A Developer Who Turns Ideas Into Reality.
              </span>
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-slate-600 dark:text-slate-400"
            >
              I'm a passionate full-stack developer who enjoys
              creating modern, responsive, and user-friendly web
              applications. I work across frontend and backend
              technologies to bring digital ideas to life.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400"
            >
              My approach combines creativity, technical thinking,
              and attention to detail. I enjoy taking on challenges,
              learning new technologies, and building solutions
              that are both visually appealing and functional.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400"
            >
              Beyond writing code, I'm constantly improving my
              skills and exploring better ways to build digital
              experiences. Every project is an opportunity to
              learn, create, and grow.
            </motion.p>

            {/* PERSONAL STATEMENT */}
            <motion.div
              variants={fadeUp}
              className="mt-8 rounded-2xl border-l-2 border-cyan-500 bg-white/80 p-5 shadow-sm dark:border-cyan-400 dark:bg-white/[0.03] dark:shadow-none"
            >
              <p className="text-sm italic leading-7 text-slate-700 dark:text-slate-300">
                "I don't just want to build websites. I want to
                create digital experiences that solve problems
                and leave a lasting impression."
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-9">
              <motion.div
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-shadow hover:shadow-cyan-400/40"
                >
                  Let's Work Together

                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM BORDER */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
    </section>
  );
}
