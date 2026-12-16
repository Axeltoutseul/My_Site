import { useEffect } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { useLanguage } from './i18n/LanguageContext';

export function App() {
  const { content } = useLanguage();

  // Les sections n'existent pas encore quand le navigateur traite l'ancre de l'URL.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenu">
        {content.ui.skipToContent}
      </a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
