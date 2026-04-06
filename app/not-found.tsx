import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <p className="text-muted-foreground text-xs tracking-wider uppercase mb-8">Error 404</p>
        
        <h1 className="text-[clamp(4rem,15vw,8rem)] font-serif font-light leading-none tracking-tight text-foreground mb-6">
          Lost?
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-12">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link 
          href="/" 
          className="group inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-sm tracking-wide">Back to home</span>
        </Link>
      </div>
    </main>
  )
}
