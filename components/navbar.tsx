"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { LanguageSwitcher } from "./language-switcher"
import { useLanguage } from "@/lib/language-context"

export function Navbar() {
  const { t } = useLanguage()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div
              className="relative w-10 h-10 rounded-full overflow-hidden"
              style={{
                boxShadow: "0 0 20px rgba(56, 189, 248, 0.6), 0 0 40px rgba(56, 189, 248, 0.3)",
              }}
            >
              <Image
                src="/logo.png"
                alt="A1 Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                style={{ mixBlendMode: "screen" }}
              />
            </div>
            <span className="text-xl font-bold text-foreground">{t.appName}</span>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button variant="outline" asChild className="bg-background hover:bg-secondary">
              <Link href="/signup">{t.login}</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
