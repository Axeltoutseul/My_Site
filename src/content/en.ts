import type { SiteContent } from './types';

// À MODIFIER : textes anglais. Répercuter chaque changement dans fr.ts.
export const en: SiteContent = {
  meta: {
    title: 'Prénom Nom, web development',
    description: 'Background and web development skills of Axel BAUDRILLART.',
  },
  ui: {
    skipToContent: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    downloadCv: 'Download my CV',
  },
  hero: {
    jobTitle: 'Data analysis',
    tagline:
      'I have a strong interest in numbers and statistics, and I can work with databases using Python or SQL.',
    contactLink: 'Get in touch',
  },
  about: {
    title: 'About',
    paragraphs: [
      'As a former student at 42, I learned to pick up new concepts on my own, reproduce the behaviour of many functions and commands, manage a program’s memory, and check and manipulate the contents of variables.',
      'Outside of 42, I can also work with dictionaries in Python and do object-oriented programming, and I care a great deal about keeping a website clear. I also have a background in administration and accounting.',
    ],
  },
  experience: {
    title: 'Background',
    workTitle: 'Experience',
    work: [
      {
        period: 'May – June 2021 and September – October 2021',
        title: 'Administrative assistant intern',
        place: 'Siemens France, Saint-Denis',
        description:
          'In a department dedicated to employees with disabilities, my main task was calculating the working hours of each employee in the department.',
      },
      {
        period: 'November – December 2019',
        title: 'Accounting assistant intern',
        place: 'DA Expertise, Paris',
        description:
          'An accounting firm where, among other things, I helped write articles for its website.',
      },
      {
        period: 'May – June 2018',
        title: 'Administrative assistant intern',
        place: 'Lycée Flora Tristan, Noisy-le-Grand',
        description:
          'In the school’s finance office, I mainly sorted the documents used to monitor the school’s budget.',
      },
      {
        period: 'November 2016 – January 2017',
        title: 'Administrative assistant intern',
        place: 'Collège de Nézant, Saint-Brice',
        description:
          'In the school’s finance office, I mostly sorted student files and records and kept each record up to date.',
      },
      {
        period: 'January – March 2016',
        title: 'Administrative assistant intern',
        place: 'ESAT de l’ADEP, Villiers-le-Bel',
        description:
          'My main task was rewriting the observation reports written by coordinators about workers with disabilities.',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        period: '2023 – 2026',
        title: '42 curriculum',
        place: 'École 42, Paris',
        description:
          'A programming school with no teachers, where students learn from and assess one another.',
      },
      {
        period: '2017 – 2020',
        title: 'BTS in Accounting and Management (two-year higher national diploma)',
        place: 'Lycée Flora Tristan, Noisy-le-Grand',
        description: 'Full-time study programme.',
      },
      {
        period: '2014 – 2017',
        title: 'Vocational baccalaureate in Business Administration',
        place: 'Centre Jacques Arnaud, Bouffémont',
        description: 'Full-time study programme.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Front end', items: ['React', 'TypeScript', 'HTML and CSS', 'Accessibility'] },
      { name: 'Back end', items: ['Node.js', 'Python', 'MySQL'] },
      { name: 'Tools', items: ['Git', 'Django', 'Makefile', 'Claude Code'] },
      { name: 'Languages', items: ['French', 'English'] },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'A project, a position or a question? Write to me.',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send',
      sending: 'Sending…',
      success: 'Thank you, your message has been sent. I will get back to you soon.',
      error: 'Sending failed. Please try again, or write to me directly at the address below.',
      subject: 'Website message from {name}',
      orEmail: 'Or from your own mailbox:',
    },
    mail: {
      subject: 'Contact from your website',
      openIn: 'Open in',
      copy: 'Copy address',
      copied: 'Address copied',
    },
  },
  footer: 'All rights reserved.',
};
