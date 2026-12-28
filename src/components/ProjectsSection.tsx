import { useState } from 'react';
import { ExternalLink, Github, Lock, Network, Play } from 'lucide-react';
import { Lang, PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';
import { ArchitectureModal } from './ArchitectureModal';

interface ProjectsSectionProps {
  lang: Lang;
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { projects, ui } = PORTFOLIO_DATA[lang];

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{ui.projectsTitle}</h2>
          <p className="section-subtitle">{ui.projectsSubtitle}</p>
        </div>

        <div className="grid-2">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`card project-card ${index === 0 ? 'featured' : ''}`}
            >
              <div>
                <div className="project-top">
                  <div>
                    <div className="project-context">
                      {project.number} • {project.context}
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                  </div>

                  <span className={`project-badge ${project.badgeType}`}>
                    {project.badgeType === 'corporate' ? (
                      <Lock size={12} aria-hidden="true" />
                    ) : project.badgeType === 'demo' ? (
                      <Play size={12} aria-hidden="true" />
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
                        <strong>{ui.problemLabel}</strong> {project.problem}
                      </div>
                    )}
                    {project.solution && (
                      <div>
                        <strong>{ui.solutionLabel}</strong> {project.solution}
                      </div>
                    )}
                  </div>
                )}

                <div className="project-details">
                  <div>
                    <strong>{ui.impactLabel}</strong> {project.impact}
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
                        {project.demoType === 'batch-hr'
                          ? ui.viewArchitecture
                          : ui.viewArchitectureDemo}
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
                      <span>{ui.githubRepo}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ArchitectureModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
