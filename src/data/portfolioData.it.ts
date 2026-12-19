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
    { value: 'CookLab', label: 'Progetto in Unity 6 per Turnike, in sviluppo', href: '#works' },
    { value: 'Erasmus+', label: 'App VR finanziata dall’UE, team di 2 sviluppatori', href: '#works' },
    { value: 'Google Play', label: 'Gioco educativo pubblicato', href: '#works' },
    { value: '30/30', label: 'Algoritmi e Strutture Dati, PoliTo', href: '#experience' },
  ],

  projects: {
    cooklab: {
      categoryLabel: 'Configuratore 3D di cucine · progetto per Turnike',
      subtitle: 'Un configuratore multipiattaforma (WebGL e desktop) per progettare cucine industriali in 2D e 3D, realizzato per Turnike Industrial Kitchen Equipment',
      longDescription:
        'CookLab permette di disegnare una cucina e arredarla da un catalogo di attrezzature e piani di lavoro. Le pareti vengono generate come mesh a partire dal perimetro della stanza, con porte, finestre e pilastri, su una griglia dinamica; la camera passa da una pianta 2D a una vista 3D. Ogni attrezzatura segue regole di posizionamento (pavimento, parete, piano di lavoro, soffitto); il posizionamento controlla le collisioni e si aggancia a pareti e attrezzature vicine, come in Figma. Il codice è organizzato a livelli, con undo/redo e salvataggio/caricamento in JSON. Livelli di qualità per PC, WebGL e mobile e un monitor delle prestazioni a runtime lo mantengono fluido anche nel browser. Uso strumenti di coding AI (Claude Code, Antigravity) per lavorare più velocemente; architettura, revisione e integrazione sono mie.',
      role: 'Sviluppatore Unity · progetto per un cliente',
      year: 'nov 2026 – oggi',
      metrics: { label: 'Piattaforme', value: 'WebGL e desktop' },
      features: [
        'Editor di stanze: pareti generate come mesh, con porte, finestre e pilastri, e griglia dinamica.',
        'Passaggio tra pianta 2D e vista 3D.',
        'Catalogo di attrezzature e piani di lavoro con regole di posizionamento, controllo delle collisioni e smart snapping in stile Figma.',
        'Undo/redo e salvataggio/caricamento in JSON.',
      ],
      technicalHighlights: [
        'Architettura C# a livelli: la logica principale è separata dal codice di scena e di interfaccia di Unity.',
        'Livelli di qualità per PC / WebGL / mobile e un monitor delle prestazioni a runtime.',
        'Strumenti di coding AI (Claude Code, Antigravity) usati per la velocità; architettura, revisione e integrazione sono responsabilità mia.',
      ],
    },
    'vr-spatial-experience': {
      categoryLabel: 'Applicazione VR Erasmus+',
      subtitle: 'Un’applicazione VR educativa sulle donne nella scienza, realizzata per un progetto Erasmus+ finanziato dall’UE',
      longDescription:
        'Realizzata per il progetto Erasmus+ "Digital Bridges Over the Gender Gap", questa applicazione VR permette di esplorare le storie e i risultati di scienziate pioniere e gli ostacoli che hanno affrontato. Eravamo un team di due sviluppatori; io mi sono occupato dell’environment e dell’interaction design, cioè degli spazi 3D immersivi in cui si svolge l’esperienza e di come l’utente interagisce con essi. Ho presentato il progetto a Quarteira, in Portogallo.',
      role: 'Environment e interaction design · team di 2 sviluppatori',
      year: 'ott 2025 – mar 2026',
      metrics: { label: 'Finanziamento', value: 'UE Erasmus+' },
      links: {
        articleUrl: 'https://epale.ec.europa.eu/en/blog/digital-bridges-over-gender-gap-coming-end',
        articleLabel: 'Articolo sul progetto su EPALE (Commissione europea)',
      },
      features: [
        'Ambienti 3D interattivi che raccontano le storie di scienziate pioniere.',
        'Ambienti e interazioni progettati e realizzati in un team di 2 sviluppatori.',
        'Progetto presentato a Quarteira, in Portogallo.',
      ],
    },
    'greenmate-eco-game': {
      categoryLabel: 'Gioco educativo per mobile · pubblicato',
      subtitle: 'Un gioco educativo che insegna ai bambini il rispetto per l’ambiente',
      longDescription:
        'myGreenMate insegna ai bambini la consapevolezza ambientale e la sostenibilità. L’ho progettato, sviluppato e pubblicato su Google Play, poi l’ho portato su PC, dove si può giocare su itch.io. Il gioco è pensato per essere usato insieme a un gioco da tavolo fisico.',
      role: 'Game design e sviluppo',
      year: '2022',
      metrics: { label: 'Piattaforme', value: 'Google Play · PC' },
      features: [
        'Insegna ai bambini la consapevolezza ambientale e la sostenibilità giocando.',
        'Pensato per essere giocato insieme a un gioco da tavolo fisico.',
        'Pubblicato su Google Play; versione PC giocabile su itch.io.',
      ],
    },
    'game-jam-series': {
      title: 'Game jam',
      subtitle: 'Prototipi giocabili realizzati con scadenze strette',
      longDescription:
        'Nelle game jam ho imparato a ridurre lo scope e a consegnare. Alla Boğaziçi Game Jam ho realizzato Saving the Password e Smoking Until the End in team di 3 persone. Alla Mağara Jam ho realizzato InnerBleed, un prototipo FPS con leggeri elementi strategici.',
      role: 'Team di 3 persone alla Boğaziçi Game Jam',
      year: '2022 – oggi',
      metrics: { label: 'Jam', value: 'Boğaziçi · Mağara' },
      features: [
        'Saving the Password (Boğaziçi Game Jam, team di 3 persone).',
        'Smoking Until the End (Boğaziçi Game Jam, team di 3 persone).',
        'InnerBleed (Mağara Jam): un prototipo FPS con leggeri elementi strategici.',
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
      period: 'nov 2026 – oggi',
      title: 'Sviluppatore Unity',
      organization: 'CookLab · Turnike Industrial Kitchen Equipment (progetto per un cliente)',
      description:
        'Sviluppo in Unity 6 un configuratore 3D di cucine multipiattaforma (WebGL e desktop): editor di stanze, catalogo di attrezzature e piani di lavoro con regole di posizionamento, undo/redo e salvataggio in JSON.',
    },
    'erasmus-vr': {
      period: 'ott 2025 – mar 2026',
      title: 'Sviluppatore VR',
      organization: 'Progetto Erasmus+ “Digital Bridges Over the Gender Gap”',
      description:
        'Ho co-sviluppato un’applicazione VR educativa in un team di 2 sviluppatori, occupandomi dell’environment e dell’interaction design: gli spazi 3D immersivi che l’utente esplora. Ho presentato il progetto a Quarteira, in Portogallo.',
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
      period: '2021',
      title: 'Programma di sviluppo di giochi hypercasual',
      description: 'Dove ho iniziato con Unity: prototipi hypercasual incentrati sul core loop e sul game feel.',
    },
    'high-school': {
      period: 'set 2019 – giu 2023',
      title: 'Liceo scientifico',
      organization: 'Liceo scientifico Buca İnci Özer Tırnaklı, Smirne',
      description: 'Ammesso con un punteggio nel primo 0,2% all’esame nazionale di ammissione (LGS).',
    },
  },

  recognitions: {
    icyss: { role: 'Premi per la presentazione di myGreenMate' },
  },

  skills: {
    programming: { name: 'Programmazione', items: 'C#, Java, C, Python (base)' },
    tools: { name: 'Strumenti', items: 'Unity, Git / GitHub / GitLab, Docker (base), Visual Studio' },
    art: { name: '3D / Grafica', items: 'Blender, Aseprite, Krita, Affinity Designer' },
    ai: { name: 'Strumenti AI', items: 'Claude Code, Antigravity / Gemini' },
    languages: { name: 'Lingue', items: 'Turco (madrelingua), inglese (C1), italiano (A2)' },
  },
};
