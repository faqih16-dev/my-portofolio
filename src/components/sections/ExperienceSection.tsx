import { education, timeline } from "../../data/portfolio"
import { handleSpotlightMove } from "../../utils/spotlight"

export function ExperienceSection() {
  return (
    <section id="pengalaman" className="gp-section">
      <div className="gp-section-head" data-reveal>
        <span className="gp-index">04 / Perjalanan</span>
        <h2 className="gp-section-title">
          Pengalaman belajar dan <em className="gp-serif-italic">membangun</em>.
        </h2>
      </div>
      <div className="gp-timeline" data-timeline data-stagger>
        <div className="gp-timeline-line" data-timeline-line aria-hidden="true" />
        {timeline.map((item) => (
          <article key={item.title} className="gp-timeline-item" data-card>
            <div className="gp-timeline-period">{item.period}</div>
            <div className="gp-timeline-content">
              <h3>{item.title}</h3>
              <span className="gp-timeline-org">{item.org}</span>
              <p>{item.description}</p>
              <ul>
                {item.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {education.length > 0 && (
        <div className="gp-edu-grid" data-stagger>
          {education.map((edu) => (
            <article key={edu.title} className="gp-edu-card" data-card onMouseMove={handleSpotlightMove}>
              <div className="gp-edu-top">
                <span className="gp-meta-label">Pendidikan &amp; Pembelajaran</span>
                <span className="gp-card-year">{edu.period}</span>
              </div>
              <h3>{edu.title}</h3>
              <span className="gp-timeline-org">{edu.institution}</span>
              <p>{edu.summary}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
