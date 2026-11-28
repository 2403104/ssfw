import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Play, Expand, Clock } from 'lucide-react';
import { thumbUrl, posterUrl, mediaSummary } from '../lib/media.js';

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} mo ago`;
  const years = Math.floor(months / 12);
  return `${years} yr ago`;
}

// Every card uses the same 4-column grid, so a tile is always the same size
// whether the job has 1 photo or 12.
const COLUMNS = 4;

function Tile({ item, label, moreCount, onClick }) {
  const isVideo = item.type === 'video';
  const src = isVideo ? posterUrl(item) : thumbUrl(item);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group/tile relative aspect-square overflow-hidden rounded-md bg-steel-100 dark:bg-steel-800 transition-transform duration-150 active:scale-[0.95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-spark-500"
    >
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/tile:scale-[1.07]"
        />
      ) : (
        // Non-Cloudinary video: let the browser fetch just enough for a frame.
        <video
          src={item.url}
          preload="metadata"
          muted
          playsInline
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/tile:scale-[1.07]"
        />
      )}

      {/* Soft shade on hover so the icon reads on bright photos */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300" />

      {isVideo && !moreCount && (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="h-9 w-9 grid place-items-center rounded-full bg-black/55 ring-1 ring-white/40 backdrop-blur-sm transition-transform duration-300 group-hover/tile:scale-110">
            <Play size={14} className="text-white translate-x-px" fill="currentColor" strokeWidth={0} />
          </span>
        </span>
      )}

      {!moreCount && (
        <Expand
          size={14}
          strokeWidth={2}
          className="pointer-events-none absolute bottom-1.5 right-1.5 text-white opacity-0 translate-y-1 group-hover/tile:opacity-100 group-hover/tile:translate-y-0 transition-all duration-300"
        />
      )}

      {moreCount > 0 && (
        <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/55 group-hover/tile:bg-black/70 transition-colors duration-300">
          <span className="text-white text-lg font-semibold leading-none">+{moreCount}</span>
          <span className="mt-1 font-mono text-[10px] tracking-wider text-white/75">MORE</span>
        </span>
      )}
    </button>
  );
}

export default function ProjectCard({ project, index = 0, onOpen }) {
  const reduceMotion = useReducedMotion();
  const media = project.media || [];
  const visible = media.slice(0, COLUMNS);
  const remaining = media.length - visible.length;
  const workName = project.title?.trim() || 'Fabrication Work';

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : (index % 2) * 0.07 }}
      className="group/card flex flex-col bg-white dark:bg-steel-900 border border-steel-200 dark:border-steel-700 rounded-lg overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-spark-500/60 hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.8)]"
    >
      <header className="px-4 pt-3.5 pb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-[15px] leading-snug text-steel-900 dark:text-steel-50 truncate group-hover/card:text-spark-600 dark:group-hover/card:text-spark-400 transition-colors">
            {workName}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-steel-500 dark:text-steel-400 min-w-0">
            <Clock size={12} strokeWidth={2} className="shrink-0 text-steel-400" />
            <span className="shrink-0">{timeAgo(project.createdAt)}</span>
            <span className="opacity-40">·</span>
            <MapPin size={12} strokeWidth={2} className="shrink-0 text-spark-500" />
            <span className="truncate">{project.location}</span>
          </div>
        </div>
        {media.length > 0 && (
          <span className="shrink-0 mt-0.5 font-mono text-[10.5px] text-steel-500 dark:text-steel-400 border border-steel-200 dark:border-steel-700 rounded px-1.5 py-0.5 whitespace-nowrap">
            {mediaSummary(media)}
          </span>
        )}
      </header>

      {project.description && (
        <p className="px-4 -mt-1 pb-3 text-[13px] leading-relaxed text-steel-500 dark:text-steel-400 line-clamp-2">
          {project.description}
        </p>
      )}

      {visible.length > 0 && (
        <div className="mt-auto grid grid-cols-4 gap-1 p-1">
          {visible.map((item, i) => {
            const isLast = i === visible.length - 1;
            const moreCount = isLast && remaining > 0 ? remaining : 0;
            return (
              <Tile
                key={item.publicId ? `${item.publicId}-${i}` : i}
                item={item}
                moreCount={moreCount}
                label={
                  moreCount
                    ? `Open gallery for ${workName} (${media.length} files)`
                    : `Open ${item.type === 'video' ? 'video' : 'photo'} ${i + 1} of ${media.length} — ${workName}`
                }
                onClick={() => onOpen(project, i)}
              />
            );
          })}
        </div>
      )}
    </motion.article>
  );
}
