import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'fr', label: 'FR', title: 'Français' },
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'ar', label: 'AR', title: 'Arabic' },
]

function Icon({ name }) {
  const icons = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></>,
    moon: <path d="M21 14.8A8.2 8.2 0 0 1 9.2 3 7 7 0 1 0 21 14.8Z" />,
    volume: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16 9.5a4 4 0 0 1 0 5" /></>,
    muted: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m19 9-4 4M15 9l4 4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

export default function Navbar({ theme, soundOn, onToggleTheme, onToggleSound }) {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const activeLang = LANGS.find((lang) => lang.code === i18n.language) || LANGS[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLang = (code) => {
    i18n.changeLanguage(code)
    setLangOpen(false)
  }

  const navLinks = [
    { href: '#story', label: t('nav.story') },
    { href: '#skills', label: t('nav.skills') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <nav className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#" className="brand-mark">Baylassen.</a>

      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <button className="icon-button" onClick={onToggleSound} type="button" aria-label={t('nav.toggle_sound')}>
          <Icon name={soundOn ? 'volume' : 'muted'} />
        </button>
        <button className="icon-button" onClick={onToggleTheme} type="button" aria-label={t('nav.toggle_theme')}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>

        <div className="language-menu">
          <button
            className="language-trigger"
            type="button"
            onClick={() => setLangOpen((open) => !open)}
            aria-expanded={langOpen}
            aria-label={t('nav.change_language')}
          >
            <Icon name="globe" />
            <span>{activeLang.label}</span>
            <Icon name="chevron" />
          </button>

          {langOpen && (
            <div className="language-popover">
              {LANGS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => switchLang(lang.code)}
                  className={activeLang.code === lang.code ? 'active' : ''}
                >
                  <span>{lang.title}</span>
                  <strong>{lang.label}</strong>
                </button>
              ))}
            </div>
          )}
        </div>

        <a href="#contact" className="nav-hire">{t('nav.hire')}</a>
      </div>
    </nav>
  )
}
