import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'ar', label: 'AR', flag: '🇹🇳' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLang = (code) => {
    i18n.changeLanguage(code)
    setMenuOpen(false)
  }

  const navLinks = [
    { href: '#skills', label: t('nav.skills') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1rem 5vw',
      background: scrolled ? 'rgba(10,10,15,0.92)' : 'rgba(10,10,15,0.6)',
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
      transition: 'all 0.3s',
    }}>
      {/* Logo */}
      <a href="#" style={{
        fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem',
        background: 'linear-gradient(135deg, #7c6af7, #4ecdc4)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>EB.</a>

      {/* Desktop nav */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }}
        className="desktop-nav">
        {navLinks.map(l => (
          <li key={l.href}>
            <a href={l.href} style={{
              color: 'var(--muted)', fontSize: '0.88rem', fontWeight: 500,
              letterSpacing: '0.02em', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{l.label}</a>
          </li>
        ))}
      </ul>

      {/* Right side: lang switcher + hire */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Language switcher */}
        <div style={{ display: 'flex', gap: '0.3rem' }}>
          {LANGS.map(lang => (
            <button key={lang.code} onClick={() => switchLang(lang.code)}
              title={lang.flag}
              style={{
                background: i18n.language === lang.code ? 'rgba(124,106,247,0.2)' : 'transparent',
                border: `1px solid ${i18n.language === lang.code ? 'rgba(124,106,247,0.5)' : 'rgba(255,255,255,0.1)'}`,
                color: i18n.language === lang.code ? '#a89cf7' : 'var(--muted)',
                padding: '0.3rem 0.6rem',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'DM Sans, sans-serif',
              }}>
              {lang.label}
            </button>
          ))}
        </div>

        <a href="#contact" style={{
          background: 'var(--accent)', color: '#fff',
          padding: '0.45rem 1.1rem', borderRadius: '100px',
          fontSize: '0.85rem', fontWeight: 500,
          transition: 'opacity 0.2s',
        }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >{t('nav.hire')}</a>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
