import { keySkills, profile } from "../../data/portfolio"
import { TechIcon } from "../ui/TechIcon"

interface AboutSectionProps {
  activeSkill: string | null
  onSelectSkill: (skill: string | null) => void
}

export function AboutSection({ activeSkill, onSelectSkill }: AboutSectionProps) {
  return (
    <section id="tentang" className="gp-section">
      <div className="gp-section-head" data-reveal>
        <span className="gp-index">01 / Tentang</span>
        <h2 className="gp-section-title">
          Membangun web yang <em className="gp-serif-italic">sederhana</em> dan bermakna.
        </h2>
      </div>
      <div className="gp-about-body" data-reveal>
        <div>
          <div className="gp-paragraphs">
            {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="gp-about-stats">
            {profile.stats.map((st) => (
              <div key={st.label} className="gp-stat-item">
                <strong className="gp-stat-val">{st.value}</strong>
                <span className="gp-stat-lbl">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="gp-key-skills">
          <span className="gp-meta-label">Keahlian utama</span>
          <div className="gp-chips">
            {keySkills.map((s) => {
              const selected = activeSkill === s
              return (
                <button
                  key={s}
                  type="button"
                  className={selected ? "gp-chip is-selected" : "gp-chip"}
                  aria-pressed={selected}
                  onClick={() => onSelectSkill(selected ? null : s)}
                >
                  <TechIcon name={s} size={14} />
                  <span>{s}</span>
                </button>
              )
            })}
          </div>
          {activeSkill && (
            <p className="gp-chip-hint">
              Menyorot proyek yang memakai <strong>{activeSkill}</strong> ·{" "}
              <button type="button" onClick={() => onSelectSkill(null)}>Reset</button>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
