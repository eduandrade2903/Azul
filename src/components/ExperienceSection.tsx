import { GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">// 05. Experiência Profissional &amp; Formação</span>
          <h2 className="section-title">Trajetória em Tecnologia &amp; Operações</h2>
          <p className="section-subtitle">
            Evolução contínua de suporte de infraestrutura N1/N2 e logística hospitalar até o desenvolvimento full-stack e containerização.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className={`card timeline-item ${exp.current ? 'current' : ''}`}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-period">{exp.period}</div>
              <h3 className="card-title" style={{ marginBottom: '0.2rem' }}>
                {exp.role}
              </h3>
              <div className="timeline-company">{exp.company}</div>
              <ul className="timeline-bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="edu-grid">
          {EDUCATION.map((item) => (
            <div key={item.title} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-blue)', marginBottom: '0.45rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                <GraduationCap size={16} aria-hidden="true" />
                <span>{item.detail}</span>
              </div>
              <h3 className="card-title" style={{ fontSize: '0.96rem', marginBottom: '0.25rem' }}>
                {item.title}
              </h3>
              <p className="card-text" style={{ fontSize: '0.84rem' }}>
                {item.institution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
