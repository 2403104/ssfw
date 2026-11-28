import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { thumbUrl, posterUrl } from '../lib/media.js';

export default function Lightbox({ state, onClose }) {
  const [index, setIndex] = useState(state?.index || 0);
  const [openedFor, setOpenedFor] = useState(state);

  // Reset the position *during render* whenever a different job is opened.
  // (Doing it in an effect left one render using the previous job's index,
  // which crashed when the new job had fewer files.)
  if (state !== openedFor) {
    setOpenedFor(state);
    setIndex(state?.index || 0);
  }

  useEffect(() => {
    if (!state) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % state.media.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + state.media.length) % state.media.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [state, onClose]);

  return (
    <AnimatePresence>
      {state && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] bg-steel-950/95 flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-5 md:px-8 h-16 shrink-0 text-steel-100">
            <div className="min-w-0">
              <h3 className="font-medium truncate">{state.title}</h3>
              <div className="flex items-center gap-1.5 text-[13px] text-steel-400">
                <MapPin size={13} className="text-spark-500 shrink-0" />
                <span className="truncate">{state.location}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close gallery"
              className="h-9 w-9 grid place-items-center border border-steel-700 hover:border-spark-500 hover:text-spark-500 shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 md:px-16 min-h-0">
            {state.media.length > 1 && (
              <button
                onClick={() => setIndex((i) => (i - 1 + state.media.length) % state.media.length)}
                aria-label="Previous"
                className="absolute left-2 md:left-6 h-10 w-10 grid place-items-center border border-steel-700 text-steel-200 hover:border-spark-500 hover:text-spark-500 bg-steel-950/60"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div className="max-h-full max-w-full">
              {state.media[index].type === 'video' ? (
                <video
                  src={state.media[index].url}
                  controls
                  autoPlay
                  className="max-h-[70vh] max-w-full"
                />
              ) : (
                <img
                  src={state.media[index].url}
                  alt={state.title}
                  className="max-h-[70vh] max-w-full object-contain"
                />
              )}
            </div>

            {state.media.length > 1 && (
              <button
                onClick={() => setIndex((i) => (i + 1) % state.media.length)}
                aria-label="Next"
                className="absolute right-2 md:right-6 h-10 w-10 grid place-items-center border border-steel-700 text-steel-200 hover:border-spark-500 hover:text-spark-500 bg-steel-950/60"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {state.media.length > 1 && (
            <div className="shrink-0 flex items-center gap-2 overflow-x-auto px-5 md:px-8 py-4">
              {state.media.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-14 w-14 shrink-0 overflow-hidden border-2 transition-colors ${
                    i === index ? 'border-spark-500' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  {m.type === 'video' && !posterUrl(m, 120) ? (
                    <video src={m.url} preload="metadata" className="h-full w-full object-cover" muted />
                  ) : (
                    <img
                      src={m.type === 'video' ? posterUrl(m, 120) : thumbUrl(m, 120)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}

          <div className="tick-label text-center pb-4 text-steel-500">
            {index + 1} / {state.media.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
