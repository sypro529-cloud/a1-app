"use client"

import { Card } from "@/components/ui/card"
import { Bot, Globe, MonitorUp, Mic } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function FeaturesSection() {
  const { t } = useLanguage()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            {t.featuresTitle}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.featuresDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Card className="p-8 bg-card border-border hover:border-accent/50 transition-all group">
            <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
              <Bot className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{t.feature1Title}</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">{t.feature1Description}</p>
          </Card>

          <Card className="p-8 bg-card border-border hover:border-accent/50 transition-all group">
            <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
              <Globe className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{t.feature2Title}</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">{t.feature2Description}</p>
          </Card>

          <Card className="p-8 bg-card border-border hover:border-accent/50 transition-all group">
            <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
              <MonitorUp className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{t.feature3Title}</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">{t.feature3Description}</p>
          </Card>

          <Card className="p-8 bg-card border-border hover:border-accent/50 transition-all group">
            <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
              <Mic className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{t.feature4Title}</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">{t.feature4Description}</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
