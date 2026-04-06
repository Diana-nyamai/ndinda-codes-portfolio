"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { technologies, aboutContent } from "@/data"

export default function About() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-10%" })

  return (
    <section id="about" ref={containerRef} className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/4] max-w-xs lg:max-w-none rounded-lg overflow-hidden">
              <Image
                src={aboutContent.profileImage}
                alt="Diana Ndinda"
                fill
                className="object-cover object-top grayscale"
                sizes="(max-width: 1024px) 320px, 400px"
              />
              <div className="absolute inset-0 bg-foreground/5" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-muted-foreground text-sm tracking-wider uppercase mb-6"
            >
              About
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light leading-relaxed mb-8"
            >
              {aboutContent.title}{" "}
              <span className="text-muted-foreground">{aboutContent.titleHighlight}</span>.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4 text-muted-foreground mb-12"
            >
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-sm text-muted-foreground mb-6">Technologies I work with:</p>
              <div className="flex flex-wrap gap-6">
                {technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex flex-col items-center gap-2"
                  >
                    <tech.icon className="text-3xl sm:text-4xl text-foreground/60 group-hover:text-foreground transition-colors" />
                    <span className="text-xs text-muted-foreground/70 group-hover:text-foreground transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
