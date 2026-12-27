import { profile } from "../../data/portfolio"

type NavItem = { id: string; label: string }

interface HeaderProps {
  navItems: readonly NavItem[]
  activeId: string
  dark: boolean
  onToggleTheme: () => void
}

export function Header({ navItems, activeId, dark, onToggleTheme }: HeaderProps) {
  return (
    <header className="gp-header">
      <div className="gp-container gp-header-inner">
        <a href="#beranda" className="gp-brand" aria-label="Kembali ke atas">
          {profile.initials}<span>.</span>
        </a>
        <nav className="gp-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? "gp-nav-link is-active" : "gp-nav-link"}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="gp-theme"
          onClick={onToggleTheme}
          aria-label={dark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
          title={dark ? "Mode terang" : "Mode gelap"}
        >
          {dark ? "☀" : "☾"}
        </button>
      </div>
    </header>
  )
}
