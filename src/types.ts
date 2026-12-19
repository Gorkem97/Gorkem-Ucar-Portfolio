export type ProjectCategory = 'all' | 'software' | 'game' | 'vr';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  subtitle: string;
  description: string;
  longDescription: string;
  /** Optional still image shown when there is no video. */
  coverImage?: string;
  /** My role and team size, shown in the detail modal. */
  role?: string;
  videos?: string[];
  tags: string[];
  techStack: string[];
  year: string;
  featured?: boolean;
  status?: string;
  metrics?: {
    label: string;
    value: string;
  };
  links: {
    github?: string;
    itchio?: string;
    liveDemo?: string;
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
  location: string;
  type: 'education' | 'work' | 'project' | 'award' | 'certification';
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
  organization: string;
  description: string;
  year: string;
  tag: string;
  badgeColor?: string;
  iconType?: 'trophy' | 'academic' | 'certificate';
}

export interface PersonalInfo {
  name: string;
  greeting: string;
  tagline: string;
  bio: string;
  education: string;
  educationDetail: string;
  email: string;
  phone: string;
  location: string;
  status: string;
  languages: {
    language: string;
    level: string;
  }[];
  socialLinks: {
    github: string;
    itchio: string;
    linkedin: string;
    email: string;
  };
  avatarUrl?: string;
  stats: {
    label: string;
    value: string;
    suffix?: string;
    description: string;
  }[];
}

