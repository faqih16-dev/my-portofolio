import { useState } from "react"
import { profile } from "../../data/portfolio"
import { handleSpotlightMove } from "../../utils/spotlight"
import { SocialIcon } from "../ui/SocialIcon"

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="kontak" className="gp-section gp-contact">
      <div className="gp-contact-panel" data-reveal onMouseMove={handleSpotlightMove}>
        <span className="gp-index">05 / Kontak</span>
        <h2 className="gp-contact-title">
          Mari ngobrol atau bekerja <em className="gp-serif-italic">bersama</em><span className="gp-accent">.</span>
        </h2>
        <p className="gp-contact-copy">
          Terbuka untuk kesempatan kerja, freelance, atau sekadar diskusi seputar pengembangan web.
        </p>
        <div className="gp-email-row">
          <a href={`mailto:${profile.email}`} className="gp-email">{profile.email}</a>
          <button type="button" className="gp-copy" onClick={copyEmail}>
            {copied ? "Tersalin ✓" : "Salin email"}
          </button>
        </div>
        <div className="gp-socials">
          {profile.socials.map((s) => {
            const external = s.href.startsWith("http")
            return (
              <a
                key={s.label}
                href={s.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <SocialIcon label={s.label} size={15} />
                <span>{s.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
