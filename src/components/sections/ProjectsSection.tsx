import { projects, type Project } from "../../data/portfolio"
import { handleSpotlightMove } from "../../utils/spotlight"

type AppId = NonNullable<Project["appId"]>

interface ProjectsSectionProps {
  activeSkill: string | null
  onOpenApp: (appId: AppId) => void
}

export function ProjectsSection({ activeSkill, onOpenApp }: ProjectsSectionProps) {
  return (
    <section id="proyek" className="gp-section">
      <div className="gp-section-head" data-reveal>
        <span className="gp-index">02 / Proyek Pilihan</span>
        <h2 className="gp-section-title">
          Beberapa karya yang pernah saya <em className="gp-serif-italic">bangun</em>.
        </h2>
      </div>
      <div className="gp-projects" data-stagger>
        {projects.map((project) => {
          const matches =
            !activeSkill ||
            project.tags.some(
              (t) => activeSkill.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(activeSkill.toLowerCase()),
            )
          return (
            <article
              key={project.number}
              className={matches ? "gp-card" : "gp-card is-dimmed"}
              data-card
              onMouseMove={handleSpotlightMove}
            >
              <div className="gp-card-top">
                <span className="gp-card-num">{project.number} · {project.category}</span>
                <span className="gp-card-year">{project.year}</span>
              </div>
              <h3 className="gp-card-title">{project.title}</h3>
              <p className="gp-card-desc">{project.description}</p>
              <div className="gp-card-foot">
                <div className="gp-card-tags">
                  {project.tags.map((tag) => <span key={tag} className="gp-tag">{tag}</span>)}
                </div>
                {(project.appId || project.href || project.repo) && (
                  <div className="gp-card-links">
                    {project.appId && (
                      <button
                        type="button"
                        className="gp-card-app-btn"
                        onClick={() => onOpenApp(project.appId!)}
                      >
                        Buka App ↗
                      </button>
                    )}
                    {project.href && (
                      <a href={project.href} target="_blank" rel="noreferrer">Demo ↗</a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
