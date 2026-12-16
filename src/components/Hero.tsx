import { profile } from '../content/profile';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Hero.module.css';

export function Hero() {
  const { hero } = useLanguage().content;
  return (
    <section id="accueil" className={styles.hero}>
      <h1 className={styles.name}>{profile.name}</h1>
      <div className={styles.details}>
        <p className={styles.job}>{hero.jobTitle}</p>
        <div>
          <p className={styles.tagline}>{hero.tagline}</p>
          <p className={styles.actions}>
            <a href="#contact" className={styles.primary}>
              {hero.contactLink}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
