export default function SkillsSection({ skills }) {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Skills</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Technologies and tools used across coursework and personal builds.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {skill.category}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Level: {skill.level}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}