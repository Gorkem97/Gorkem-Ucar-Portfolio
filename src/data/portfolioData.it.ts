import { Highlight, PersonalInfo, Project, RecognitionItem, SkillCategory, TimelineItem } from '../types';

// Italian overrides for contentEn, matched by id. Anything missing falls back to English.
// Keep facts identical to the English version; only the wording changes.

type Overrides<T extends { id: string }> = Record<string, Partial<Omit<T, 'id'>>>;

export const contentIt: {
  personalInfo: Partial<PersonalInfo>;
  highlights: Highlight[];
  projects: Overrides<Project>;
  timeline: Overrides<TimelineItem>;
  recognitions: Overrides<RecognitionItem>;
  skills: Overrides<SkillCategory>;
} = {
  personalInfo: {
    location: 'Torino, Italia',
  },

  highlights: [
    { value: 'CookLab', label: 'Progetto per un cliente in Unity 6, in sviluppo', href: '#works' },
    { value: 'Erasmus+', label: 'App VR finanziata dall’UE, team di 2 sviluppatori', href: '#works' },
    { value: 'Google Play', label: 'Gioco educativo pubblicato', href: '#works' },
    { value: '30/30', label: 'Algoritmi e Strutture Dati, PoliTo', href: '#experience' },
  ],

  projects: {
    cooklab: {
      categoryLabel: 'Configuratore 3D di cucine industriali · progetto per un cliente',
      subtitle: 'Un configuratore multipiattaforma (WebGL e desktop) per progettare cucine professionali in 2D e 3D',
      longDescription:
        'CookLab permette di disegnare una cucina, arredarla da un catalogo di attrezzature ed esportare il risultato per la produzione. Le pareti sono mesh generate proceduralmente, con angoli a quartabuono, porte, finestre e pilastri; la camera passa da una pianta 2D a una vista 3D orbitale su una griglia dinamica. Le attrezzature seguono regole di montaggio (pavimento, parete, piano di lavoro, soffitto) con controllo delle collisioni e uno smart snapping in stile Figma. Il codice è diviso in assembly a livelli (dominio in C# puro, application, infrastructure e presentation) con undo/redo basato sul pattern Command, salvataggio/caricamento in JSON e unit test. Uso agenti di coding AI (Claude Code, Antigravity) per lavorare più velocemente; architettura, code review e integrazione sono mie.',
      role: 'Sviluppatore Unity · progetto per un cliente',
      year: '2026 – oggi',
      metrics: { label: 'Piattaforme', value: 'WebGL e desktop' },
      features: [
        'Editor di stanze con pareti generate proceduralmente (angoli a quartabuono, porte/finestre, pilastri) e griglia dinamica.',
        'Passaggio tra pianta 2D e vista 3D orbitale.',
        'Catalogo di attrezzature con regole di montaggio (pavimento, parete, piano di lavoro, soffitto), controllo delle collisioni e smart snapping in stile Figma.',
        'Esportazione in CSV, DXF (CAD 2D) e GLB (3D), scritta in C# puro.',
      ],
      technicalHighlights: [
        'Assembly a livelli (dominio in C# puro, application, infrastructure, presentation) con undo/redo tramite pattern Command, salvataggio/caricamento in JSON e test NUnit.',
        'Livelli di qualità per PC / WebGL / mobile e un monitor delle prestazioni a runtime.',
        'Agenti di coding AI (Claude Code, Antigravity) usati per la velocità; architettura, code review e integrazione sono responsabilità mia.',
      ],
    },
    'vr-spatial-experience': {
      categoryLabel: 'Applicazione VR Erasmus+',
      subtitle: 'Un’applicazione VR educativa sulle donne nella scienza, realizzata per un progetto Erasmus+ finanziato dall’UE',
      longDescription:
        'Realizzata per il progetto Erasmus+ "Digital Bridges Over the Gender Gap", questa applicazione VR permette di esplorare le storie e i risultati di scienziate pioniere e gli ostacoli che hanno affrontato. Eravamo un team di due sviluppatori; io mi sono occupato dell’environment design, cioè della costruzione degli spazi 3D immersivi e interattivi in cui si svolge l’esperienza.',
      role: 'Environment design · team di 2 sviluppatori',
      year: 'ott 2025 – mar 2026',
      metrics: { label: 'Finanziamento', value: 'UE Erasmus+' },
      links: {
        articleUrl: 'https://epale.ec.europa.eu/en/blog/digital-bridges-over-gender-gap-coming-end',
        articleLabel: 'Articolo sul progetto su EPALE (Commissione europea)',
      },
      features: [
        'Ambienti 3D interattivi che raccontano le storie di scienziate pioniere.',
        'Ambienti progettati e realizzati in un team di 2 sviluppatori.',
      ],
    },
    'greenmate-eco-game': {
      categoryLabel: 'Gioco educativo per mobile · pubblicato',
      subtitle: 'Un gioco educativo che insegna ai bambini il rispetto per l’ambiente',
      longDescription:
        'myGreenMate insegna ai bambini la consapevolezza ambientale e la sostenibilità. L’ho progettato, sviluppato e pubblicato su Google Play, poi l’ho portato su PC, dove si può giocare su itch.io. Il gioco è pensato per essere usato insieme a un gioco da tavolo fisico.',
      role: 'Game design e sviluppo',
      year: 'Pubblicato',
      metrics: { label: 'Piattaforme', value: 'Google Play · PC' },
      features: [
        'Insegna ai bambini la consapevolezza ambientale e la sostenibilità giocando.',
        'Pensato per essere giocato insieme a un gioco da tavolo fisico.',
        'Pubblicato su Google Play; versione PC giocabile su itch.io.',
      ],
    },
    'game-jam-series': {
      title: 'Game jam e prototipi',
      categoryLabel: 'Boğaziçi Game Jam e altre',
      subtitle: '3 game jam in team di 3 persone, 2 prototipi giocabili e alcuni prototipi personali',
      longDescription:
        'Nelle game jam ho imparato a ridurre lo scope e a consegnare. Ho partecipato a 3 jam, tra cui la Boğaziçi Game Jam, sempre in team di 3 persone, e abbiamo consegnato 2 prototipi giocabili: Saving the Password e il concept di un platformer cooperativo. Fuori dalle jam realizzo piccoli prototipi per esercitarmi su sistemi specifici, come InnerBleed, un prototipo d’azione 2D incentrato sul feeling del combattimento.',
      role: 'Team di 3 persone nelle jam; InnerBleed da solo',
      year: '2022 – oggi',
      metrics: { label: 'Jam', value: '3 jam · 2 prototipi' },
      features: [
        'Saving the Password: prototipo giocabile realizzato in una game jam, in un team di 3 persone.',
        'Platformer cooperativo (concept): prototipo giocabile realizzato in una game jam, in un team di 3 persone.',
        'InnerBleed: prototipo d’azione 2D con combo a 3 colpi, parata a tempo, schivata con i-frame e supporto al gamepad.',
      ],
    },
    'ww2-military-management': {
      title: 'Gestionale militare WW2',
      categoryLabel: 'Demo tecnica · non pubblicata',
      subtitle: 'Un gestionale militare ambientato nella Seconda guerra mondiale, incentrato su animazione dei personaggi e atmosfera',
      longDescription:
        'Un gestionale militare ambientato nella Seconda guerra mondiale a cui lavoro da solo, accanto agli altri progetti. È il mio banco di prova per l’animazione dei personaggi (cinematica inversa per trasportare e maneggiare oggetti), il comportamento delle unità tramite macchine a stati, l’illuminazione e il post-processing.',
      role: 'Demo tecnica personale',
      year: 'In sviluppo',
      features: [
        'Cinematica inversa per animazioni naturali di trasporto e manipolazione degli oggetti.',
        'Assegnazione e comportamento delle unità gestiti da macchine a stati.',
        'Illuminazione d’atmosfera e post-processing.',
      ],
    },
  },

  timeline: {
    cooklab: {
      period: '2026 – oggi',
      title: 'Sviluppatore Unity',
      organization: 'CookLab (progetto per un cliente)',
      description:
        'Sviluppo in Unity 6 un configuratore 3D multipiattaforma (WebGL e desktop) di cucine industriali per un cliente reale: editor di stanze, catalogo di attrezzature con regole di posizionamento ed esportazione CSV/DXF/GLB.',
    },
    'erasmus-vr': {
      period: 'ott 2025 – mar 2026',
      title: 'Sviluppatore VR',
      organization: 'Progetto Erasmus+ “Digital Bridges Over the Gender Gap”',
      description:
        'Ho co-sviluppato un’applicazione VR educativa in un team di 2 sviluppatori, occupandomi dell’environment design: gli spazi 3D immersivi e interattivi che l’utente esplora.',
    },
    aiesec: {
      period: 'set 2024 – gen 2025',
      title: 'Outgoing Global Volunteer Member',
      description:
        'Colloqui individuali e presentazioni per avvicinare gli studenti ai programmi di scambio; co-organizzazione di eventi promozionali in università.',
    },
    gencbizz: {
      period: 'ott 2021 – giu 2022',
      title: 'Co-fondatore di una startup studentesca',
      organization: 'Programma di imprenditorialità GençBizz (scuola superiore)',
      description:
        'Ho co-fondato e gestito una startup studentesca dall’inizio alla fine (prodotto, produzione, aspetti legali, team); abbiamo presentato il progetto agli investitori e venduto le prime quote. Siamo arrivati alla finale del programma e ho ottenuto l’Entrepreneurial Skills Pass (ESP).',
    },
    polito: {
      period: 'set 2024 – previsto 2027',
      title: 'Laurea triennale in Ingegneria Informatica',
      description: 'Corsi rilevanti: Algoritmi e Strutture Dati (30/30), Programmazione a Oggetti (Java), Reti di Calcolatori.',
    },
    'game-academy': {
      period: 'apr 2021 – apr 2022',
      title: 'Programma di sviluppo di giochi hypercasual',
      description: 'Dove ho iniziato con Unity: prototipazione rapida di giochi hypercasual, scripting in C# e brevi sprint in team.',
    },
    'high-school': {
      period: 'set 2019 – giu 2023',
      title: 'Liceo scientifico',
      organization: 'Liceo scientifico Buca İnci Özer Tırnaklı, Smirne',
      description: 'Ammesso con un punteggio nel primo 0,2% all’esame nazionale di ammissione (LGS).',
    },
  },

  recognitions: {
    icyss: { role: 'Premio per la presentazione' },
    orchestra: { name: 'Comune di Buca', role: 'Premio per un concerto d’orchestra' },
  },

  skills: {
    engine: { name: 'Game / Engine', items: 'Unity (URP, UI Toolkit, Input System, XR), mesh procedurali, GPU instancing, gameplay basato sulla fisica' },
    programming: { name: 'Programmazione', items: 'C# (principale), Java, C, Python (base)' },
    engineering: { name: 'Ingegneria del software', items: 'OOP, architettura a livelli, design pattern (Command, Strategy), unit test (NUnit)' },
    tools: { name: 'Strumenti', items: 'Git, GitHub, GitLab, Docker (base), Visual Studio, Rider, Claude Code, Antigravity' },
    art: { name: '3D / Grafica', items: 'Blender, Aseprite, Krita, Affinity Designer' },
    languages: { name: 'Lingue', items: 'Turco (madrelingua), inglese (C1), italiano (A2)' },
  },
};
