import { useTranslation } from 'react-i18next'

const SKILLS = [
  { icon: '⚡', color: '#7c6af7', name: 'Frontend', tags: ['Angular', 'React', 'Tailwind CSS', 'TypeScript'] },
  { icon: '🔧', color: '#4ecdc4', name: 'Backend', tags: ['Spring Boot', 'Node.js', 'Symfony', 'Laravel'] },
  { icon: '🚀', color: '#f7c948', name: 'DevOps & CI/CD', tags: ['Docker', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'SonarQube'] },
  { icon: '📱', color: '#e05b8a', name: 'Mobile', tags: ['Android Java', 'SQLite', 'Room'] },
  { icon: '🗄️', color: '#6adb6a', name: 'Bases de données', tags: ['SQL', 'MongoDB', 'SQLite'] },
  { icon: '🤖', color: '#ff8c42', name: 'IA / Data', tags: ['Tesseract OCR', 'spaCy NLP', 'Scrapy', 'Python'] },
]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" style={{ background: 'var(--bg2)' }}>
      <div className="section-label">{t('skills.label')}</div>
      <div className="section-title">{t('skills.title')}</div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
      }}>
        {SKILLS.map((s) => (
          <SkillCard key={s.name} {...s} />
        ))}
      </div>
    </section>
  )
}

function SkillCard({ icon, color, name, tags }) {
  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '1.5rem',
      transition: 'border-color 0.2s, transform 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
        e.currentTarget.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'none'
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: `${color}20`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem', marginBottom: '1rem',
      }}>{icon}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{name}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
    </div>
  )
}
