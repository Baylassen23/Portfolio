import { useTranslation } from 'react-i18next'

const EDU = [
  { icon: '🎓', date: { fr: '2022 – Présent', en: '2022 – Present', ar: '2022 – الحاضر' }, degree: { fr: 'Ingénierie en Architecture Logicielle', en: 'Engineering in Software Architecture', ar: 'هندسة هندسة البرمجيات' }, school: 'Esprit — École Supérieure Privée d\'Ingénierie et de Technologie' },
  { icon: '📚', date: { fr: '2019 – 2022', en: '2019 – 2022', ar: '2019 – 2022' }, degree: { fr: 'Licence en Génie Logiciel & Systèmes d\'Information', en: 'Bachelor\'s in Software Engineering & Information Systems', ar: 'ليسانس في هندسة البرمجيات' }, school: 'ESSTHS — Hammam Sousse' },
  { icon: '🏫', date: { fr: '2018 – 2019', en: '2018 – 2019', ar: '2018 – 2019' }, degree: { fr: 'Baccalauréat Sciences Expérimentales', en: 'Baccalaureate in Experimental Sciences', ar: 'بكالوريا علوم تجريبية' }, school: 'Lycée Houcine Bouzaine, Gafsa' },
]

const LANGS = [
  { flag: '🇦🇷', name: 'العربية', level: 'ar' },
  { flag: '🇫🇷', name: 'Français', level: 'b2' },
  { flag: '🇬🇧', name: 'English', level: 'b2' },
]

export default function Education() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'fr'

  return (
    <section id="education">
      <div className="section-label">{t('education.label')}</div>
      <div className="section-title">{t('education.title')}</div>

      <div style={{ position: 'relative', maxWidth: '680px' }}>
        <div style={{
          position: 'absolute', left: 18, top: 0, bottom: 0, width: 1,
          background: 'linear-gradient(to bottom, var(--accent2), transparent)',
        }} />
        {EDU.map((e, i) => (
          <div key={i} style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem' }}>
            <div style={{
              flexShrink: 0, width: 37, height: 37, borderRadius: '50%',
              background: 'var(--bg3)', border: '2px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', position: 'relative', zIndex: 1,
            }}>{e.icon}</div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--accent2)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{e.date[lang]}</div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.2rem' }}>{e.degree[lang]}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{e.school}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div style={{ marginTop: '3rem' }}>
        <div className="section-label" style={{ marginBottom: '1rem' }}>{t('education.lang_label')}</div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {LANGS.map((l) => (
            <div key={l.name} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: '100px', padding: '0.6rem 1.2rem',
            }}>
              <span style={{ fontSize: '1.2rem' }}>{l.flag}</span>
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{l.name}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                {l.level === 'ar' ? t('education.native') : t('education.b2')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
