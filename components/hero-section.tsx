"use client"

import { Button } from "@/components/ui/button"
import { Download, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background blur elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 text-balance leading-tight">
          {t.heroTitle}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty">
          {t.heroDescription}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Download className="mr-2 h-5 w-5" />
            {t.downloadWindows}
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 text-lg px-8 py-6 h-auto rounded-full font-semibold border-2 border-border shadow-lg hover:shadow-xl transition-all"
          >
            <Globe className="mr-2 h-5 w-5" />
            {t.openBrowser}
          </Button>
        </div>
      </div>
    </section>
  )
}
