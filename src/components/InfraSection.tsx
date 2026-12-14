import { ReactNode } from 'react';
import { Cloud, Container, DatabaseZap, ServerCog } from 'lucide-react';
import { INFRA_PRACTICES } from '../data/portfolio';

const INFRA_ICONS: Record<string, ReactNode> = {
  containers: <Container size={20} aria-hidden="true" />,
  'linux-nginx': <ServerCog size={20} aria-hidden="true" />,
  'aws-cloud': <Cloud size={20} aria-hidden="true" />,
  'db-perf': <DatabaseZap size={20} aria-hidden="true" />,
};

export function InfraSection() {
  return (
    <section id="infra" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">// 03. Infraestrutura, Cloud &amp; DevOps na Prática</span>
          <h2 className="section-title">Do código local até a operação em produção</h2>
          <p className="section-subtitle">
            Vivência real em deploy, containerização, proxy reverso e tuning de banco de dados.
          </p>
        </div>

        <div className="grid-2">
          {INFRA_PRACTICES.map((item) => (
            <article key={item.id} className="card">
              <div className="pillar-icon">{INFRA_ICONS[item.id]}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text" style={{ marginBottom: '1rem' }}>
                {item.description}
              </p>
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
