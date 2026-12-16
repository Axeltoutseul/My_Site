export type Language = 'fr' | 'en';

export interface Profile {
  name: string;
  email: string;
  /** Liens affichés dans la section Contact. */
  links: { label: string; url: string }[];
  /** Adresse du CV, par exemple 'cv.pdf' pour public/cv.pdf. null = lien masqué. */
  cvUrl: string | null;
}

export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  description: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  ui: {
    skipToContent: string;
    navigation: string;
    language: string;
    downloadCv: string;
  };
  hero: {
    jobTitle: string;
    tagline: string;
    contactLink: string;
  };
  about: { title: string; paragraphs: string[] };
  experience: {
    title: string;
    workTitle: string;
    work: TimelineEntry[];
    educationTitle: string;
    education: TimelineEntry[];
  };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  contact: { title: string; text: string };
  footer: string;
}
