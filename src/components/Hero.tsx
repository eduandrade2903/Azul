import { ArrowDown, Github, Mail, MapPin, Printer } from 'lucide-react';
import { CONTACT_INFO, Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const { profile, ui } = PORTFOLIO_DATA[lang];

  return (
    <section id="topo" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availabilityBadge}</span>
          </div>

          <h1 className="hero-title">
            {profile.name} —{' '}
            <span className="hero-title-accent">{profile.headline}.</span>
          </h1>

          <p className="hero-subtitle">{profile.heroSubtitle}</p>

          <div className="hero-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{profile.location}</span>
          </div>

          <div className="hero-ctas">
            <a href="#projetos" className="btn btn-primary">
              <span>{ui.exploreProjects}</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a href="#contato" className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>{ui.contactBtn}</span>
            </a>
          </div>
        </div>

        <aside className="snapshot-card" aria-label={ui.snapshotHeader}>
          <div className="snapshot-header">
            <span className="snapshot-title">{ui.snapshotHeader}</span>
            <span className="snapshot-runtime">{ui.snapshotRuntime}</span>
          </div>

          <div className="snapshot-rows">
            {profile.snapshotRows.map((row) => (
              <div key={row.label} className="snapshot-row">
                <span className="snapshot-label">{row.label}</span>
                <span className="snapshot-value">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="snapshot-footer">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={14} aria-hidden="true" />
              <span>{ui.printProfile}</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
