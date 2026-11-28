import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Moon, Sun, Phone, Mail, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { company } from '../data/company.js';

const NAV_LINKS = [
  { href: '#work', label: 'What we build' },
  { href: '#projects', label: 'Site log' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

function Logo() {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <a href="#top" className="flex items-center gap-3 shrink-0 group">
      {!imgFailed ? (
        <img
          src="/logo.png"
          alt={company.name}
          className="h-9 w-9 object-contain"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="h-9 w-9 grid place-items-center border border-steel-800 dark:border-steel-100 text-[13px] font-mono font-semibold">
          SS
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-semibold tracking-tight text-[15px] md:text-base">
          {company.name}
        </span>
        <span className="tick-label mt-0.5 hidden sm:block">EST. {company.founded}</span>
      </span>
    </a>
  );
}

function ContactIcons({ large }) {
  const size = large ? 'h-11 w-11' : 'h-8 w-8';
  return (
    <div className={`flex items-center ${large ? 'gap-2' : 'gap-1.5'}`}>
      <a
        href={`tel:${company.phoneDial}`}
        aria-label={`Call ${company.phoneDisplay}`}
        title={company.phoneDisplay}
        className={`${size} grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 active:scale-90 transition`}
      >
        <Phone size={15} strokeWidth={1.75} />
      </a>
      <a
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Message on WhatsApp"
        title="WhatsApp"
        className={`${size} grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 active:scale-90 transition`}
      >
        <MessageCircle size={15} strokeWidth={1.75} />
      </a>
      <a
        href={company.mailtoUrl}
        aria-label={`Email ${company.email}`}
        title={company.email}
        className={`${size} grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 active:scale-90 transition`}
      >
        <Mail size={15} strokeWidth={1.75} />
      </a>
    </div>
  );
}

export default function Navbar({ onUploadClick }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  // Mobile menu: close on Escape, on tapping outside, or if the screen grows to desktop.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    const onPointer = (e) => !headerRef.current?.contains(e.target) && setMobileOpen(false);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      mq.removeEventListener('change', onMq);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      id="top"
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-steel-25/90 dark:bg-steel-950/90 backdrop-blur border-steel-200 dark:border-steel-700'
          : 'bg-steel-25/60 dark:bg-steel-950/60 backdrop-blur border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-3 sm:gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8 font-mono text-[13px] text-steel-500 dark:text-steel-300">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-spark-500 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onUploadClick}
            className="hidden sm:inline-flex items-center gap-2 border border-steel-800 dark:border-steel-100 px-3.5 h-8 text-[13px] font-medium hover:bg-steel-800 hover:text-steel-25 dark:hover:bg-steel-100 dark:hover:text-steel-900 transition-colors"
          >
            Log a job
          </button>

          <div className="hidden md:block">
            <ContactIcons />
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            title="Toggle theme"
            className="h-10 w-10 sm:h-8 sm:w-8 grid place-items-center border border-steel-200 dark:border-steel-700 hover:border-spark-500 hover:text-spark-500 active:scale-90 transition"
          >
            {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="lg:hidden h-10 w-10 sm:h-8 sm:w-8 grid place-items-center border border-steel-200 dark:border-steel-700 active:scale-90 transition"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-steel-200 dark:border-steel-700 bg-steel-25 dark:bg-steel-950"
          >
            <nav className="px-4 sm:px-6 pt-2 pb-5 flex flex-col">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-[15px] text-steel-700 dark:text-steel-200 py-3.5 border-b border-steel-200/70 dark:border-steel-800 active:text-spark-500 active:bg-steel-50 dark:active:bg-steel-900 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex items-center justify-between gap-3 pt-4">
                <ContactIcons large />
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onUploadClick();
                  }}
                  className="bg-steel-900 dark:bg-steel-50 text-steel-25 dark:text-steel-900 px-4 h-11 text-sm font-medium active:scale-95 transition"
                >
                  Log a job
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
