import { KeyboardEvent, ReactNode, useRef, useState } from 'react';
import { Activity, ClipboardCheck, Code2, Database, FileCode2, Layers, Server, Workflow } from 'lucide-react';
import { Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface AboutAndSkillsProps {
  lang: Lang;
}

const CATEGORY_ICONS: Record<string, ReactNode> = {
  backend: <Server size={15} aria-hidden="true" />,
  frontend: <Code2 size={15} aria-hidden="true" />,
  database: <Database size={15} aria-hidden="true" />,
  devops: <Layers size={15} aria-hidden="true" />,
  methods: <Workflow size={15} aria-hidden="true" />,
};

const PILLAR_ICONS: Record<string, ReactNode> = {
  traceability: <ClipboardCheck size={16} aria-hidden="true" />,
  diagnostics: <Activity size={16} aria-hidden="true" />,
  'agile-docs': <FileCode2 size={16} aria-hidden="true" />,
};

export function AboutAndSkills({ lang }: AboutAndSkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { profile, skills, pillars, ui } = PORTFOLIO_DATA[lang];

  const tabItems = [
    { id: 'all', label: ui.filterAll },
    ...skills.map((cat) => ({ id: cat.id, label: cat.shortLabel })),
  ];

  const visibleCategories =
    activeCategory === 'all' ? skills : skills.filter((cat) => cat.id === activeCategory);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % tabItems.length
        : (index - 1 + tabItems.length) % tabItems.length;
    setActiveCategory(tabItems[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{ui.aboutTitle}</h2>
          <p className="section-subtitle">{ui.aboutSubtitle}</p>
        </div>

        <div className="about-grid">
          <div className="card bio-card">
            {profile.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div>
            <div className="skills-filter" role="tablist" aria-label={ui.filterAriaLabel}>
              {tabItems.map((tab, index) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls="skills-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`filter-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => setActiveCategory(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id="skills-tabpanel"
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeCategory}`}
              className="skills-groups"
            >
              {visibleCategories.map((category) => (
                <div key={category.id} className="skill-group">
                  <h3 className="skill-group-title">
                    {CATEGORY_ICONS[category.id]}
                    <span>{category.title}</span>
                  </h3>
                  <div className="badge-list">
                    {category.items.map((item) => (
                      <span key={item} className="tech-badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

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
      </div>
    </section>
  );
}
