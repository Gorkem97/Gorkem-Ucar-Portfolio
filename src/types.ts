export interface Project {
  id: string;
  title: string;
  /** Short line under the title, e.g. "Erasmus+ VR application". */
  categoryLabel: string;
  /** One-sentence summary shown on cards. */
  subtitle: string;
  /** Full paragraph shown in the detail dialog. */
  longDescription: string;
  /** Still image; used when there is no video. */
  coverImage?: string;
  videos?: string[];
  /** My role and team size. */
  role?: string;
  techStack: string[];
  year: string;
  metrics?: {
    label: string;
    value: string;
  };
  links: {
    github?: string;
    itchio?: string;
    demoUrl?: string;
    articleUrl?: string;
    articleLabel?: string;
  };
  features: string[];
  technicalHighlights: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'work';
  description: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  /** Comma-separated, shown as plain text. */
  items: string;
}

export interface RecognitionItem {
  id: string;
  name: string;
  role: string;
  year: string;
}

export interface Highlight {
  value: string;
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  socialLinks: {
    github: string;
    itchio: string;
    linkedin: string;
  };
}

/** Everything that changes with the language. */
export interface SiteContent {
  personalInfo: PersonalInfo;
  highlights: Highlight[];
  projects: Project[];
  timeline: TimelineItem[];
  recognitions: RecognitionItem[];
  skills: SkillCategory[];
}
