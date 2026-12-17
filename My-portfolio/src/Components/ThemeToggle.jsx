
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode((prev) => !prev)}
      aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
      className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 transition-all duration-300 hover:scale-105 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-400"
    >
      {darkMode ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
}
