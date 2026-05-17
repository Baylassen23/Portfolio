import { useTranslation } from 'react-i18next'
import projects from '../data/projects.json'

const PROJECT_META = {
  redboost: { role: 'Product platform', mood: 'startup ecosystem', accent: 'var(--accent)' },
  dental: { role: 'Workflow tool', mood: 'healthcare coordination', accent: 'var(--accent2)' },
  devops: { role: 'Release system', mood: 'automation and monitoring', accent: 'var(--accent3)' },
  fitness: { role: 'Mobile app', mood: 'team-built operations', accent: '#7bd88f' },
  events: { role: 'Planning system', mood: 'artistic logistics', accent: '#ff7aa2' },
  internship: { role: 'Process platform', mood: 'student recruitment', accent: '#7aa7ff' },
}

export default function Projects() {
  const { i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'en'

  return (
    <section id="projects" className="projects-section">
      <div className="projects-heading">
        <p className="section-label">Selected work</p>
        <h2 className="section-title">Projects as proof: each one solved a different kind of mess.</h2>
      </div>

      <div className="project-gallery">
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} lang={lang} />
        ))}
      </div>
    </section>
  )
}

function ProjectPanel({ project, index, lang }) {
  const meta = PROJECT_META[project.id] || PROJECT_META.redboost

  return (
    <article className="project-panel" style={{ '--project-accent': meta.accent }}>
      <div className="project-visual">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <strong>{meta.role}</strong>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span>{project.year}</span>
          <span>{meta.mood}</span>
        </div>
        <h3>{project.title[lang]}</h3>
        <p>{project.description[lang]}</p>

        {project.impact && (
          <div className="project-impact">
            <span>Impact</span>
            <strong>{project.impact[lang]}</strong>
          </div>
        )}

        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
