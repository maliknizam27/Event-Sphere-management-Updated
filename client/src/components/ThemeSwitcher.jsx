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

  const isDark = theme === "dark";

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className={
        inline
          ? "inline-flex items-center rounded-full border border-emerald-950/15 dark:border-white/15 bg-emerald-100/70 dark:bg-[#1a1d1c] p-1 backdrop-blur-md"
          : "fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center rounded-full border border-emerald-950/15 dark:border-white/15 bg-white/85 dark:bg-[#1a1d1c]/90 p-1.5 shadow-xl backdrop-blur-xl transition-colors duration-300"
      }
    >
      {inline ? (
        /* Compact Horizontal Pill (Mobile & Navbar) */
        <div className="relative flex items-center">
          <div
            className={`absolute inset-y-0 w-1/2 rounded-full bg-emerald-600 dark:bg-[#525554] transition-transform duration-300 ease-out ${
              isDark ? "translate-x-0" : "translate-x-full"
            }`}
          />
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-label="Dark mode"
            className={`relative z-10 flex items-center gap-1 px-2.5 py-1 text-xs font-semibold transition-colors ${
              isDark ? "text-white" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Moon size={13} />
            <span>Dark</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Light mode"
            className={`relative z-10 flex items-center gap-1 px-2.5 py-1 text-xs font-semibold transition-colors ${
              !isDark ? "text-white" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Sun size={13} />
            <span>Light</span>
          </button>
        </div>
      ) : (
        /* Right-Center Vertical Pill Switcher */
        <div className="relative flex flex-col items-center">
          <div
            className={`pointer-events-none absolute inset-x-0 h-1/2 rounded-full bg-emerald-600 dark:bg-[#525554] shadow-md transition-transform duration-300 ease-out ${
              isDark ? "translate-y-0" : "translate-y-full"
            }`}
          />

          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-label="Switch to dark mode"
            className={`relative z-10 flex flex-col items-center justify-center gap-2 py-3.5 px-2.5 rounded-full transition-colors duration-300 ${
              isDark
                ? "text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <Moon size={17} strokeWidth={2.2} />
            <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-semibold tracking-wide">
              Dark
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Switch to light mode"
            className={`relative z-10 flex flex-col items-center justify-center gap-2 py-3.5 px-2.5 rounded-full transition-colors duration-300 ${
              !isDark
                ? "text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-semibold tracking-wide">
              Light
            </span>
            <Sun size={17} strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
