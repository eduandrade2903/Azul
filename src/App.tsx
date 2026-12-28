import { useEffect, useState } from 'react';
import { AboutAndSkills } from './components/AboutAndSkills';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfraSection } from './components/InfraSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Lang, PORTFOLIO_DATA } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('portfolio-lang');
    return saved === 'en' ? 'en' : 'pt';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0A0C' : '#F8FAFC');
    }
  }, [theme]);

  useEffect(() => {
    const data = PORTFOLIO_DATA[lang];
    document.documentElement.lang = data.htmlLang;
    document.title = data.pageTitle;
    localStorage.setItem('portfolio-lang', lang);
  }, [lang]);

  const data = PORTFOLIO_DATA[lang];

  return (
    <>
      <a href="#conteudo" className="skip-link">
        {data.ui.skipToContent}
      </a>

      <Header
        theme={theme}
        lang={lang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleLang={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
      />

      <main id="conteudo">
        <Hero lang={lang} />
        <AboutAndSkills lang={lang} />
        <InfraSection lang={lang} />
        <ProjectsSection lang={lang} />
        <ExperienceSection lang={lang} />
      </main>

      <ContactFooter lang={lang} />
    </>
  );
}

export default App;
