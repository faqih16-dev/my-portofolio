import { profile } from "../../data/portfolio"

export function Footer() {
  return (
    <footer className="gp-footer">
      <div className="gp-container gp-footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#beranda">Kembali ke atas ↑</a>
      </div>
    </footer>
  )
}
