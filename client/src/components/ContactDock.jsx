import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, X } from 'lucide-react';
import { company } from '../data/company.js';

const ACTIONS = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    Icon: MessageCircle,
    href: company.whatsappUrl,
    external: true,
  },
  { key: 'call', label: company.phoneDisplay, Icon: Phone, href: `tel:${company.phoneDial}` },
  { key: 'email', label: 'Email', Icon: Mail, href: company.mailtoUrl },
];

export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const [vibrate, setVibrate] = useState(false);
  const rootRef = useRef(null);

  // Close when tapping anywhere else, or on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Periodically draw attention to the contact button when it's closed —
  // a small, deliberate motion cue rather than constant animation.
  useEffect(() => {
    if (open) return;
    const interval = setInterval(() => {
      setVibrate(true);
      setTimeout(() => setVibrate(false), 500);
    }, 7000);
    return () => clearInterval(interval);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] md:bottom-7 md:right-7 z-50 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col items-end gap-2.5"
          >
            {ACTIONS.map(({ key, label, Icon, href, external }) => (
              <a
                key={key}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 bg-steel-900 dark:bg-steel-50 text-steel-25 dark:text-steel-900 pl-4 pr-3.5 h-12 md:h-11 shadow-lg active:scale-95 transition hover:bg-spark-600 dark:hover:bg-spark-400 dark:hover:text-steel-900 transition-colors"
              >
                <span className="text-[13px] font-medium whitespace-nowrap">{label}</span>
                <Icon size={16} strokeWidth={1.75} />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close contact options' : 'Open contact options'}
        aria-expanded={open}
        className={`h-14 w-14 grid place-items-center bg-spark-500 text-steel-950 shadow-xl hover:bg-spark-400 active:scale-90 transition ${
          vibrate && !open ? 'animate-vibrate' : ''
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}>
              <X size={22} strokeWidth={1.75} />
            </motion.span>
          ) : (
            <motion.span key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Phone size={22} strokeWidth={1.75} />
            </motion.span>
          )}
          
        </AnimatePresence>
        
      </button>
      
    </div>
  );
}
