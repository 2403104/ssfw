import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { thumbUrl, posterUrl } from '../lib/media.js';

// Touch gestures: swipe left/right to browse, swipe down to close.
const SWIPE_DISTANCE = 70; // px
const SWIPE_VELOCITY = 450; // px/s — a quick flick counts even if short
const CLOSE_DISTANCE = 110; // px

const slide = {
  enter: (dir) => ({ x: dir * 80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir * -80, opacity: 0 }),
};

export default function Lightbox({ state, onClose }) {
  const reduceMotion = useReducedMotion();
  // [index, direction] — direction drives which way the slide animates.
  const [[index, direction], setPosition] = useState([state?.index || 0, 0]);
  const [openedFor, setOpenedFor] = useState(state);
  const stripRef = useRef(null);

  // Reset the position *during render* whenever a different job is opened.
  // (Doing it in an effect left one render using the previous job's index,
  // which crashed when the new job had fewer files.)
  if (state !== openedFor) {
    setOpenedFor(state);
    setPosition([state?.index || 0, 0]);
  }

  const count = state?.media.length || 0;
  const go = useCallback(
    (step) => setPosition(([i]) => [(i + step + count) % count, step]),
    [count]
  );

  useEffect(() => {
    if (!state) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [state, onClose, go]);

  // Warm up the neighbouring photos so swiping feels instant.
  useEffect(() => {
    if (!state || count < 2) return;
    [index + 1, index - 1 + count].forEach((i) => {
      const m = state.media[i % count];
      if (m.type === 'image') new Image().src = m.url;
    });
  }, [state, index, count]);

  // Keep the active thumbnail visible in the strip.
  useEffect(() => {
    stripRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  }, [index, reduceMotion]);

  const onDragEnd = (_, { offset, velocity }) => {
    if (offset.y > CLOSE_DISTANCE && Math.abs(offset.y) > Math.abs(offset.x)) return onClose();
    if (count < 2) return;
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) go(1);
    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) go(-1);
  };

  const current = state?.media[index];
  const isVideo = current?.type === 'video';

  return (
    <AnimatePresence>
      {state && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] bg-steel-950/95 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          role="dialog"
          aria-modal="true"
          aria-label={`${state.title} — gallery`}
        >
          <div className="flex items-center justify-between gap-3 px-4 md:px-8 h-16 shrink-0 text-steel-100">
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
              className="h-11 w-11 md:h-9 md:w-9 grid place-items-center border border-steel-700 hover:border-spark-500 hover:text-spark-500 active:scale-95 transition shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden px-2 md:px-16">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                variants={reduceMotion ? undefined : slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                // Videos keep their own touch controls (scrubbing), so no swipe on them.
                drag={!isVideo}
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.65}
                onDragEnd={onDragEnd}
                className={`max-h-full max-w-full flex items-center justify-center ${isVideo ? '' : 'cursor-grab active:cursor-grabbing'}`}
              >
                {isVideo ? (
                  <video
                    src={current.url}
                    poster={posterUrl(current, 1200) || undefined}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[72vh] max-w-full"
                  />
                ) : (
                  <img
                    src={current.url}
                    alt={`${state.title} — photo ${index + 1} of ${count}`}
                    draggable={false}
                    className="max-h-[72vh] max-w-full object-contain select-none"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous"
                  className="absolute left-2 md:left-6 h-11 w-11 md:h-10 md:w-10 grid place-items-center rounded-full md:rounded-none border border-steel-700 text-steel-200 hover:border-spark-500 hover:text-spark-500 bg-steel-950/60 backdrop-blur-sm active:scale-90 transition"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next"
                  className="absolute right-2 md:right-6 h-11 w-11 md:h-10 md:w-10 grid place-items-center rounded-full md:rounded-none border border-steel-700 text-steel-200 hover:border-spark-500 hover:text-spark-500 bg-steel-950/60 backdrop-blur-sm active:scale-90 transition"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <div ref={stripRef} className="shrink-0 flex items-center gap-2 overflow-x-auto px-4 md:px-8 py-3 [scrollbar-width:none]">
              {state.media.map((m, i) => (
                <button
                  key={i}
                  data-active={i === index}
                  onClick={() => setPosition(([cur]) => [i, i > cur ? 1 : -1])}
                  aria-label={`Show ${m.type} ${i + 1}`}
                  aria-current={i === index}
                  className={`h-14 w-14 shrink-0 overflow-hidden border-2 transition active:scale-95 ${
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
            {index + 1} / {count}
            {!isVideo && (
              <span className="hidden [@media(hover:none)]:inline">
                {count > 1 ? ' · swipe to browse' : ''} · swipe down to close
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
