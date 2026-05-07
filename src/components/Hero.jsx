import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: '8rem 5vw 5rem',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background effects */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 60% 40%, rgba(124,106,247,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 80%, rgba(78,205,196,0.08) 0%, transparent 60%),
          radial-gradient(ellipse 40% 40% at 20% 20%, rgba(247,201,72,0.05) 0%, transparent 60%)
        `,
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '750px' }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(124,106,247,0.12)',
          border: '1px solid rgba(124,106,247,0.3)',
          color: '#a89cf7',
          padding: '0.4rem 1rem', borderRadius: '100px',
          fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.05em',
          marginBottom: '1.8rem',
          animation: 'fadeUp 0.6s ease both',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent)', display: 'inline-block',
            animation: 'pulse 2s infinite',
          }} />
          {t('hero.badge')}
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2.8rem, 6vw, 5rem)',
          lineHeight: 1.05, letterSpacing: '-2px',
          animation: 'fadeUp 0.6s 0.1s ease both',
        }}>
          {t('hero.title2')}{' '}
          <span style={{
            background: 'linear-gradient(135deg, #7c6af7 0%, #4ecdc4 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>{t('hero.title3')}</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          marginTop: '1.5rem', maxWidth: '540px',
          color: 'var(--muted)', fontSize: '1.05rem', fontWeight: 300,
          animation: 'fadeUp 0.6s 0.2s ease both',
        }}
          dangerouslySetInnerHTML={{ __html: t('hero.sub') }}
        />

        {/* CTAs */}
        <div style={{
          marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap',
          animation: 'fadeUp 0.6s 0.3s ease both',
        }}>
          <a href="#projects" className="btn-primary">{t('hero.cta_work')} ↓</a>
          <a href="/resume.pdf" download className="btn-outline">
            ⬇ {t('hero.cta_resume')}
          </a>
          <a href="#contact" className="btn-outline">{t('hero.cta_contact')}</a>
        </div>

        {/* Stats */}
        <div style={{
          marginTop: '3.5rem', display: 'flex', gap: '2.5rem', flexWrap: 'wrap',
          animation: 'fadeUp 0.6s 0.4s ease both',
        }}>
          {[
            { num: t('hero.stat1_num'), label: t('hero.stat1_label') },
            { num: t('hero.stat2_num'), label: t('hero.stat2_label') },
            { num: t('hero.stat3_num'), label: t('hero.stat3_label') },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontFamily: 'Syne, sans-serif', fontSize: '2rem',
                fontWeight: 800, letterSpacing: '-1px',
                background: 'linear-gradient(135deg, #fff, var(--muted))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{s.num}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '5vw',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        color: 'var(--muted)', fontSize: '0.78rem', letterSpacing: '0.08em',
        textTransform: 'uppercase', animation: 'fadeUp 0.6s 0.6s ease both',
      }}>
        <div style={{
          width: 40, height: 1, background: 'var(--muted)',
          position: 'relative', overflow: 'hidden',
        }}>
          <style>{`
            @keyframes slideLine { to { left: 100%; } }
          `}</style>
          <div style={{
            position: 'absolute', top: 0, left: '-100%',
            width: '100%', height: '100%',
            background: 'var(--accent)',
            animation: 'slideLine 1.5s infinite',
          }} />
        </div>
        Scroll
      </div>
    </section>
  )
}
