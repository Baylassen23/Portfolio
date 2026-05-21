import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer style={{
      padding: '2rem 5vw', textAlign: 'center',
      borderTop: '1px solid var(--border)',
      fontSize: '0.8rem', color: 'var(--muted)',
    }}>
      <p>
        {t('footer.built')} <strong style={{ color: 'var(--text)' }}>Elabed Baylassen</strong>
        {' - '}
        <a href="mailto:baylassenelabed03@gmail.com" style={{ color: 'var(--accent)' }}>baylassenelabed03@gmail.com</a>
        {' - '}
        {t('footer.location')} - {t('footer.open')}
      </p>
    </footer>
  )
}
