import type { SiteContent } from './types';

// À MODIFIER : textes français. Répercuter chaque changement dans en.ts.
export const fr: SiteContent = {
  meta: {
    title: 'Prénom Nom, développement web',
    description:
      'Parcours et compétences d’Axel BAUDRILLART en développement web.',
  },
  ui: {
    skipToContent: 'Aller au contenu',
    navigation: 'Navigation principale',
    language: 'Langue',
    downloadCv: 'Télécharger mon CV',
  },
  hero: {
    jobTitle: 'Data analyse',
    tagline:
      'J’ai une appétence pour les chiffres et les statistiques et je sais traiter une base de données avec Python ou SQL',
    contactLink: 'Me contacter',
  },
  about: {
    title: 'À propos',
    paragraphs: [
      'Ancien étudiant à l’école 42, j’ai appris à découvrir de nouvelles notions par moi-même, reproduire le fonctionnement de nombreuses fonctions et commandes, gérer la mémoire d’un programme ou encore vérifier et manipuler du contenu de variables.',
      'En dehors de 42, je sais aussi gérer des dictionnaires en Python, faire de l’orienté objet et j’accorde une grande importance à la clarté d’un site. J’ai aussi un background dans l’administratif et dans la comptabilité.',
    ],
  },
  experience: {
    title: 'Parcours',
    workTitle: 'Expérience',
    work: [
      {
        period: 'Mai - Juin 2021 et Septembre - Octobre 2021',
        title: 'Stagiaire agent administratif',
        place: 'Siemens France, Saint-Denis',
        description: 'Au sein d’un service consacré aux personnes en situation de handicap, je me suis notamment occupé de calculer les heures de chaque salarié du service',
      },
      {
        period: 'Novembre - Décembre 2019',
        title: 'Stagiaire assistant comptable',
        place: 'DA Expertise, Paris',
        description: 'Un cabinet comptable où j’ai notamment contribué à la rédaction d’articles pour son site',
      },
      {
        period: 'Mai - Juin 2018',
        title: 'Stagiaire agent administratif',
        place: 'Lycée Flora Tristan, Noisy-le-Grand',
        description: 'Au sein de l’intendance, je me suis principalement occupé de trier des documents servant à contrôler le budget de l’école',
      },
      {
        period: 'Novembre 2016 - Janvier 2017',
        title: 'Stagiaire agent administratif',
        place: 'Collège de Nézant, Saint-Brice',
        description: 'Au sein de l’intendance du collège, je me suis surtout occupé de trier les fichiers et dossiers d’élèves et de mettre à jour chaque dossier',
      },
      {
        period: 'Janvier - Mars 2016',
        title: 'Stagiaire agent administratif',
        place: 'ESAT de l’ADEP, Villiers le Bel',
        description: 'Je me suis notamment occupé de réécrire les bilans d’observations de coordinateurs pour travailleurs en situation de handicap',
      },
    ],
    educationTitle: 'Formation',
    education: [
      {
        period: '2023 – 2026',
        title: 'Cursus 42',
        place: 'École 42, Paris',
        description: 'Une formation en programmation dans une école sans prof où l’apprentissage et les évaluations se font entre étudiants',
      },
      {
        period: '2017 - 2020',
        title: 'BTS Comptabilité-Gestion',
        place: 'Lycée Flora Tristan, Noisy-le-Grand',
        description: 'Une formation en initial',
      },
      {
        period: '2014 - 2017',
        title: 'Bac Gestion-Administration',
        place: 'Centre Jacques Arnaud, Bouffémont',
        description: 'Une formation en initial',
      },
    ],
  },
  skills: {
    title: 'Compétences',
    groups: [
      { name: 'Interface', items: ['React', 'TypeScript', 'HTML et CSS', 'Accessibilité'] },
      { name: 'Serveur', items: ['Node.js', 'Python', 'MySQL'] },
      { name: 'Outils', items: ['Git', 'Django', 'Makefile', 'Claude Code'] },
      { name: 'Langues', items: ['Français', 'Anglais'] },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'Un projet, un poste ou une question ? Écrivez-moi.',
    form: {
      name: 'Nom',
      email: 'E-mail',
      message: 'Message',
      submit: 'Envoyer',
      sending: 'Envoi…',
      success: 'Merci, votre message est envoyé. Je vous réponds rapidement.',
      error: 'L’envoi a échoué. Réessayez, ou écrivez-moi directement à l’adresse ci-dessous.',
      subject: 'Message du site de {name}',
      orEmail: 'Ou depuis votre messagerie :',
    },
    mail: {
      subject: 'Contact depuis votre site',
      openIn: 'Ouvrir dans',
      copy: 'Copier l’adresse',
      copied: 'Adresse copiée',
    },
  },
  footer: 'Tous droits réservés.',
};
