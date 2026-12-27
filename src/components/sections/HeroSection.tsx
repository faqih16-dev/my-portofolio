import type { RefObject } from "react"
import { profile } from "../../data/portfolio"
import { useLocalTime } from "../../hooks/useLocalTime"

interface HeroSectionProps {
  orbInnerRef: RefObject<HTMLDivElement>
}

export function HeroSection({ orbInnerRef }: HeroSectionProps) {
  const localTime = useLocalTime(profile.timeZone)

  return (
    <section id="beranda" className="gp-hero">
      <div className="gp-orb" data-orb aria-hidden="true">
        <div ref={orbInnerRef} className="gp-orb-inner">
          <span data-orb-ring />
          <span />
          <span data-orb-core />
        </div>
      </div>

      <div data-hero="badge" className="gp-badge">
        <span className="gp-dot" />
        {profile.available ? "Tersedia untuk kesempatan baru" : "Saat ini tidak menerima proyek"}
      </div>

      <h1 className="gp-hero-title">
        <span className="gp-line" data-hero="line">{profile.name}</span>
        <span className="gp-line gp-hero-sub" data-hero="line">
          <em className="gp-serif-italic">{profile.role}</em>
          <span className="gp-accent">.</span>
        </span>
      </h1>

      <p className="gp-hero-copy" data-hero="copy">{profile.bio}</p>

      <div className="gp-cta" data-hero="cta">
        <a href="#proyek" className="gp-btn gp-btn-primary">
          Lihat Proyek <span aria-hidden="true">↗</span>
        </a>
        <a href="#kontak" className="gp-btn gp-btn-ghost">
          Hubungi Saya
        </a>
      </div>

      <div className="gp-hero-meta" data-hero="meta">
        <div>
          <span className="gp-meta-label">Lokasi</span>
          <span>{profile.location}</span>
        </div>
        <div>
          <span className="gp-meta-label">Waktu lokal</span>
          <span>{localTime || "--:--"} WIB</span>
        </div>
        <div>
          <span className="gp-meta-label">Fokus</span>
          <span>Frontend &amp; UI bersih</span>
        </div>
      </div>
    </section>
  )
}
