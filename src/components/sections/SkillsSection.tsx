import { skillGroups } from "../../data/portfolio"
import { handleSpotlightMove } from "../../utils/spotlight"
import { TechIcon } from "../ui/TechIcon"

export function SkillsSection() {
  return (
    <section id="keahlian" className="gp-section">
      <div className="gp-section-head" data-reveal>
        <span className="gp-index">03 / Keahlian</span>
        <h2 className="gp-section-title">
          Alat dan fondasi yang saya <em className="gp-serif-italic">pakai</em>.
        </h2>
      </div>
      <div className="gp-skill-grid" data-stagger>
        {skillGroups.map((group) => (
          <div key={group.name} className="gp-skill-group" data-card onMouseMove={handleSpotlightMove}>
            <div className="gp-skill-head">
              <h3 className="gp-skill-title">{group.name}</h3>
              <span className="gp-skill-count">{group.items.length} keahlian</span>
            </div>
            <div className="gp-skill-list">
              {group.items.map((item) => (
                <div key={item.name} className="gp-skill-row" data-skill-row>
                  <div className="gp-skill-label">
                    <span className="gp-skill-name-wrap">
                      <TechIcon name={item.name} size={17} />
                      <span>{item.name}</span>
                    </span>
                    <span className="gp-skill-pct" data-pct={item.level}>{item.level}%</span>
                  </div>
                  <div
                    className="gp-track"
                    role="progressbar"
                    aria-valuenow={item.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${item.name} ${item.level}%`}
                  >
                    <div className="gp-bar" data-bar={item.level} style={{ width: `${item.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
