import { useTranslation } from 'react-i18next'
import projects from '../data/projects.json'

const PROJECT_META = {
  'sms-api-docs': {
    role: { fr: 'Qualite API', en: 'API quality', ar: 'API quality' },
    mood: { fr: 'documentation et tests', en: 'documentation and testing', ar: 'documentation and testing' },
    accent: '#7aa7ff',
  },
  'gitlab-devops': {
    role: { fr: 'Automatisation DevOps', en: 'DevOps automation', ar: 'DevOps automation' },
    mood: { fr: 'CI/CD et monitoring', en: 'CI/CD and monitoring', ar: 'CI/CD and monitoring' },
    accent: 'var(--accent3)',
  },
  'support-ai-agent': {
    role: { fr: 'Automatisation support', en: 'Support automation', ar: 'Support automation' },
    mood: { fr: 'operations assistees par IA', en: 'AI-assisted operations', ar: 'AI-assisted operations' },
    accent: 'var(--accent2)',
  },
  redboost: {
    role: { fr: 'Plateforme produit', en: 'Product platform', ar: 'Product platform' },
    mood: { fr: 'ecosysteme startup', en: 'startup ecosystem', ar: 'startup ecosystem' },
    accent: 'var(--accent)',
  },
  dental: {
    role: { fr: 'Outil workflow', en: 'Workflow tool', ar: 'Workflow tool' },
    mood: { fr: 'coordination sante', en: 'healthcare coordination', ar: 'healthcare coordination' },
    accent: 'var(--accent2)',
  },
  devops: {
    role: { fr: 'Systeme de livraison', en: 'Release system', ar: 'Release system' },
    mood: { fr: 'automatisation et monitoring', en: 'automation and monitoring', ar: 'automation and monitoring' },
    accent: 'var(--accent3)',
  },
  fitness: {
    role: { fr: 'App mobile', en: 'Mobile app', ar: 'Mobile app' },
    mood: { fr: 'operations en equipe', en: 'team-built operations', ar: 'team-built operations' },
    accent: '#7bd88f',
  },
  events: {
    role: { fr: 'Systeme de planification', en: 'Planning system', ar: 'Planning system' },
    mood: { fr: 'logistique artistique', en: 'artistic logistics', ar: 'artistic logistics' },
    accent: '#ff7aa2',
  },
  internship: {
    role: { fr: 'Plateforme processus', en: 'Process platform', ar: 'Process platform' },
    mood: { fr: 'recrutement etudiant', en: 'student recruitment', ar: 'student recruitment' },
    accent: '#7aa7ff',
  },
}

export default function Projects() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'en'

  return (
    <section id="projects" className="projects-section">
      <div className="projects-heading">
        <p className="section-label">{t('projects.label')}</p>
        <h2 className="section-title">{t('projects.title')}</h2>
      </div>

      <div className="project-gallery">
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} lang={lang} t={t} />
        ))}
      </div>
    </section>
  )
}

function ProjectPanel({ project, index, lang, t }) {
  const meta = PROJECT_META[project.id] || PROJECT_META.redboost

  return (
    <article className="project-panel" style={{ '--project-accent': meta.accent }}>
      <div className="project-visual">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <strong>{meta.role[lang]}</strong>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span>{typeof project.year === 'object' ? project.year[lang] : project.year}</span>
          <span>{meta.mood[lang]}</span>
        </div>
        <h3>{project.title[lang]}</h3>
        <p>{project.description[lang]}</p>

        {project.impact && (
          <div className="project-impact">
            <span>{t('projects.impact')}</span>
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
