export default function Navbar({ darkMode, onToggleDark, profile }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          {profile.name}
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          <a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Skills
          </a>
          <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Projects
          </a>
          <a href="#experience" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Experience
          </a>
          <a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleDark}
          aria-label="Toggle dark mode"
          className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}