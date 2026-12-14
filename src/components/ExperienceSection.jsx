export default function ExperienceSection({ items }) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Education &amp; Experience
      </h2>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title} —{" "}
                <span className="font-normal text-indigo-600 dark:text-indigo-400">
                  {item.organization}
                </span>
              </h3>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.period}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}