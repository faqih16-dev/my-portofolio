import { useLayoutEffect, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type NavItem = { id: string; label: string }

interface UsePortfolioAnimationsOptions {
  rootRef: RefObject<HTMLDivElement>
  progressRef: RefObject<HTMLDivElement>
  orbInnerRef: RefObject<HTMLDivElement>
  navItems: readonly NavItem[]
  onActiveChange: (id: string) => void
}

export function usePortfolioAnimations({
  rootRef,
  progressRef,
  orbInnerRef,
  navItems,
  onActiveChange,
}: UsePortfolioAnimationsOptions) {
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero], [data-reveal], [data-card], [data-bar], [data-timeline-line]", {
          clearProps: "all",
          opacity: 1,
        })
        return
      }

      // Hero entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.from("[data-hero='badge']", { y: 16, opacity: 0, duration: 0.6 })
        .from("[data-hero='line']", { y: 44, opacity: 0, duration: 0.85, stagger: 0.12 }, "-=0.35")
        .from("[data-hero='copy']", { y: 22, opacity: 0, duration: 0.7 }, "-=0.45")
        .from("[data-hero='cta']", { y: 18, opacity: 0, duration: 0.6 }, "-=0.45")
        .from("[data-hero='meta']", { y: 14, opacity: 0, duration: 0.6 }, "-=0.35")
        .from("[data-orb]", { scale: 0.82, opacity: 0, duration: 1.2, ease: "power2.out" }, 0)

      // Continuous subtle rotation & float on orb
      gsap.to("[data-orb-ring]", {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: "none",
      })
      gsap.to("[data-orb-core]", {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })

      // Subtle parallax on decorative orb
      gsap.to("[data-orb]", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: "#beranda", start: "top top", end: "bottom top", scrub: true },
      })

      // Scroll progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.2 },
          },
        )
      }

      // Section reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top bottom-=24px", once: true },
        })
      })

      // Staggered cards and timeline rows
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.querySelectorAll("[data-card]"), {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: { trigger: group, start: "top bottom-=24px", once: true },
        })
      })

      // Timeline vertical line draw
      gsap.from("[data-timeline-line]", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-timeline]", start: "top bottom-=24px", once: true },
      })

      // Skill meters + animated percentage counter
      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
        const target = Number(bar.dataset.bar) || 0
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: bar, start: "top bottom-=12px", once: true },
          },
        )
      })
      gsap.utils.toArray<HTMLElement>("[data-pct]").forEach((el) => {
        const target = Number(el.dataset.pct) || 0
        const counter = { val: 0 }
        gsap.to(counter, {
          val: target,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top bottom-=12px", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}%`
          },
        })
      })

      // Active nav highlight
      navItems.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (!section) return
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && onActiveChange(id),
        })
      })
    }, rootRef)

    // Interactive pointer follow on orb inner wrapper
    let moveX: ((v: number) => void) | undefined
    let moveY: ((v: number) => void) | undefined
    if (!reduced && orbInnerRef.current) {
      moveX = gsap.quickTo(orbInnerRef.current, "x", { duration: 0.9, ease: "power3.out" })
      moveY = gsap.quickTo(orbInnerRef.current, "y", { duration: 0.9, ease: "power3.out" })
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!moveX || !moveY) return
      const nx = (e.clientX / window.innerWidth - 0.5) * 28
      const ny = (e.clientY / window.innerHeight - 0.5) * 20
      moveX(nx)
      moveY(ny)
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })

    let alive = true
    ScrollTrigger.refresh()
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh()
    })
    return () => {
      alive = false
      window.removeEventListener("pointermove", onPointerMove)
      ctx.revert()
    }
  }, [rootRef, progressRef, orbInnerRef, navItems, onActiveChange])
}
