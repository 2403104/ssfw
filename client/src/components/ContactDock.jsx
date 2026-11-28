import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, X } from 'lucide-react';
import { company } from '../data/company.js';
import FirmBanner from './FirmBanner.jsx';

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
    <div id="contact" className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex flex-col items-end gap-3">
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
                className="flex items-center gap-2.5 bg-steel-900 dark:bg-steel-50 text-steel-25 dark:text-steel-900 pl-4 pr-3.5 h-11 shadow-lg hover:bg-spark-600 dark:hover:bg-spark-400 dark:hover:text-steel-900 transition-colors"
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
        className={`h-14 w-14 grid place-items-center bg-spark-500 text-steel-950 shadow-xl hover:bg-spark-400 transition-colors ${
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
