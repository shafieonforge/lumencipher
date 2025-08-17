export default function ThemeToggle() {
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => (window as any).toggleTheme?.()}
      className="rounded-2xl px-3 py-2 border"
    >
      Toggle theme
    </button>
  );
}
