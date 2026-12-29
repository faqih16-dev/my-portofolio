import { useEffect, useRef, useState } from "react"
import { AtmosWeatherApp } from "./components/apps/AtmosWeatherApp"
import { TaskManagerApp } from "./components/apps/TaskManagerApp"
import { Footer } from "./components/layout/Footer"
import { Header } from "./components/layout/Header"
import { AboutSection } from "./components/sections/AboutSection"
import { ContactSection } from "./components/sections/ContactSection"
import { ExperienceSection } from "./components/sections/ExperienceSection"
import { HeroSection } from "./components/sections/HeroSection"
import { ProjectsSection } from "./components/sections/ProjectsSection"
import { SkillsSection } from "./components/sections/SkillsSection"
import { usePortfolioAnimations } from "./hooks/usePortfolioAnimations"

const NAV_ITEMS = [
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "keahlian", label: "Keahlian" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "kontak", label: "Kontak" },
] as const

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const orbInnerRef = useRef<HTMLDivElement>(null)
  const [dark, setDark] = useState(false)
  const [activeId, setActiveId] = useState("")
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const [openApp, setOpenApp] = useState<"task-manager" | "atmos-weather" | null>(null)

  usePortfolioAnimations({
    rootRef,
    progressRef,
    orbInnerRef,
    navItems: NAV_ITEMS,
    onActiveChange: setActiveId,
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <div ref={rootRef} className="gp-root">
      <div ref={progressRef} className="gp-progress" aria-hidden="true" />

      <Header
        navItems={NAV_ITEMS}
        activeId={activeId}
        dark={dark}
        onToggleTheme={() => setDark((v) => !v)}
      />

      <main className="gp-container">
        <HeroSection orbInnerRef={orbInnerRef} />
        <AboutSection activeSkill={activeSkill} onSelectSkill={setActiveSkill} />
        <ProjectsSection activeSkill={activeSkill} onOpenApp={setOpenApp} />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      {openApp === "task-manager" && (
        <TaskManagerApp onClose={() => setOpenApp(null)} />
      )}
      {openApp === "atmos-weather" && (
        <AtmosWeatherApp onClose={() => setOpenApp(null)} />
      )}
    </div>
  )
}
