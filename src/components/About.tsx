import { useLanguage } from '../i18n/LanguageContext';
import styles from './About.module.css';
import { Section } from './Section';

export function About() {
  const { about } = useLanguage().content;
  return (
    <Section id="a-propos" title={about.title}>
      <div className={styles.text}>
        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
