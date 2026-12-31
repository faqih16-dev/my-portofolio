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
      tl.from("[data-hero='badge']", { y: 16, opacity: 0, duration: 0.6, clearProps: "transform,opacity" })
        .from("[data-hero='line']", { y: 44, opacity: 0, duration: 0.85, stagger: 0.12, clearProps: "transform,opacity" }, "-=0.35")
        .from("[data-hero='copy']", { y: 22, opacity: 0, duration: 0.7, clearProps: "transform,opacity" }, "-=0.45")
        .from("[data-hero='cta']", { y: 18, opacity: 0, duration: 0.6, clearProps: "transform,opacity" }, "-=0.45")
        .from("[data-hero='meta']", { y: 14, opacity: 0, duration: 0.6, clearProps: "transform,opacity" }, "-=0.35")
        .from("[data-orb]", { scale: 0.82, opacity: 0, duration: 1.2, ease: "power2.out", clearProps: "opacity,scale" }, 0)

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

      // Helper: reveal element(s) safely on scroll without ever getting stuck at opacity: 0
      const revealOnScroll = (triggerEl: HTMLElement, targets: HTMLElement | NodeListOf<Element> | HTMLElement[], stagger = 0) => {
        const list = targets instanceof HTMLElement ? [targets] : Array.from(targets) as HTMLElement[]
        if (!list.length) return

        const rect = triggerEl.getBoundingClientRect()
        const alreadyVisible = rect.top <= window.innerHeight * 0.96

        if (alreadyVisible) {
          gsap.fromTo(
            list,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
          )
          return
        }

        let played = false
        list.forEach((el) => el.setAttribute("data-gsap-pending", "true"))
        gsap.set(list, { y: 24, opacity: 0 })

        const play = () => {
          if (played) return
          played = true
          gsap.to(list, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger,
            ease: "power2.out",
            clearProps: "transform,opacity",
            onComplete: () => {
              list.forEach((el) => el.removeAttribute("data-gsap-pending"))
            },
          })
        }

        ScrollTrigger.create({
          trigger: triggerEl,
          start: "top 95%",
          once: true,
          onEnter: play,
          onEnterBack: play,
          onRefresh: (self) => {
            if (self.progress > 0 || triggerEl.getBoundingClientRect().top <= window.innerHeight * 0.95) {
              play()
            }
          },
        })
      }

      // Section reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        revealOnScroll(el, el)
      })

      // Staggered cards and timeline rows
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>("[data-card]")
        revealOnScroll(group, cards, 0.09)
      })

      // Timeline vertical line draw
      gsap.from("[data-timeline-line]", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-timeline]", start: "top 92%", once: true },
      })

      // Skill meters + animated percentage counter (synced per row)
      gsap.utils.toArray<HTMLElement>("[data-skill-row]").forEach((row) => {
        const bar = row.querySelector<HTMLElement>("[data-bar]")
        const pctEl = row.querySelector<HTMLElement>("[data-pct]")
        if (!bar || !pctEl) return

        const target = Math.max(0, Math.min(100, Number(bar.dataset.bar) || 0))
        bar.style.width = `${target}%`

        const playRow = () => {
          const counter = { val: 0 }
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.0, ease: "power3.out", clearProps: "transform" },
          )
          gsap.to(counter, {
            val: target,
            duration: 1.0,
            ease: "power3.out",
            onUpdate: () => {
              pctEl.textContent = `${Math.round(counter.val)}%`
            },
          })
        }

        if (row.getBoundingClientRect().top <= window.innerHeight * 0.96) {
          playRow()
          return
        }

        let played = false
        gsap.set(bar, { scaleX: 0 })
        const run = () => {
          if (played) return
          played = true
          playRow()
        }

        ScrollTrigger.create({
          trigger: row,
          start: "top 95%",
          once: true,
          onEnter: run,
          onEnterBack: run,
          onRefresh: (self) => {
            if (self.progress > 0 || row.getBoundingClientRect().top <= window.innerHeight * 0.95) {
              run()
            }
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
    const onLoad = () => {
      if (alive) ScrollTrigger.refresh()
    }
    window.addEventListener("load", onLoad)

    return () => {
      alive = false
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("load", onLoad)
      ctx.revert()
    }
  }, [rootRef, progressRef, orbInnerRef, navItems, onActiveChange])
}
