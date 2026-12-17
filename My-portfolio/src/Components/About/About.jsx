
import { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";

import {
  Code2,
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa6";

import { AboutWhoIAm } from "./ABoutWhoIAm";
import { ServicesSection } from "./ServiceSection";
import { OpportunitiesSection } from "./OpportunitiesSection";

// SOCIAL MEDIA LINKS
const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Ferdinard15",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "http://www.linkedin.com/in/dumebi-emeneka-3a790638a",
    icon: FaLinkedinIn,
  },
  {
    name: "Email",
    href: "mailto:Ferdinardemeneka71@gmail.com",
    icon: FaEnvelope,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/2347063392871",
    icon: FaWhatsapp,
  },
];

// STATISTICS
const stats = [
  {
    value: 4,
    suffix: "+",
    label: "Projects Done",
    description: "Built with passion",
  },
  {
    value: 2,
    suffix: "+",
    label: "Happy Clients",
    description: "Focused on results",
  },
  {
    value: 100,
    suffix: "%",
    label: "Dedication",
    description: "Always committed",
  },
];

// ANIMATION VARIANTS
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// ANIMATED COUNTER
function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const count = useMotionValue(0);

  const rounded = useTransform(count, (latest) =>
    Math.round(latest)
  );

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, value, count]);

  return (
    <div ref={ref} className="flex items-center justify-center">
      <motion.span className="text-3xl font-extrabold tracking-tight text-cyan-600 dark:text-cyan-400 sm:text-4xl">
        {rounded}
      </motion.span>

      <span className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 sm:text-3xl">
        {suffix}
      </span>
    </div>
  );
}

// ANIMATED STATISTICS CARD
function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 45,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.2,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        scale: 1.04,
      }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-lg shadow-slate-200/50 backdrop-blur-md transition-all duration-500 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-cyan-400/10 dark:bg-[#101d30]/70 dark:shadow-black/10 sm:p-5"
    >
      {/* HOVER GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-blue-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* ANIMATED TOP BORDER */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay: index * 0.2 + 0.2,
        }}
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 to-blue-500"
      />

      <div className="relative z-10">
        <AnimatedCounter
          value={stat.value}
          suffix={stat.suffix}
        />

        <h3 className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white sm:text-sm">
          {stat.label}
        </h3>

        <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
          {stat.description}
        </p>
      </div>
    </motion.div>
  );
}

// MAIN ABOUT COMPONENT
export function About() {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    document.title = "About | Nard.Dev";
  }, []);

  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden bg-slate-50 px-5 py-24 text-slate-900 transition-colors duration-300 dark:bg-[#0b1120] dark:text-white sm:px-8 lg:px-16"
      >
        {/* BACKGROUND GRID */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-14 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/5 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-cyan-700 dark:text-cyan-400"
            >
              GET TO KNOW ME
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl lg:text-5xl"
            >
              About <span className="text-cyan-600 dark:text-cyan-400">Me</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </motion.div>

          {/* MAIN CONTENT */}
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            {/* LEFT CONTENT */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="order-2 lg:order-1"
            >
              <motion.p
                variants={fadeUp}
                className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-400"
              >
                WELCOME TO MY PORTFOLIO
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-4xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
              >
                I'm Ferdinard
                <br />
                <span className="bg-gradient-to-r from-cyan-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent dark:from-cyan-400 dark:via-blue-400 dark:to-cyan-300">
                  Nard.Dev
                </span>
              </motion.h1>

              <motion.div
                variants={fadeUp}
                className="relative mt-5 inline-block"
              >
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 sm:text-base">
                  Full-Stack Web Developer
                </h2>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    delay: 0.4,
                  }}
                  className="mt-2 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                />
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-xl text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base"
              >
                I'm Ferdinard, a passionate Full-Stack Web Developer
                focused on transforming ideas into beautiful,
                functional, and scalable digital experiences. I build
                modern web applications with clean code, intuitive
                interfaces, and powerful functionality.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-xl text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base"
              >
                I enjoy solving problems, learning new technologies,
                and creating digital solutions that make a meaningful
                impact.
              </motion.p>

              {/* SOCIAL LINKS - REACT ICONS */}
              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target={
                        social.name === "Email" ? undefined : "_blank"
                      }
                      rel={
                        social.name === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={social.name}
                      title={social.name}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: 0.7 + index * 0.12,
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.12,
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#0b1120] hover:shadow-lg hover:shadow-cyan-500/20 dark:border-cyan-400/20 dark:bg-[#101d30] dark:text-slate-300"
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </motion.div>

              {/* DIVIDER */}
              <motion.div
                variants={fadeUp}
                className="my-9 h-px w-full bg-gradient-to-r from-cyan-400/30 via-slate-300 to-transparent dark:via-slate-700"
              />

              {/* ANIMATED STATISTICS */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <StatCard
                    key={stat.label}
                    stat={stat}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>

            {/* RIGHT IMAGE - INTERACTIVE FLIP CARD */}
            <motion.div
              initial={{
                opacity: 0,
                x: 80,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              className="relative order-1 mx-auto w-full max-w-md lg:order-2"
            >
              {/* OUTER GLOW */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-transparent opacity-70 blur-2xl" />

              {/* FLIP CARD CONTAINER */}
              <div
                className="group relative h-[420px] cursor-pointer [perspective:1200px] sm:h-[500px]"
                onMouseEnter={() => setIsFlipped(true)}
                onMouseLeave={() => setIsFlipped(false)}
                onClick={() => setIsFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                aria-label="Flip portrait to read about my technology journey"
                aria-pressed={isFlipped}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setIsFlipped((prev) => !prev);
                  }
                }}
              >
                <motion.div
                  animate={{
                    rotateY: isFlipped ? 180 : 0,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: [0.45, 0, 0.2, 1],
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                  className="relative h-full w-full"
                >

                  {/* FRONT - YOUR IMAGE */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-[2rem] border border-cyan-400/30 bg-white p-2 shadow-2xl shadow-cyan-950/10 dark:bg-[#101d30] dark:shadow-cyan-950/30"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">

                      <img
                        src="/Images/Nard.png"
                        alt="Ferdinard - Full-Stack Web Developer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* IMAGE GRADIENT */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/95 via-[#07111f]/25 to-transparent" />

                      {/* HOVER INSTRUCTION */}
                      <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                        Hover to discover{" "}
                        <span className="text-cyan-400">↗</span>
                      </div>

                      {/* FLOATING CODE ICON */}
                      <motion.div
                        animate={{
                          y: [0, -12, 0],
                          rotate: [0, 5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0b1120]/80 text-cyan-400 shadow-lg shadow-cyan-500/10 backdrop-blur-md sm:h-14 sm:w-14"
                      >
                        <Code2 size={26} />
                      </motion.div>

                      {/* IMAGE CAPTION */}
                      <div className="absolute bottom-9 left-6 right-6 sm:bottom-8">
                        <p className="text-2xl font-extrabold tracking-wide text-white">
                          Nard<span className="text-cyan-400">.Dev</span>
                        </p>

                        <p className="mt-1 text-xs font-medium tracking-[0.2em] text-slate-200">
                          DESIGN. DEVELOP. DELIVER.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* BACK - TECHNOLOGY JOURNEY */}
                  <div
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-[2rem] border border-cyan-400/30 bg-white p-2 shadow-2xl shadow-cyan-950/10 dark:bg-[#101d30] dark:shadow-cyan-950/30"
                  >
                    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-100 via-white to-slate-200 px-6 py-6 text-center dark:from-[#0b1d32] dark:via-[#102b45] dark:to-[#07111f] sm:px-8">

                      {/* ANIMATED BACKGROUND GLOW */}
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.15, 0.3, 0.15],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400 blur-[90px]"
                      />

                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.1, 0.25, 0.1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500 blur-[90px]"
                      />

                      {/* BACK CONTENT */}
                      <div className="relative z-10 flex flex-col items-center">

                        <motion.div
                          initial={{
                            scale: 0,
                            rotate: -45,
                          }}
                          animate={{
                            scale: 1,
                            rotate: 0,
                          }}
                          transition={{
                            duration: 0.7,
                            type: "spring",
                          }}
                          className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-700 shadow-lg shadow-cyan-500/10 dark:text-cyan-400 sm:mb-4 sm:h-14 sm:w-14"
                        >
                          <Code2 size={26} />
                        </motion.div>

                        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-400">
                          MY TECH JOURNEY
                        </p>

                        <h2 className="text-xl font-extrabold leading-snug text-slate-900 dark:text-white sm:text-2xl">
                          Every line of code is a step towards{" "}
                          <span className="text-cyan-700 dark:text-cyan-400">
                            something greater.
                          </span>
                        </h2>

                        <div className="mx-auto my-3.5 h-[2px] w-14 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 sm:my-4" />

                        <p className="text-xs leading-6 text-slate-600 dark:text-slate-300 sm:text-sm sm:leading-7">
                          Technology has taught me that growth comes
                          from curiosity, patience, consistency, and
                          the courage to solve problems. Every
                          challenge is an opportunity to learn, build,
                          and become better.
                        </p>

                        <p className="mt-3.5 text-xs font-semibold italic text-cyan-700 dark:text-cyan-400 sm:mt-4 sm:text-sm">
                          "Learn. Build. Fail. Improve. Repeat."
                        </p>

                        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400 sm:mt-4 sm:text-xs">
                          NARD.DEV — THE JOURNEY CONTINUES
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* FLOATING PROFILE BADGE */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-4 z-20 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl shadow-slate-300/30 backdrop-blur-xl dark:border-cyan-400/20 dark:bg-[#101d30]/95 dark:shadow-black/30 sm:-left-8"
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-400" />
                </span>

                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Open for projects
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Let's build something great
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-cyan-600 dark:text-cyan-400"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <AboutWhoIAm />
      <ServicesSection />
      <OpportunitiesSection />
    </>
  );
}
