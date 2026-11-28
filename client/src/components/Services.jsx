import { company } from '../data/company.js';

export default function Services() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 md:px-10">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-steel-200 dark:bg-steel-700 border border-steel-200 dark:border-steel-700">
        {company.services.map((s, i) => (
          <div
            key={s.title}
            className="group bg-steel-25 dark:bg-steel-950 p-6 md:p-7 hover:bg-steel-50 dark:hover:bg-steel-900 transition-colors"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-medium text-steel-900 dark:text-steel-50">{s.title}</h3>
              <span className="tick-label">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p className="mt-2.5 text-[14px] leading-relaxed text-steel-500 dark:text-steel-400 max-w-[38ch]">
              {s.copy}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
