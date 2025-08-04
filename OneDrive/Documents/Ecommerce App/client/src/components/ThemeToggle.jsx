import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react"; // optional icons, install lucide-react if needed

export default function ThemeToggle() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 p-2 border rounded-xl transition duration-300 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
