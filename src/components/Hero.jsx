import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import avatar from '../assets/baylassen-avatar.jpg'

export default function Hero({ soundOn, onToggleSound }) {
  const { t } = useTranslation()
  const [spark, setSpark] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const moveAvatar = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -16
    setTilt({ x: y.toFixed(2), y: x.toFixed(2) })
  }

  const wakeAvatar = () => {
    setSpark(true)
    window.setTimeout(() => setSpark(false), 900)
  }

  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-badge">
            <span />
            {t('hero.badge')}
          </div>

          <p className="hero-kicker">{t('hero.kicker')}</p>
          <h2>{t('hero.headline')}</h2>

          <p
            className="hero-sub"
            dangerouslySetInnerHTML={{ __html: t('hero.sub') }}
          />

          <div className="hero-actions">
            <a href="#story" className="btn-primary">{t('hero.cta_story')}</a>
            <button className="btn-outline" type="button" onClick={onToggleSound}>
              {soundOn ? t('hero.sound_off') : t('hero.sound_on')}
            </button>
            <a href="/cv/Elabed_Baylassen_CV_FR.pdf" download className="btn-outline">{t('hero.cta_cv_fr')}</a>
            <a href="/cv/Elabed_Baylassen_Resume_EN.pdf" download className="btn-outline">{t('hero.cta_cv_en')}</a>
          </div>

          <div className="proof-strip">
            <span>{t('hero.proof_frontend')}</span>
            <span>{t('hero.proof_backend')}</span>
            <span>{t('hero.proof_devops')}</span>
          </div>
        </div>

        <button
          className={`avatar-stage ${spark ? 'is-awake' : ''}`}
          type="button"
          aria-label={t('hero.avatar_label')}
          style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg` }}
          onPointerMove={moveAvatar}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          onClick={wakeAvatar}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="avatar-card">
            <img src={avatar} alt="Elabed Baylassen" />
            <div className="avatar-shine" />
            <div className="avatar-caption">
              <span>{t('hero.avatar_hint')}</span>
              <strong>{t('hero.avatar_caption')}</strong>
            </div>
          </div>
          <div className="floating-note note-a">{t('hero.note_a')}</div>
          <div className="floating-note note-b">{t('hero.note_b')}</div>
          <div className="floating-note note-c">{t('hero.note_c')}</div>
          <div className="spark spark-one" />
          <div className="spark spark-two" />
          <div className="spark spark-three" />
        </button>
      </div>

      <div className="hero-bottom">
        <div className="hero-stats">
          <div><strong>{t('hero.stat1_num')}</strong><span>{t('hero.stat1_label')}</span></div>
          <div><strong>{t('hero.stat2_num')}</strong><span>{t('hero.stat2_label')}</span></div>
          <div><strong>{t('hero.stat3_num')}</strong><span>{t('hero.stat3_label')}</span></div>
        </div>
        <a href="#contact" className="quiet-link">{t('hero.cta_contact')}</a>
      </div>
    </section>
  )
}
