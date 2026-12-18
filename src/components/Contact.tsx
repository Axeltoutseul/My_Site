import { useState, type FormEvent } from 'react';
import { profile } from '../content/profile';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Contact.module.css';
import { Section } from './Section';

type Status = 'idle' | 'sending' | 'success' | 'error';

// FormSubmit (formsubmit.co) transmet le formulaire par e-mail à cette adresse.
// Au tout premier envoi, FormSubmit envoie un e-mail d'activation à confirmer.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

export function Contact() {
  const { contact, ui } = useLanguage().content;
  const { form, mail } = contact;
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const to = encodeURIComponent(profile.email);
  const subject = encodeURIComponent(mail.subject);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Presse-papiers indisponible : l'adresse reste visible et sélectionnable.
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const data = new FormData(formElement);

    // Champ piège invisible : rempli seulement par les robots.
    if (data.get('_honey')) return;

    const name = String(data.get('name') ?? '').trim();
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email: data.get('email'),
          message: data.get('message'),
          _subject: form.subject.replace('{name}', name),
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
      if (!response.ok || String(result?.success) !== 'true') throw new Error('send failed');
      formElement.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <Section id="contact" title={contact.title}>
      <p>{contact.text}</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label className={styles.field}>
            <span>{form.name}</span>
            <input type="text" name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label className={styles.field}>
            <span>{form.email}</span>
            <input type="email" name="email" autoComplete="email" required maxLength={200} />
          </label>
        </div>
        <label className={styles.field}>
          <span>{form.message}</span>
          <textarea name="message" rows={6} required maxLength={5000} />
        </label>
        <input
          type="text"
          name="_honey"
          className={styles.honey}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div className={styles.actions}>
          <button type="submit" className={styles.submit} disabled={sending}>
            {sending ? form.sending : form.submit}
          </button>
          <p className={styles.status} role="status" aria-live="polite">
            {status === 'success' && form.success}
            {status === 'error' && form.error}
          </p>
        </div>
      </form>

      <p className={styles.orEmail}>{form.orEmail}</p>
      <a href={`mailto:${profile.email}?subject=${subject}`} className={styles.email}>
        {profile.email}
      </a>
      <div className={styles.mailOptions}>
        <span>{mail.openIn}</span>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Gmail
        </a>
        <a
          href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Outlook
        </a>
        <button type="button" className={styles.copy} onClick={copyEmail}>
          {copied ? mail.copied : mail.copy}
        </button>
      </div>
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
