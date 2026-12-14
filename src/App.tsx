import { useEffect, useState } from 'react';
import { AboutAndSkills } from './components/AboutAndSkills';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfraSection } from './components/InfraSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WorkPillars } from './components/WorkPillars';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <Hero />
        <AboutAndSkills />
        <WorkPillars />
        <InfraSection />
        <ProjectsSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </>
  );
}

export default App;
