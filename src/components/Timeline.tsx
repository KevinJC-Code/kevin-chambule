import { timeline } from '../data/timeline'

function Timeline() {
  return (
    <section id="percurso">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Percurso</span>
          <h2>Uma jornada de aprendizagem contínua.</h2>
          <p>Marcos que ajudaram a construir a forma como penso e programo.</p>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="tl-item" key={`${item.year}-${item.title}`}>
              <div className="tl-year">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline
