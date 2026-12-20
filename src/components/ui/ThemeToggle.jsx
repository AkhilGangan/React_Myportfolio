import { LuMoon, LuSun } from "react-icons/lu";
import useTheme from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-surface text-muted transition hover:border-accent hover:text-accent-ink"
    >
      <LuSun
        size={18}
        aria-hidden="true"
        className={`absolute transition duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
      />
      <LuMoon
        size={18}
        aria-hidden="true"
        className={`absolute transition duration-500 ${isDark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      />
    </button>
  );
}
