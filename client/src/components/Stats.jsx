import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useCountUp } from '../hooks/useCountUp.js';
import { company } from '../data/company.js';

function StatItem({ label, value, suffix }) {
  const count = useCountUp(value, { start: true });
  return (
    <div className="border-t border-steel-200 dark:border-steel-700 pt-4">
      <div className="font-mono text-3xl md:text-4xl text-steel-900 dark:text-steel-50 tabular-nums">
        {count}
        <span className="text-spark-500">{suffix}</span>
      </div>
      <div className="mt-1.5 text-[13px] text-steel-500 dark:text-steel-400">{label}</div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="max-w-6xl mx-auto px-6 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
        {inView &&
          company.stats.map((s) => <StatItem key={s.label} {...s} />)}
        {!inView &&
          company.stats.map((s) => (
            <div key={s.label} className="border-t border-steel-200 dark:border-steel-700 pt-4">
              <div className="font-mono text-3xl md:text-4xl text-steel-900 dark:text-steel-50">0{s.suffix}</div>
              <div className="mt-1.5 text-[13px] text-steel-500 dark:text-steel-400">{s.label}</div>
            </div>
          ))}
      </div>
    </section>
  );
}
