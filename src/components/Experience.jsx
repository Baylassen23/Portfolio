import { useTranslation } from 'react-i18next'
import experiences from '../data/experience.json'

export default function Experience() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'fr'

  return (
    <section id="experience">
      <div className="section-label">{t('experience.label')}</div>
      <div className="section-title">{t('experience.title')}</div>
      <div style={{ position: 'relative', maxWidth: '780px' }}>
        <div style={{
          position: 'absolute', left: 18, top: 0, bottom: 0, width: 1,
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
        }} />
        {experiences.map((exp, i) => (
          <TimelineItem key={exp.id} exp={exp} lang={lang} t={t} delay={i * 0.08} />
        ))}
      </div>
    </section>
  )
}

function TimelineItem({ exp, lang, t, delay }) {
  return (
    <div style={{
      display: 'flex', gap: '2rem', marginBottom: '3rem',
      animation: `fadeUp 0.5s ${delay}s ease both`,
    }}>
      <div style={{
        flexShrink: 0, width: 37, height: 37, borderRadius: '50%',
        background: 'var(--bg3)', border: '2px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.9rem', position: 'relative', zIndex: 1,
        transition: 'border-color 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >{exp.icon}</div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
          {exp.date[lang]}
        </div>
        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.15rem' }}>
          {exp.role[lang]}
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.8rem' }}>
          {exp.company}
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.7 }}>
          {exp.desc[lang]}
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
          marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--accent2)',
          background: 'rgba(78,205,196,0.1)', border: '1px solid rgba(78,205,196,0.2)',
          padding: '0.25rem 0.7rem', borderRadius: '100px',
        }}>
          {t('experience.impact')}: {exp.impact[lang]}
        </div>
      </div>
    </div>
  )
}
