import { useState } from 'react';
import { ExternalLink, Github, Lock, Network } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ArchitectureModal } from './ArchitectureModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">// 04. Projetos em Destaque</span>
          <h2 className="section-title">Estudos de Caso &amp; Arquitetura</h2>
          <p className="section-subtitle">
            Sistemas corporativos em produção (código privado com diagrama de arquitetura e simulação interativa) e projetos open source/acadêmicos.
          </p>
        </div>

        <div className="grid-2">
          {PROJECTS.map((project) => (
            <article key={project.id} className="card project-card">
              <div>
                <div className="project-top">
                  <div>
                    <div className="project-context">
                      {project.number} • {project.context}
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                  </div>

                  <span className={`project-badge ${project.visibility}`}>
                    {project.visibility === 'corporate' ? (
                      <Lock size={12} aria-hidden="true" />
                    ) : (
                      <Github size={12} aria-hidden="true" />
                    )}
                    <span>{project.visibilityLabel}</span>
                  </span>
                </div>

                <p className="card-text">{project.summary}</p>

                {project.subcases ? (
                  <div className="project-subcases">
                    {project.subcases.map((sub) => (
                      <div key={sub.title} className="subcase-item">
                        <strong>{sub.title}</strong>
                        <span>{sub.description}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="project-details">
                    {project.problem && (
                      <div>
                        <strong>O Problema:</strong> {project.problem}
                      </div>
                    )}
                    {project.solution && (
                      <div>
                        <strong>A Solução:</strong> {project.solution}
                      </div>
                    )}
                  </div>
                )}

                <div className="project-details">
                  <div>
                    <strong>Impacto:</strong> {project.impact}
                  </div>
                </div>
              </div>

              <div className="project-footer">
                <div className="badge-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.flowDiagram && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Network size={14} aria-hidden="true" />
                      <span>
                        {project.demoType === 'batch-hr' ? 'Ver Arquitetura' : 'Ver Arquitetura & Demo'}
                      </span>
                    </button>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>Repositório GitHub</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
