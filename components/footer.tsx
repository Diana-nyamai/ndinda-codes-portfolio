"use client"

import { motion } from "motion/react"
import { ThemeSwitcher } from "@/components/theme-switcher"

export default function Footer() {
  return (
    <footer className="py-8 md:py-12 px-4 sm:px-6 lg:px-8" aria-label="Site footer">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          {/* Left - Copyright */}
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} Diana Ndinda
          </p>

          {/* Right - Theme Switcher and Legal */}
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <a
              href="#"
              className="text-xs text-muted-foreground/60 hover:text-foreground transition-colors duration-300"
            >
              Legal
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
