import { ReactNode } from 'react';
import { Activity, ClipboardCheck, FileCode2 } from 'lucide-react';
import { Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface WorkPillarsProps {
  lang: Lang;
}

const PILLAR_ICONS: Record<string, ReactNode> = {
  traceability: <ClipboardCheck size={16} aria-hidden="true" />,
  diagnostics: <Activity size={16} aria-hidden="true" />,
  'agile-docs': <FileCode2 size={16} aria-hidden="true" />,
};

export function WorkPillars({ lang }: WorkPillarsProps) {
  const { pillars, ui } = PORTFOLIO_DATA[lang];

  return (
    <div className="pillars-strip" aria-label={ui.pillarsTitle}>
      {pillars.map((pillar) => (
        <div key={pillar.id} className="pillar-item">
          <div className="pillar-meta">
            {PILLAR_ICONS[pillar.id]}
            <span>{pillar.tag}</span>
          </div>
          <h3 className="pillar-title">{pillar.title}</h3>
          <p className="card-text">{pillar.description}</p>
        </div>
      ))}
    </div>
  );
}
