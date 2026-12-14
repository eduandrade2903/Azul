import { ReactNode, useState } from 'react';
import { Code2, Database, Layers, Server, Workflow } from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, ReactNode> = {
  backend: <Server size={15} aria-hidden="true" />,
  frontend: <Code2 size={15} aria-hidden="true" />,
  database: <Database size={15} aria-hidden="true" />,
  devops: <Layers size={15} aria-hidden="true" />,
  methods: <Workflow size={15} aria-hidden="true" />,
};

export function AboutAndSkills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">// 01. Sobre Mim &amp; Stack Técnica</span>
          <h2 className="section-title">Código limpo com visão de produção</h2>
          <p className="section-subtitle">
            Formação sólida em desenvolvimento aliada à experiência prática em infraestrutura, redes e cloud.
          </p>
        </div>

        <div className="about-grid">
          <div className="card bio-card">
            {PROFILE.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div>
            <div className="skills-filter" role="tablist" aria-label="Filtrar categoria de habilidades">
              <button
                type="button"
                className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                Todas
              </button>
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`filter-pill ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="skills-groups">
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
      </div>
    </section>
  );
}
