import { ArrowDown, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="topo" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availabilityBadge}</span>
          </div>

          <h1 className="hero-title">
            {PROFILE.name} —{' '}
            <span className="hero-title-accent">{PROFILE.headline}.</span>
          </h1>

          <p className="hero-subtitle">{PROFILE.heroSubtitle}</p>

          <div className="hero-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="hero-ctas">
            <a href="#projetos" className="btn btn-primary">
              <span>Explorar Projetos</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a href="#contato" className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Entrar em Contato</span>
            </a>
          </div>
        </div>

        <aside className="terminal-card" aria-label="Resumo técnico do ambiente">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="terminal-title">eduardo@prod: ~/architecture</span>
          </div>
          <div className="terminal-body">
            <div className="term-line">
              <span className="term-prompt">$</span>
              <span>whoami --role</span>
            </div>
            <div className="term-val">Full-Stack Developer &amp; Infra Mindset</div>

            <div className="term-divider" />

            <div className="term-line">
              <span className="term-key">backend:</span>
              <span className="term-val">[Java, Spring Boot, PHP, Node.js]</span>
            </div>
            <div className="term-line">
              <span className="term-key">frontend:</span>
              <span className="term-val">[Angular, Vue.js, TypeScript]</span>
            </div>
            <div className="term-line">
              <span className="term-key">database:</span>
              <span className="term-val">[MySQL, PostgreSQL]</span>
            </div>
            <div className="term-line">
              <span className="term-key">infra:</span>
              <span className="term-val">[Docker, AWS EC2/S3, Nginx, Linux]</span>
            </div>

            <div className="term-divider" />

            <div className="term-line">
              <span className="term-prompt">✓</span>
              <span className="term-val">Status: Pronto para produção (end-to-end)</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
