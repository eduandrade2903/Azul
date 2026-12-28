import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface HeaderProps {
  theme: 'dark' | 'light';
  lang: Lang;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function Header({ theme, lang, onToggleTheme, onToggleLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const data = PORTFOLIO_DATA[lang];

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const sectionIds = data.nav.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [data.nav]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#topo" className="brand-link" aria-label="Eduardo de Andrade">
          <span className="brand-mark" aria-hidden="true">
            EA
          </span>
          <span>eduardo.andrade</span>
        </a>

        <nav className="nav-links" aria-label={lang === 'pt' ? 'Navegação principal' : 'Primary navigation'}>
          {data.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href ? 'active' : undefined}
              aria-current={activeSection === item.href ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleLang}
            aria-label={lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            title={lang === 'pt' ? 'English' : 'Português'}
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? data.ui.toggleThemeLight : data.ui.toggleThemeDark}
            title={theme === 'dark' ? data.ui.toggleThemeLight : data.ui.toggleThemeDark}
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? data.ui.closeMenu : data.ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav ${menuOpen ? 'open' : ''}`}
        aria-label={lang === 'pt' ? 'Navegação mobile' : 'Mobile navigation'}
      >
        {data.nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href ? 'active' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
