"use client"

import { useState, useEffect, useCallback } from "react"
import { navItems, contactInfo } from "@/data"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [time, setTime] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Nairobi",
          hour12: false,
        }),
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Sections in DOM order (top to bottom): about, work, contact
      const sections = ["about", "work", "contact"]
      let currentSection = ""
      
      // Find which section is currently most visible
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          // Section is active when its top is in the upper portion of viewport
          if (rect.top <= 150) {
            currentSection = sectionId
          }
        }
      }
      
      setActiveSection(currentSection)
    }
    
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [isOpen])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (isOpen && !target.closest("#mobile-menu") && !target.closest("button[aria-controls='mobile-menu']")) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const handleNavClick = useCallback((href: string) => {
    setIsOpen(false)
    
    const sectionId = href === "#" ? "" : href.replace('#', '')
    setActiveSection(sectionId)
    
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [])

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "backdrop-blur-xl bg-background/80 shadow-sm border-b border-border/50" 
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto">
          <nav 
            className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5"
            role="navigation"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick("#")
              }}
              className="text-foreground font-semibold tracking-tight hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
            >
              <span className="text-base sm:text-lg lg:text-xl">Diana Ndinda</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-1" role="list">
                {navItems.map((item) => {
                  const sectionId = item.href === "#" ? "" : item.href.replace('#', '')
                  const isActive = activeSection === sectionId
                  return (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(item.href)
                        }}
                        className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${
                          isActive 
                            ? "text-foreground bg-muted" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.name}
                      </a>
                    </li>
                  )
                })}
              </ul>

              {/* Time Display */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground" aria-label={`Current time in Nairobi: ${time}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" aria-hidden="true" />
                <span className="text-xs font-mono tracking-wide">
                  Nairobi — {time}
                </span>
              </div>
            </div>

            {/* Mobile/Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative z-50 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg transition-all duration-200 bg-muted/50 hover:bg-muted active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
              <div className="relative flex flex-col justify-center items-center w-5 h-5 gap-1.5">
                <span
                  className={`absolute block w-5 h-0.5 rounded-full bg-foreground transition-all duration-300 ${
                    isOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`block w-5 h-0.5 rounded-full bg-foreground transition-opacity duration-200 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute block w-5 h-0.5 rounded-full bg-foreground transition-all duration-300 ${
                    isOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ease-in-out ${
          isOpen 
            ? "opacity-100 visible" 
            : "opacity-0 invisible"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-foreground/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
        
        {/* Menu Content */}
        <nav 
          className="relative h-full flex flex-col justify-between px-6 sm:px-8 pt-20 sm:pt-24 pb-6 sm:pb-8 overflow-y-auto"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1 mt-8" role="list">
            {navItems.map((item, index) => {
              const sectionId = item.href === "#" ? "" : item.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className={`group flex items-center gap-4 py-4 sm:py-5 border-b border-background/10 transition-all duration-200 hover:pl-2 focus:outline-none focus-visible:bg-background/10 ${
                      isActive ? "text-background" : "text-background/80"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={isOpen ? 0 : -1}
                  >
                    <span className="text-background/30 text-sm sm:text-base font-mono font-medium min-w-[2rem]" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="text-background text-3xl sm:text-4xl md:text-5xl font-serif font-light tracking-tight group-hover:translate-x-1 transition-transform duration-200">
                      {item.name}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Footer Info */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-8 pt-8 border-t border-background/10">
            <div className="flex flex-col gap-2">
              <span className="text-background/50 text-xs uppercase tracking-widest font-medium">
                Local Time
              </span>
              <span className="text-background font-mono text-base sm:text-lg">
                {time} — Nairobi, KE
              </span>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-background/50 text-xs uppercase tracking-widest font-medium">
                Get in touch
              </span>
              <a 
                href={`mailto:${contactInfo.email}`} 
                className="text-background hover:text-background/80 transition-colors text-sm sm:text-base focus:outline-none focus-visible:underline"
                tabIndex={isOpen ? 0 : -1}
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </nav>
      </div>

      {/* Tablet Navigation (md screens) - Floating Bottom Nav */}
      <nav
        className="hidden md:flex lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
        role="navigation"
        aria-label="Tablet navigation"
      >
        <ul className="flex items-center gap-1 bg-background/90 backdrop-blur-xl rounded-full px-3 py-2 shadow-lg border border-border/50" role="list">
          {navItems.map((item) => {
            const sectionId = item.href === "#" ? "" : item.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className={`block px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${
                    isActive 
                      ? "text-foreground bg-muted shadow-sm" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
