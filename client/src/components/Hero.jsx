import { motion } from 'framer-motion';
import { ArrowDown, UploadCloud } from 'lucide-react';
import { company } from '../data/company.js';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function TrussIllustration() {
  // A steel-truss line drawing with dimension ticks — the hero visual is
  // drawn from the subject matter itself, not a generic gradient blob.
  return (
    <svg
      viewBox="0 0 520 300"
      className="w-full max-w-[520px] h-auto text-steel-400 dark:text-steel-500"
      fill="none"
      aria-hidden="true"
    >
      <line x1="20" y1="240" x2="500" y2="240" stroke="currentColor" strokeWidth="1.5" />
      {[20, 100, 180, 260, 340, 420, 500].map((x) => (
        <line key={x} x1={x} y1="235" x2={x} y2="245" stroke="currentColor" strokeWidth="1" />
      ))}
      <polyline
        points="20,240 100,140 180,240 260,140 340,240 420,140 500,240"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <polyline
        points="20,240 260,140 500,240"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      {[
        [20, 240], [100, 140], [180, 240], [260, 140], [340, 240], [420, 140], [500, 240],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="currentColor" />
      ))}
      <motion.circle
        cx="260"
        cy="140"
        r="5"
        fill="#B8763C"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <text x="20" y="264" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" opacity="0.6">
        SPAN 480
      </text>
      <text x="410" y="120" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" opacity="0.6">
        RIDGE
      </text>
    </svg>
  );
}

export default function Hero({ onUploadClick, projectCount }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-light dark:bg-blueprint-dark bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-6xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-16 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
      >
        <div>
          <motion.p variants={item} className="tick-label mb-5">
            {company.address.line2.split(',').slice(-2).join(',').trim()} · SITE LOG LIVE
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[2.15rem] leading-[1.12] sm:text-5xl sm:leading-[1.08] md:text-[3.4rem] md:leading-[1.06] font-semibold tracking-tight text-steel-900 dark:text-steel-50"
          >
            {company.tagline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-steel-500 dark:text-steel-300 text-[15px] md:text-base max-w-[46ch] leading-relaxed"
          >
            {company.subTagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={onUploadClick}
              className="inline-flex items-center gap-2 bg-steel-900 dark:bg-steel-50 text-steel-25 dark:text-steel-900 px-5 h-11 text-sm font-medium hover:bg-spark-600 dark:hover:bg-spark-400 dark:hover:text-steel-900 active:scale-[0.97] transition"
            >
              <UploadCloud size={16} strokeWidth={1.75} />
              Log a job from site
            </button>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-steel-300 dark:border-steel-600 px-5 h-11 text-sm font-medium hover:border-spark-500 hover:text-spark-500 active:scale-[0.97] transition"
            >
              View the site log
              <ArrowDown size={15} strokeWidth={1.75} />
            </a>
          </motion.div>

          
        </div>

        <motion.div
          variants={item}
          className="hidden md:flex justify-center border-l border-steel-200 dark:border-steel-700 pl-8"
        >
          <TrussIllustration />
        </motion.div>
      </motion.div>
      
    </section>
  );
}
