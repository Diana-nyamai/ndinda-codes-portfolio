import type { ComponentType, SVGProps } from "react"
import {
  IconJavaScript,
  IconJava,
  IconReact,
  IconNextjs,
  IconTailwind,
  IconSpringBoot,
  IconArduino,
} from "@/lib/icons"

// Navigation
export interface NavItem {
  name: string
  href: string
}

export const navItems: NavItem[] = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
]

// Hero
export const heroRoles = ["Software Engineer", "Creative Developer", "UI Designer"]

export const heroContent = {
  firstName: "Diana",
  lastName: "Ndinda",
  currentCompany: {
    name: "Safaricom PLC",
    href: "https://www.safaricom.co.ke/",
  },
  previousCompany: {
    name: "Payd",
    href: "https://payd.money/",
  },
  description:
    "Crafting digital experiences at the intersection of design and engineering. I transform complex ideas into elegant, user-centered solutions.",
}

// Brands
export interface Brand {
  name: string
}

export const brands: Brand[] = [
  { name: "Safaricom" },
  { name: "Payd" },
  { name: "M-Pesa" },
  { name: "Equity" },
  { name: "KCB" },
  { name: "Twiga" },
]

// Projects
export interface Project {
  title: string
  category: string
  description: string
  image: string
  year: string
  link: string
}

export const projects: Project[] = [
  {
    title: "Quantum",
    category: "Design System",
    description: "A comprehensive design system with 80+ components, built for scale and accessibility.",
    image: "/minimalist-design-system-dashboard-dark-mode.jpg",
    year: "2024",
    link: "#",
  },
  {
    title: "Nexus",
    category: "Web Application",
    description: "Real-time collaboration platform for distributed teams with AI-powered workflows.",
    image: "/collaboration-app-interface-minimal-clean.jpg",
    year: "2024",
    link: "#",
  },
  {
    title: "Prism",
    category: "Developer Tool",
    description: "CLI toolkit for modern web development with intelligent code generation.",
    image: "/terminal-cli-developer-tool-dark-interface.jpg",
    year: "2023",
    link: "#",
  },
  {
    title: "Orbit",
    category: "Mobile App",
    description: "Cross-platform fintech application with biometric auth and real-time analytics.",
    image: "/fintech-mobile-app-interface-minimal.jpg",
    year: "2023",
    link: "#",
  },
]

// Technologies
export interface Technology {
  name: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export const technologies: Technology[] = [
  { name: "JavaScript", icon: IconJavaScript },
  { name: "Java", icon: IconJava },
  { name: "React", icon: IconReact },
  { name: "Next.js", icon: IconNextjs },
  { name: "Tailwind", icon: IconTailwind },
  { name: "Spring Boot", icon: IconSpringBoot },
  { name: "Arduino", icon: IconArduino },
]

// Contact
export interface SocialLink {
  name: string
  href: string
}

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/Diana-nyamai" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/diana-nyamai-41694815a/" },
  { name: "Instagram", href: "https://www.instagram.com/ndinda_codes/" },
]

export const contactInfo = {
  email: "ndindacodes@gmail.com",
  calLink: "diana-ndinda-bx3mez/30min",
  calNamespace: "30min",
}

// About
export const aboutContent = {
  title: "I'm a software engineer based in Nairobi, Kenya, passionate about building products that live at the intersection of",
  titleHighlight: "design and technology",
  paragraphs: [
    "With experience at companies like Safaricom and Payd, I've had the opportunity to work on products that impact millions of users. I specialize in full-stack development, with a focus on creating performant, accessible, and visually refined web applications.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or experimenting with creative coding and hardware projects.",
  ],
  profileImage: "/profile.jpeg",
}
