import { useTranslation } from 'react-i18next'

const SKILL_LAYERS = [
  {
    number: '01',
    title: { fr: 'Interfaces', en: 'Interface craft', ar: 'Interface craft' },
    text: {
      fr: 'Je construis des ecrans clairs, responsives et intentionnels.',
      en: 'I shape screens that feel clear, responsive, and intentional.',
      ar: 'I shape screens that feel clear, responsive, and intentional.',
    },
    tools: ['Angular', 'React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    number: '02',
    title: { fr: 'Logique systeme', en: 'System logic', ar: 'System logic' },
    text: {
      fr: 'Je relie les donnees, APIs, authentification et regles metier dans des parcours fiables.',
      en: 'I connect data, APIs, authentication, and business rules into reliable flows.',
      ar: 'I connect data, APIs, authentication, and business rules into reliable flows.',
    },
    tools: ['Spring Boot', 'Node.js', 'Symfony', 'Laravel'],
  },
  {
    number: '03',
    title: { fr: 'Livraison', en: 'Delivery rhythm', ar: 'Delivery rhythm' },
    text: {
      fr: 'J aime les pipelines, le monitoring et les livraisons repetables.',
      en: 'I like the quiet confidence of pipelines, monitoring, and repeatable releases.',
      ar: 'I like the quiet confidence of pipelines, monitoring, and repeatable releases.',
    },
    tools: ['Docker', 'Jenkins', 'GitLab CI', 'GitHub Actions', 'Prometheus', 'Grafana', 'SonarQube'],
  },
  {
    number: '04',
    title: { fr: 'Qualite et support', en: 'Quality and support', ar: 'Quality and support' },
    text: {
      fr: 'Je documente, teste, depanne et rends les workflows techniques compréhensibles.',
      en: 'I document, test, troubleshoot, and keep technical workflows understandable for real users.',
      ar: 'I document, test, troubleshoot, and keep technical workflows understandable for real users.',
    },
    tools: ['Docusaurus', 'Postman', 'Swagger', 'Jira', 'ClickUp', 'QA Testing'],
  },
  {
    number: '05',
    title: { fr: 'Intelligence utile', en: 'Useful intelligence', ar: 'Useful intelligence' },
    text: {
      fr: 'Quand un produit a besoin d automatisation, extraction ou analyse, j utilise Python.',
      en: 'When the product needs automation, extraction, or analysis, I bring Python into the story.',
      ar: 'When the product needs automation, extraction, or analysis, I bring Python into the story.',
    },
    tools: ['Python', 'Tesseract OCR', 'spaCy NLP', 'Scrapy', 'Power BI', 'SQL', 'MongoDB'],
  },
]

export default function Skills() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language in { fr: 1, en: 1, ar: 1 } ? i18n.language : 'en'

  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <p className="section-label">{t('skills.label')}</p>
        <h2 className="section-title">{t('skills.title')}</h2>
      </div>

      <div className="skill-layers">
        {SKILL_LAYERS.map((layer) => (
          <article className="skill-layer" key={layer.number}>
            <div className="skill-number">{layer.number}</div>
            <div className="skill-body">
              <h3>{layer.title[lang]}</h3>
              <p>{layer.text[lang]}</p>
              <div className="skill-tools">
                {layer.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
