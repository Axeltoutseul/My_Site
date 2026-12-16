import { profile } from '../content/profile';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Footer.module.css';

export function Footer() {
  const { content } = useLanguage();
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()} {profile.name}. {content.footer}
      </p>
    </footer>
  );
}
