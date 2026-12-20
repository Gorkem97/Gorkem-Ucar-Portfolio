import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { contentEn } from './data/portfolioData';
import { contentIt } from './data/portfolioData.it';
import { SiteContent } from './types';

export type Lang = 'en' | 'it';

/** Interface text. Project and CV content lives in src/data/. */
const ui = {
  en: {
    metaTitle: 'Görkem Uçar · Unity & Software Developer',
    metaDescription:
      'Görkem Uçar: Unity & C# developer and Computer Engineering student at Politecnico di Torino. Projects include CookLab (3D kitchen planner), an Erasmus+ VR app and a published educational game.',
    nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', cv: 'CV', menu: 'Menu', language: 'Language' },
    hero: {
      badge: 'Open to internships & part-time roles · Turin',
      badgeShort: 'Open to internships · Turin',
      role: 'Unity & Software Developer',
      pitchBefore: "I build games and interactive 3D software in Unity & C#. Right now I'm developing ",
      pitchAfter: ', a 3D kitchen planner for Turnike, an industrial kitchen equipment company. Third-year Computer Engineering student at Politecnico di Torino.',
      seeWork: 'See my work',
      downloadCv: 'Download CV',
      copyEmail: 'Copy email address',
      degree: 'B.Sc. Computer Engineering · 2027',
      photoAlt: 'Portrait of Görkem Uçar',
    },
    work: {
      title: 'Selected work',
      featuredCta: 'Architecture & details',
      demoCta: 'Try the live demo',
      demoNote: 'Runs in your browser · best on desktop',
      details: 'Details',
      role: 'Role',
      screenshotAlt: 'CookLab: 3D view of an L-shaped industrial kitchen with counters, cooking line, fridge and shelving',
    },
    modal: {
      myRole: 'My role',
      overview: 'Overview',
      features: 'Key features',
      engineering: 'Engineering & architecture',
      tech: 'Technologies',
      play: 'Play on itch.io',
      demo: 'Try the live demo',
      repo: 'View repository',
      close: 'Close',
    },
    experience: {
      title: 'Experience & education',
      experience: 'Experience',
      education: 'Education',
      awards: 'Awards & certifications',
      skills: 'Skills',
    },
    contact: {
      title: 'Get in touch',
      text: 'Open to internships and part-time roles in game or software development, in Turin or remote. Email is the fastest way to reach me.',
      copy: 'Copy',
      copied: 'Copied',
      cv: 'CV (PDF)',
    },
    video: {
      play: (name: string) => `Play ${name} preview`,
      pause: (name: string) => `Pause ${name} preview`,
      alt: (name: string) => `${name}: gameplay preview`,
    },
  },
  it: {
    metaTitle: 'Görkem Uçar · Sviluppatore Unity e software',
    metaDescription:
      'Görkem Uçar: sviluppatore Unity e C#, studente di Ingegneria Informatica al Politecnico di Torino. Tra i progetti: CookLab (configuratore 3D di cucine), un’app VR Erasmus+ e un gioco educativo pubblicato.',
    nav: { work: 'Progetti', experience: 'Esperienze', skills: 'Competenze', contact: 'Contatti', cv: 'CV', menu: 'Menu', language: 'Lingua' },
    hero: {
      badge: 'Disponibile per tirocini e part-time · Torino',
      badgeShort: 'Disponibile per tirocini · Torino',
      role: 'Sviluppatore Unity e software',
      pitchBefore: 'Sviluppo giochi e software 3D interattivo in Unity e C#. In questo momento lavoro a ',
      pitchAfter: ', un configuratore 3D di cucine per Turnike, un’azienda di attrezzature per cucine industriali. Sono al terzo anno di Ingegneria Informatica al Politecnico di Torino.',
      seeWork: 'Guarda i progetti',
      downloadCv: 'Scarica il CV (EN)',
      copyEmail: 'Copia l’indirizzo email',
      degree: 'Ingegneria Informatica · 2027',
      photoAlt: 'Ritratto di Görkem Uçar',
    },
    work: {
      title: 'Progetti',
      featuredCta: 'Architettura e dettagli',
      demoCta: 'Prova la demo dal vivo',
      demoNote: 'Funziona nel browser · meglio da desktop',
      details: 'Dettagli',
      role: 'Ruolo',
      screenshotAlt: 'CookLab: vista 3D di una cucina industriale a L con banconi, linea di cottura, frigorifero e scaffalature',
    },
    modal: {
      myRole: 'Il mio ruolo',
      overview: 'Panoramica',
      features: 'Funzionalità principali',
      engineering: 'Ingegneria e architettura',
      tech: 'Tecnologie',
      play: 'Gioca su itch.io',
      demo: 'Prova la demo dal vivo',
      repo: 'Vedi il repository',
      close: 'Chiudi',
    },
    experience: {
      title: 'Esperienze e formazione',
      experience: 'Esperienze',
      education: 'Formazione',
      awards: 'Premi e certificazioni',
      skills: 'Competenze',
    },
    contact: {
      title: 'Contatti',
      text: 'Sono disponibile per tirocini e collaborazioni part-time nello sviluppo di giochi o software, a Torino o da remoto. L’email è il modo più veloce per contattarmi.',
      copy: 'Copia',
      copied: 'Copiato',
      cv: 'CV (PDF, in inglese)',
    },
    video: {
      play: (name: string) => `Riproduci l’anteprima di ${name}`,
      pause: (name: string) => `Metti in pausa l’anteprima di ${name}`,
      alt: (name: string) => `${name}: anteprima di gioco`,
    },
  },
};

export type UiText = (typeof ui)['en'];

const mergeById = <T extends { id: string }>(base: T[], over: Record<string, Partial<Omit<T, 'id'>>>): T[] =>
  base.map((item) => ({ ...item, ...(over[item.id] ?? {}) }));

const contentFor = (lang: Lang): SiteContent =>
  lang === 'en'
    ? contentEn
    : {
        personalInfo: { ...contentEn.personalInfo, ...contentIt.personalInfo },
        highlights: contentIt.highlights,
        projects: mergeById(contentEn.projects, contentIt.projects),
        timeline: mergeById(contentEn.timeline, contentIt.timeline),
        recognitions: mergeById(contentEn.recognitions, contentIt.recognitions),
        skills: mergeById(contentEn.skills, contentIt.skills),
      };

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'it';

/** ?lang= wins (shareable links), then the visitor's last choice, then the browser language. */
const initialLang = (): Lang => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLang(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch {
    /* storage can be unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('it') ? 'it' : 'en';
};

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UiText;
  content: SiteContent;
}

const LangContext = createContext<LangState | null>(null);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    const t = ui[lang];
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
    try {
      window.localStorage.setItem('lang', lang);
      const url = new URL(window.location.href);
      if (lang === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    } catch {
      /* sandboxed frames may refuse storage or history */
    }
  }, [lang]);

  const value = useMemo<LangState>(
    () => ({ lang, setLang, t: ui[lang], content: contentFor(lang) }),
    [lang],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = (): LangState => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
};
