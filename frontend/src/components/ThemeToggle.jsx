export default function ThemeToggle({ theme, onChange }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => onChange(theme === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <span>{theme === "dark" ? "☀" : "☾"}</span>
      <span>{theme === "dark" ? "Light theme" : "Dark theme"}</span>
    </button>
  );
}