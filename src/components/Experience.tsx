import type { TimelineEntry } from '../content/types';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Experience.module.css';
import { Section } from './Section';

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div>
      <h3 className={styles.groupTitle}>{title}</h3>
      <ol>
        {entries.map((entry, index) => (
          <li key={index} className={styles.entry}>
            <p className={styles.period}>{entry.period}</p>
            <div>
              <h4 className={styles.jobTitle}>{entry.title}</h4>
              <p className={styles.place}>{entry.place}</p>
              <p>{entry.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  const { experience } = useLanguage().content;
  return (
    <Section id="parcours" title={experience.title}>
      <div className={styles.groups}>
        <Timeline title={experience.workTitle} entries={experience.work} />
        <Timeline title={experience.educationTitle} entries={experience.education} />
      </div>
    </Section>
  );
}
