import { useTranslation } from 'react-i18next'
import projects from '../data/projects.json'

const COLOR_MAP = {
  purple: { bg: 'rgba(124,106,247,0.12)', text: '#a89cf7', border: 'rgba(124,106,247,0.2)' },
  teal:   { bg: 'rgba(78,205,196,0.12)',  text: '#5dcfc7', border: 'rgba(78,205,196,0.2)' },
  amber:  { bg: 'rgba(247,201,72,0.12)',  text: '#e8bf5a', border: 'rgba(247,201,72,0.2)' },
  green:  { bg: 'rgba(78,205,100,0.12)',  text: '#7eda7e', border: 'rgba(78,205,100,0.2)' },
  coral:  { bg: 'rgba(240,80,80,0.12)',   text: '#e07070', border: 'rgba(240,80,80,0.2)' },
  blue:   { bg: 'rgba(55,138,221,0.15)',  text: '#6baee8', border: 'rgba(55,138,221,0.2)' },
}

export default function Projects() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'fr'

  return (
    <section id="projects" style={{ background: 'var(--bg2)' }}>
      <div className="section-label">{t('projects.label')}</div>
      <div className="section-title">{t('projects.title')}</div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.2rem',
      }}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} lang={lang} t={t} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, lang, t }) {
  const c = COLOR_MAP[project.color] || COLOR_MAP.purple

  const handlePreview = () => {
    if (project.previewUrl) {
      window.open(project.previewUrl, '_blank', 'noopener')
    } else if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener')
    }
  }

  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      padding: '1.8rem',
      transition: 'border-color 0.2s, transform 0.2s',
      display: 'flex', flexDirection: 'column',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: c.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem',
        }}>{project.icon}</div>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{project.year}</span>
      </div>

      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.6rem' }}>
        {project.title[lang]}
      </div>

      <div style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '1.2rem', flex: 1 }}>
        {project.description[lang]}
      </div>

      {/* Stack tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
        {project.stack.map(s => (
          <span key={s} style={{
            fontSize: '0.72rem', padding: '0.25rem 0.7rem',
            borderRadius: '100px', fontWeight: 500,
            background: c.bg, color: c.text, border: `1px solid ${c.border}`,
          }}>{s}</span>
        ))}
      </div>

      {/* Impact */}
      {project.impact && (
        <div style={{
          fontSize: '0.75rem', color: 'var(--accent2)',
          background: 'rgba(78,205,196,0.08)', border: '1px solid rgba(78,205,196,0.15)',
          padding: '0.4rem 0.8rem', borderRadius: '8px', marginBottom: '1rem',
        }}>
          ✦ {project.impact[lang]}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <button onClick={handlePreview}
          style={{
            flex: 1, padding: '0.6rem 0', borderRadius: '100px',
            background: c.bg, border: `1px solid ${c.border}`,
            color: c.text, fontSize: '0.82rem', fontWeight: 600,
            cursor: 'pointer', transition: 'opacity 0.2s',
            fontFamily: 'DM Sans, sans-serif',
          }}
          onMouseEnter={e => e.target.style.opacity = '0.75'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          {project.previewUrl ? `🔗 ${t('projects.preview')}` : '💻 GitHub'}
        </button>
      </div>
    </div>
  )
}
