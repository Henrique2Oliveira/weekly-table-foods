"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react"; // Lucide icons for the button

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string | null>("null");

  useEffect(() => {
    // Check stored theme or default to system preference
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    } else {
      // Default to light theme
      setTheme("light");
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark"); // Ensure light mode for new users
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="dark-theme-button"
      className="p-2 rounded-lg transition-all bg-gray-200 dark:bg-gray-800 max-h-12 hover:cursor-pointer"
    >
      {theme === "dark" ? <Sun className="sm:w-6 sm:h-6 h-5 w-5" /> : <Moon className="sm:w-6 sm:h-6 h-5 w-5" />}
    </button>
  );
}
