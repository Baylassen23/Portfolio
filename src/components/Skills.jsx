const SKILL_LAYERS = [
  {
    number: '01',
    title: 'Interface craft',
    text: 'I shape screens that feel clear, responsive, and intentional.',
    tools: ['Angular', 'React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    number: '02',
    title: 'System logic',
    text: 'I connect data, APIs, authentication, and business rules into reliable flows.',
    tools: ['Spring Boot', 'Node.js', 'Symfony', 'Laravel'],
  },
  {
    number: '03',
    title: 'Delivery rhythm',
    text: 'I like the quiet confidence of pipelines, monitoring, and repeatable releases.',
    tools: ['Docker', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'SonarQube'],
  },
  {
    number: '04',
    title: 'Useful intelligence',
    text: 'When the product needs automation, extraction, or analysis, I bring Python into the story.',
    tools: ['Python', 'Tesseract OCR', 'spaCy NLP', 'Scrapy', 'SQL', 'MongoDB'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <p className="section-label">How I build</p>
        <h2 className="section-title">Not a stack list. A way of moving from idea to shipped product.</h2>
      </div>

      <div className="skill-layers">
        {SKILL_LAYERS.map((layer) => (
          <article className="skill-layer" key={layer.number}>
            <div className="skill-number">{layer.number}</div>
            <div className="skill-body">
              <h3>{layer.title}</h3>
              <p>{layer.text}</p>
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
