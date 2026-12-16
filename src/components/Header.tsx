import { profile } from '../content/profile';
import type { Language } from '../content/types';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Header.module.css';

const languages: { code: Language; short: string; name: string }[] = [
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'en', short: 'EN', name: 'English' },
];

export function Header() {
  const { language, content, setLanguage } = useLanguage();
  const links = [
    { href: '#a-propos', label: content.about.title },
    { href: '#parcours', label: content.experience.title },
    { href: '#competences', label: content.skills.title },
    { href: '#contact', label: content.contact.title },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#accueil" className={styles.name}>
          {profile.name}
        </a>
        <nav aria-label={content.ui.navigation} className={styles.nav}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div role="group" aria-label={content.ui.language} className={styles.languages}>
          {languages.map(({ code, short, name }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={`${short}, ${name}`}
              aria-pressed={code === language}
              onClick={() => setLanguage(code)}
            >
              {short}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
