import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { CV_URL } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';
import { Lang, useLang } from '../i18n';

const SECTIONS = ['works', 'experience', 'skills', 'contact'] as const;

const LangSwitch: React.FC = () => {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center rounded-full border border-line bg-card p-0.5 text-xs font-bold">
      {(['en', 'it'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1.5 rounded-full uppercase cursor-pointer transition-colors ${
            lang === l ? 'bg-ink text-white' : 'text-mute hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export const Navbar: React.FC = () => {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Highlight the section that crosses a line just below the navbar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-90px 0px -70% 0px' },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const links = SECTIONS.map((id) => ({ id, label: t.nav[id === 'works' ? 'work' : id] }));
  const cvHref = getAssetUrl(CV_URL);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled || open ? 'bg-paper/95 backdrop-blur border-b border-line' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 font-extrabold text-ink text-lg [font-stretch:112%]">
          <span className="w-2.5 h-2.5 bg-accent" aria-hidden="true" />
          Görkem Uçar
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? 'true' : undefined}
              className={`transition-colors ${active === l.id ? 'text-accent-ink' : 'text-ink-2 hover:text-ink'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LangSwitch />
          <a
            href={cvHref}
            target="_blank"
            rel="noopener"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-sm font-bold hover:bg-accent transition-colors"
          >
            <FileText className="w-4 h-4" /> {t.nav.cv}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t.nav.menu}
            className="md:hidden p-2 -mr-2 rounded-full text-ink hover:bg-line/60 cursor-pointer"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-line px-5 pb-5 pt-2 flex flex-col">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="py-3 text-base font-semibold text-ink border-b border-line">
              {l.label}
            </a>
          ))}
          <a
            href={cvHref}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-ink text-white font-bold"
          >
            <FileText className="w-4 h-4" /> {t.nav.cv} (PDF)
          </a>
        </nav>
      )}
    </header>
  );
};
