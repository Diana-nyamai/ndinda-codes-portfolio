"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { GridPattern } from "./grid-pattern"
import { heroRoles, heroContent } from "@/data"

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      setMousePosition({
        x: (clientX / innerWidth - 0.5) * 20,
        y: (clientY / innerHeight - 0.5) * 20
      })
    }
    
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="min-h-[100svh] flex flex-col justify-between relative overflow-hidden bg-background"
      aria-label="Hero section"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <motion.div 
          className="absolute top-1/4 -left-32 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-foreground/5 to-transparent blur-3xl"
          style={{ x: mousePosition.x * 0.5, y: mousePosition.y * 0.5 }}
        />
        <motion.div 
          className="absolute bottom-1/4 -right-32 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tl from-foreground/5 to-transparent blur-3xl"
          style={{ x: mousePosition.x * -0.3, y: mousePosition.y * -0.3 }}
        />
      </div>

      {/* Interactive Grid Pattern - Background */}
      <GridPattern
        className="absolute inset-0 w-full h-full stroke-foreground/[0.15] fill-foreground/[0.08] [mask-image:linear-gradient(to_bottom,transparent_0%,white_15%),linear-gradient(to_right,transparent_0%,transparent_40%,white_70%,white_100%)] [mask-composite:intersect]"
        yOffset={-96}
        interactive
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32">
        <motion.div 
          className="max-w-7xl mx-auto w-full"
          style={{ y: titleY, opacity }}
        >
          {/* Main Title */}
          <div className="overflow-hidden mb-6 sm:mb-8 lg:mb-10">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.5rem,10vw,8rem)] leading-[0.9] font-serif font-light tracking-[-0.03em] flex flex-col items-start gap-2 sm:gap-3"
            >
              <span>{heroContent.firstName}</span>
              <span className="flex items-baseline gap-3 sm:gap-4 lg:gap-6 flex-wrap">
                <span>{heroContent.lastName}</span>
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="inline-block h-[0.15em] bg-foreground rounded-full overflow-hidden"
                >
                  <span className="block w-16 sm:w-24 lg:w-32" />
                </motion.span>
              </span>
            </motion.h1>
          </div>

          {/* Roles - Animated */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12 lg:mb-16"
          >
            {heroRoles.map((role, index) => (
              <motion.span
                key={role}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors duration-300 cursor-default"
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.div
            style={{ y: subtitleY }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="max-w-xl lg:max-w-2xl text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed"
            >
              {heroContent.description} Currently at{" "}
              <a 
                href={heroContent.currentCompany.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:underline"
              >
                {heroContent.currentCompany.name}
              </a>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

    </section>
  )
}
