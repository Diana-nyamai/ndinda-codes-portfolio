"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProps {
  children: ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.defaults({ ease: "power3.out" })

    // Smooth scroll with GSAP
    const ctx = gsap.context(() => {
      // Create smooth scroll effect
      ScrollTrigger.defaults({
        toggleActions: "play none none reverse",
        markers: false,
      })

      // Refresh on load
      ScrollTrigger.refresh()
    })

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return <div ref={mainRef}>{children}</div>
}
