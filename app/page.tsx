import Hero from "@/components/hero"
import Brands from "@/components/brands"
import About from "@/components/about"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Navigation from "@/components/navigation"
import CustomCursor from "@/components/custom-cursor"
import SmoothScroll from "@/components/smooth-scroll"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <SmoothScroll>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-foreground focus:text-background focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-foreground"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navigation />
      <main id="main-content">
        <Hero />
        <Brands />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
