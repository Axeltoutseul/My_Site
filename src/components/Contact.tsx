import { profile } from '../content/profile';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Contact.module.css';
import { Section } from './Section';

export function Contact() {
  const { contact, ui } = useLanguage().content;
  return (
    <Section id="contact" title={contact.title}>
      <p>{contact.text}</p>
      <a href={`mailto:${profile.email}`} className={styles.email}>
        {profile.email}
      </a>
      <ul className={styles.links}>
        {profile.links.map((link) => (
          <li key={link.label}>
            <a href={link.url}>{link.label}</a>
          </li>
        ))}
        {profile.cvUrl && (
          <li>
            <a href={profile.cvUrl} download>
              {ui.downloadCv}
            </a>
          </li>
        )}
      </ul>
    </Section>
  );
}
