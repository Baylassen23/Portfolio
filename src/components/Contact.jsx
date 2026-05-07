import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'

// ⚠️  REPLACE THIS with your actual Formspree form ID
// 1. Go to https://formspree.io → Create account → New Form
// 2. Copy your form endpoint ID (looks like "xpwzgkqr")
// 3. Replace "YOUR_FORMSPREE_ID" below
const FORMSPREE_ID = 'xpqbjded'

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '0.85rem 1rem',
  color: 'var(--text)',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  fontFamily: 'DM Sans, sans-serif',
}

export default function Contact() {
  const { t } = useTranslation()
  const fileRef = useRef()
  const [form, setForm] = useState({ name: '', email: '', company: '', subject: '', message: '' })
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleFile = (e) => {
    const f = e.target.files[0]
    if (f) setFile(f)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (FORMSPREE_ID === 'YOUR_FORMSPREE_ID') {
      alert('⚠️ Please set your Formspree ID in src/components/Contact.jsx')
      return
    }
    setStatus('sending')

    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => data.append(k, v))
      if (file) data.append('attachment', file)

      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', company: '', subject: '', message: '' })
        setFile(null)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ background: 'var(--bg2)' }}>
      <div style={{
        maxWidth: '700px',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '24px', padding: '3.5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,106,247,0.12), transparent)',
          pointerEvents: 'none',
        }} />

        <div className="section-label">{t('contact.label')}</div>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '2rem', letterSpacing: '-1px', marginBottom: '0.75rem',
        }}>{t('contact.title')}</div>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          {t('contact.sub')}
        </p>

        {status === 'success' ? (
          <div style={{
            padding: '2rem', textAlign: 'center',
            background: 'rgba(78,205,196,0.1)', border: '1px solid rgba(78,205,196,0.2)',
            borderRadius: '16px',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>✅</div>
            <div style={{ color: 'var(--accent2)', fontWeight: 600 }}>{t('contact.success')}</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Row: name + email */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['name', 'email'].map(field => (
                <div key={field}>
                  <label style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'block', marginBottom: '0.4rem' }}>
                    {t(`contact.${field}`)} {field === 'email' || field === 'name' ? '*' : ''}
                  </label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required={field !== 'company'}
                    placeholder={t(`contact.${field}`)}
                    style={{
                      ...inputStyle,
                      borderColor: focused === field ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                    }}
                    onFocus={() => setFocused(field)}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              ))}
            </div>

            {/* Row: company + subject */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['company', 'subject'].map(field => (
                <div key={field}>
                  <label style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'block', marginBottom: '0.4rem' }}>
                    {t(`contact.${field}`)}
                  </label>
                  <input
                    type="text"
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    placeholder={t(`contact.${field}`)}
                    style={{
                      ...inputStyle,
                      borderColor: focused === field ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                    }}
                    onFocus={() => setFocused(field)}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              ))}
            </div>

            {/* Message */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'block', marginBottom: '0.4rem' }}>
                {t('contact.message')} *
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder={t('contact.message')}
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                  borderColor: focused === 'message' ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                }}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
              />
            </div>

            {/* File attachment */}
            <div>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFile}
                style={{ display: 'none' }}
                id="file-upload"
              />
              <button type="button"
                onClick={() => fileRef.current.click()}
                style={{
                  background: 'transparent',
                  border: '1px dashed rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  color: 'var(--muted)', fontSize: '0.85rem',
                  cursor: 'pointer', width: '100%',
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  transition: 'border-color 0.2s',
                  fontFamily: 'DM Sans, sans-serif',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                📎 {file ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)` : 'Joindre un fichier (optionnel)'}
                {file && (
                  <span onClick={(ev) => { ev.stopPropagation(); setFile(null) }}
                    style={{ marginLeft: 'auto', color: '#e07070', cursor: 'pointer' }}>✕</span>
                )}
              </button>
            </div>

            {status === 'error' && (
              <div style={{
                padding: '0.75rem 1rem', borderRadius: '10px',
                background: 'rgba(240,80,80,0.1)', border: '1px solid rgba(240,80,80,0.2)',
                color: '#e07070', fontSize: '0.85rem',
              }}>{t('contact.error')}</div>
            )}

            <button type="submit" disabled={status === 'sending'}
              className="btn-primary"
              style={{ marginTop: '0.5rem', justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}>
              {status === 'sending' ? t('contact.sending') : `✉️ ${t('contact.send')}`}
            </button>
          </form>
        )}

        {/* Direct contact links */}
        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '1rem' }}>{t('contact.or')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { icon: '✉️', label: 'Email', value: 'baylassenelabed03@gmail.com', href: 'mailto:baylassenelabed03@gmail.com' },
              { icon: '📞', label: 'Téléphone', value: '+216 58 844 006', href: 'tel:+21658844006' },
              { icon: '💻', label: 'GitHub', value: 'github.com/baylassen-elabed', href: 'https://github.com/baylassen-elabed' },
            ].map(link => (
              <a key={link.href} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px', padding: '0.85rem 1.1rem',
                  transition: 'border-color 0.2s, background 0.2s',
                  color: 'var(--text)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{link.icon}</span>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{link.label}</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{link.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
