import type { SiteContent } from './types';

// À MODIFIER : textes anglais. Répercuter chaque changement dans fr.ts.
export const en: SiteContent = {
  meta: {
    title: 'Prénom Nom, web development',
    description: 'Web development experience and skills of Prénom Nom.',
  },
  ui: {
    skipToContent: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    downloadCv: 'Download my CV',
  },
  hero: {
    jobTitle: 'Web development',
    tagline:
      'I design and build reliable web applications, from the first mockup to production.',
    contactLink: 'Get in touch',
  },
  about: {
    title: 'About',
    paragraphs: [
      'I work on web applications, on both the interface and the server side. Describe your speciality here, the teams you work with and how you came to this field.',
      'I care about readable code, accessible interfaces and talking directly with the people who use the product. Say what you are looking for today: a position, freelance work or collaborations.',
    ],
  },
  experience: {
    title: 'Experience',
    workTitle: 'Work',
    work: [
      {
        period: '20XX – present',
        title: 'Current job title',
        place: 'Company A, City',
        description: 'Summarise your responsibilities and one notable achievement.',
      },
      {
        period: '20XX – 20XX',
        title: 'Previous job title',
        place: 'Company B, City',
        description: 'Describe the product, the team and your main contribution.',
      },
      {
        period: '20XX – 20XX',
        title: 'First job or internship',
        place: 'Company C, City',
        description: 'Say what you built and learned there.',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        period: '20XX – 20XX',
        title: 'Computer science degree',
        place: 'School, City',
        description: 'Major, specialisation or final-year project.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Front end', items: ['React', 'TypeScript', 'HTML and CSS', 'Accessibility'] },
      { name: 'Back end', items: ['Node.js', 'Python', 'REST APIs', 'PostgreSQL'] },
      { name: 'Tools', items: ['Git', 'Docker', 'Continuous integration', 'Automated testing'] },
      { name: 'Languages', items: ['French', 'English'] },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'A project, a position or a question? Write to me.',
  },
  footer: 'All rights reserved.',
};
