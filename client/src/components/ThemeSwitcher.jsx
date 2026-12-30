import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeSwitcher = ({ inline = false }) => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={
        inline
          ? "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/15 dark:border-[#363532] bg-zinc-100/80 dark:bg-[#262624] text-zinc-800 dark:text-[#ecebe4]"
          : "fixed bottom-5 right-5 z-50 hidden md:inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 dark:border-[#363532] bg-white/90 dark:bg-[#262624]/95 text-zinc-800 dark:text-[#ecebe4] shadow-lg backdrop-blur-md"
      }
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeSwitcher;
