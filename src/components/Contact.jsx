import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const FORMSPREE_ID = 'xpqbjded'
const initialForm = { name: '', email: '', company: '', subject: '', message: '' }

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [focused, setFocused] = useState(null)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      const data = new FormData()
      Object.entries(form).forEach(([key, value]) => data.append(key, value))

      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setStatus('success')
        setForm(initialForm)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-scene">
        <div className="contact-copy">
          <p className="section-label">{t('contact.label')}</p>
          <h2>{t('contact.heading')}</h2>
          <p>{t('contact.sub')}</p>

          <div className="contact-notes">
            <a href="mailto:baylassenelabed03@gmail.com">
              <span>{t('contact.email_label')}</span>
              <strong>baylassenelabed03@gmail.com</strong>
            </a>
            <a href="tel:+21658844006">
              <span>{t('contact.phone_label')}</span>
              <strong>+216 58 844 006</strong>
              <small>{t('contact.phone_time')}</small>
            </a>
          </div>
        </div>

        <div className="contact-panel">
          <div className="contact-panel-top">
            <span>{t('contact.panel_title')}</span>
            <span>{status === 'sending' ? t('contact.sending_short') : t('contact.ready')}</span>
          </div>

          {status === 'success' ? (
            <div className="contact-success">
              <span>{t('contact.sent')}</span>
              <strong>{t('contact.success')}</strong>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <Field name="name" label={t('contact.name')} value={form.name} onChange={handleChange} focused={focused} setFocused={setFocused} required />
                <Field name="email" label={t('contact.email')} type="email" value={form.email} onChange={handleChange} focused={focused} setFocused={setFocused} required />
              </div>

              <div className="form-grid">
                <Field name="company" label={t('contact.company')} value={form.company} onChange={handleChange} focused={focused} setFocused={setFocused} />
                <Field name="subject" label={t('contact.subject')} value={form.subject} onChange={handleChange} focused={focused} setFocused={setFocused} />
              </div>

              <label className="form-field">
                <span>{t('contact.message')} *</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder={t('contact.message_placeholder')}
                  className={focused === 'message' ? 'is-focused' : ''}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                />
              </label>

              <div className="contact-form-bottom">
                <button type="submit" disabled={status === 'sending'} className="btn-primary contact-submit">
                  {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </button>
              </div>

              {status === 'error' && <div className="contact-error">{t('contact.error')}</div>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({ name, type = 'text', value, onChange, focused, setFocused, label, required = false }) {
  return (
    <label className="form-field">
      <span>{label} {required ? '*' : ''}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={label}
        className={focused === name ? 'is-focused' : ''}
        onFocus={() => setFocused(name)}
        onBlur={() => setFocused(null)}
      />
    </label>
  )
}
