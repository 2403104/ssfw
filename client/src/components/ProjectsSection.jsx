import { PlusCircle } from 'lucide-react';
import ProjectCard from './ProjectCard.jsx';

function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white dark:bg-steel-900 border border-steel-200 dark:border-steel-700 rounded-lg overflow-hidden animate-pulse">
      <div className="px-4 pt-4 pb-3.5 space-y-2">
        <div className="h-3.5 w-2/5 rounded bg-steel-100 dark:bg-steel-800" />
        <div className="h-3 w-3/5 rounded bg-steel-100 dark:bg-steel-800" />
      </div>
      <div className="grid grid-cols-4 gap-1 p-1">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="aspect-square rounded-md bg-steel-100 dark:bg-steel-800" />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects, loadState, onOpenLightbox, onUploadClick }) {
  const showSkeleton = loadState === 'loading' && projects.length === 0;

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 md:px-10 scroll-mt-20">
      {loadState === 'offline' && (
        <p className="tick-label mb-4">
          Couldn&apos;t reach the server — the site log will appear once the API is running (see README).
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-4 md:gap-5">
        {showSkeleton && Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} />)}

        {projects.map((p, i) => (
          <ProjectCard key={p._id} project={p} index={i} onOpen={onOpenLightbox} />
        ))}

        <button
          onClick={onUploadClick}
          className="md:col-span-2 group corner-brackets flex items-center justify-center gap-2.5 rounded-lg border border-dashed border-steel-300 dark:border-steel-600 hover:border-spark-500 hover:bg-spark-500/[0.04] text-steel-500 dark:text-steel-400 hover:text-spark-500 py-8 active:scale-[0.99] transition"
        >
          <PlusCircle size={18} strokeWidth={1.75} className="transition-transform duration-300 group-hover:rotate-90" />
          <span className="text-sm font-medium">
            {projects.length === 0 && !showSkeleton ? 'Log the first completed job' : 'Add a completed job to the log'}
          </span>
        </button>
      </div>
    </section>
  );
}
