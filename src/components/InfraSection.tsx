import { ReactNode } from 'react';
import { Cloud, Container, DatabaseZap, ServerCog } from 'lucide-react';
import { Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface InfraSectionProps {
  lang: Lang;
}

const INFRA_ICONS: Record<string, ReactNode> = {
  containers: <Container size={18} aria-hidden="true" />,
  'linux-nginx': <ServerCog size={18} aria-hidden="true" />,
  'aws-cloud': <Cloud size={18} aria-hidden="true" />,
  'db-perf': <DatabaseZap size={18} aria-hidden="true" />,
};

export function InfraSection({ lang }: InfraSectionProps) {
  const { infra, ui } = PORTFOLIO_DATA[lang];

  return (
    <section id="infra" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{ui.infraTitle}</h2>
          <p className="section-subtitle">{ui.infraSubtitle}</p>
        </div>

        <div className="infra-spec-list">
          {infra.map((item) => (
            <article key={item.id} className="infra-spec-item">
              <div className="infra-spec-head">
                {INFRA_ICONS[item.id]}
                <h3 className="card-title">{item.title}</h3>
              </div>
              <p className="card-text">{item.description}</p>
              <div className="badge-list">
                {item.stack.map((tech) => (
                  <span key={tech} className="tech-badge highlighted">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
