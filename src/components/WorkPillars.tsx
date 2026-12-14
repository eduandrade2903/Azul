import { ReactNode } from 'react';
import { Activity, ClipboardCheck, FileCode2 } from 'lucide-react';
import { WORK_PILLARS } from '../data/portfolio';

const PILLAR_ICONS: Record<string, ReactNode> = {
  traceability: <ClipboardCheck size={20} aria-hidden="true" />,
  diagnostics: <Activity size={20} aria-hidden="true" />,
  'agile-docs': <FileCode2 size={20} aria-hidden="true" />,
};

export function WorkPillars() {
  return (
    <section id="como-trabalho" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">// 02. Como Eu Trabalho</span>
          <h2 className="section-title">Pilares de Engenharia &amp; Postura</h2>
          <p className="section-subtitle">
            Como a bagagem prévia em logística hospitalar e suporte N1/N2 fortalece minhas entregas em software.
          </p>
        </div>

        <div className="grid-3">
          {WORK_PILLARS.map((pillar) => (
            <article key={pillar.id} className="card">
              <div className="pillar-icon">{PILLAR_ICONS[pillar.id]}</div>
              <span className="pillar-tag">{pillar.tag}</span>
              <h3 className="card-title">{pillar.title}</h3>
              <p className="card-text">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
