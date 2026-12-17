
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import { AnimatePresence } from "framer-motion";

import "./App.css";

import { PageLoader } from "./Components/PageLoader/PageLoader";
import { Hero } from "./Components/Hero";
import { Layout } from "./Components/Layout/Layout";
import { About } from "./Components/About/About";
import { SkillsHero } from "./Components/Skills/Skills";
import { LetsConnect } from "./Components/Contact/LetsConnect";
import { Projects } from "./Components/Projects/Projects";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    // Apply saved theme globally
    document.documentElement.classList.toggle(
      "dark",
      savedTheme !== "light"
    );

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <PageLoader key="page-loader" />}
      </AnimatePresence>

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<SkillsHero />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<LetsConnect />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
