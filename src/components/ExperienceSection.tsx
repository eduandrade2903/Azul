import { GraduationCap } from 'lucide-react';
import { Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const { experiences, education, ui } = PORTFOLIO_DATA[lang];

  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{ui.experienceTitle}</h2>
          <p className="section-subtitle">{ui.experienceSubtitle}</p>
        </div>

        <div className="timeline">
          {experiences.map((exp) => (
            <article key={exp.id} className={`card timeline-item ${exp.current ? 'current' : ''}`}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-period">{exp.period}</div>
              <h3 className="timeline-role">{exp.role}</h3>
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
          {education.map((item) => (
            <div key={item.title} className="card">
              <div className="edu-meta">
                <GraduationCap size={16} aria-hidden="true" />
                <span>{item.detail}</span>
              </div>
              <h3 className="edu-title">{item.title}</h3>
              <p className="edu-institution">{item.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
