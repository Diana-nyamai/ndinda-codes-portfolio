"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data"

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-10%" })

  return (
    <section id="work" ref={containerRef} className="py-20 sm:py-28 md:py-36 lg:py-44 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-muted-foreground text-xs tracking-wider uppercase">Work</span>
        </motion.div>

        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-24 mb-16 sm:mb-20 lg:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-[clamp(2rem,5vw,4rem)] font-serif font-light leading-[1.1] tracking-[-0.03em]"
          >
            Selected <span className="text-muted-foreground">work.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-muted-foreground text-sm sm:text-base leading-relaxed lg:text-right self-end"
          >
            A collection of projects I've worked on, ranging from design systems to full-stack applications.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <a 
                href={project.link} 
                className="block" 
                aria-label={`View ${project.title} project`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border/50 mb-4 sm:mb-5">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} - ${project.category}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
                  
                  {/* Arrow indicator */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-medium mb-1 group-hover:text-muted-foreground transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground/60 mt-1">
                    {project.year}
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
