import { useEffect, useState } from 'react';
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

function ContactIcons({ compact }) {
  return (
    <div className={`flex items-center ${compact ? 'gap-1' : 'gap-1.5'}`}>
      <a
        href={`tel:${company.phoneDial}`}
        aria-label={`Call ${company.phoneDisplay}`}
        title={company.phoneDisplay}
        className="h-8 w-8 grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 transition-colors"
      >
        <Phone size={15} strokeWidth={1.75} />
      </a>
      <a
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Message on WhatsApp"
        title="WhatsApp"
        className="h-8 w-8 grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 transition-colors"
      >
        <MessageCircle size={15} strokeWidth={1.75} />
      </a>
      <a
        href={company.mailtoUrl}
        aria-label={`Email ${company.email}`}
        title={company.email}
        className="h-8 w-8 grid place-items-center border border-steel-200 dark:border-steel-700 text-steel-600 dark:text-steel-300 hover:border-spark-500 hover:text-spark-500 transition-colors"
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-steel-25/90 dark:bg-steel-950/90 backdrop-blur border-steel-200 dark:border-steel-700'
          : 'bg-steel-25/60 dark:bg-steel-950/60 backdrop-blur border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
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
            className="h-8 w-8 grid place-items-center border border-steel-200 dark:border-steel-700 hover:border-spark-500 hover:text-spark-500 transition-colors"
          >
            {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden h-8 w-8 grid place-items-center border border-steel-200 dark:border-steel-700"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-steel-200 dark:border-steel-700 bg-steel-25 dark:bg-steel-950 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-sm text-steel-600 dark:text-steel-300"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-2">
            <ContactIcons />
            <button
              onClick={() => {
                setMobileOpen(false);
                onUploadClick();
              }}
              className="border border-steel-800 dark:border-steel-100 px-3.5 h-8 text-[13px] font-medium"
            >
              Log a job
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
