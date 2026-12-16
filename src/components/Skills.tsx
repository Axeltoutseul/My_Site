import { useLanguage } from '../i18n/LanguageContext';
import { Section } from './Section';
import styles from './Skills.module.css';

export function Skills() {
  const { skills } = useLanguage().content;
  return (
    <Section id="competences" title={skills.title}>
      <div className={styles.groups}>
        {skills.groups.map((group, index) => (
          <div key={index}>
            <h3 className={styles.name}>{group.name}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
