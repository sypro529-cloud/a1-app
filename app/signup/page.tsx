"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { supabase } from "@/lib/supabase" // تأكد من وجود ملف الاتصال هذا
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/lib/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function SignupPage() {
  const router = useRouter()
  const { t } = useLanguage()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSent, setIsSent] = useState(false) // حالة جديدة للتأكد من إرسال رابط التفعيل

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // 1. فحص تطابق كلمة السر
    if (password !== confirmPassword) {
      setError(t.passwordMismatch || "Passwords do not match")
      setLoading(false)
      return
    }

    // 2. فحص النطاقات المسموح بها (Gmail, Outlook, etc.)
    const allowedDomains = ["gmail.com", "outlook.com", "hotmail.com", "yahoo.com"];
    const emailDomain = email.split("@")[1]?.toLowerCase();

    if (!allowedDomains.includes(emailDomain)) {
      setError("Please use a professional email (Gmail, Outlook, Yahoo)");
      setLoading(false);
      return;
    }

    // 3. التسجيل الفعلي في Supabase
    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
    } else {
      // إذا نجح التسجيل، نمنعه من الدخول ونطلب تفعيل الإيميل
      setIsSent(true)
    }
    setLoading(false)
  }

  // واجهة رسالة "تفعيل الحساب"
  if (isSent) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="bg-card border border-cyan-500 rounded-lg p-8 shadow-lg text-center max-w-md">
          <h2 className="text-2xl font-bold text-cyan-500 mb-4">Check Your Email!</h2>
          <p className="text-muted-foreground mb-6">
            We've sent a confirmation link to <strong>{email}</strong>. 
            Please confirm your email to activate your A1 account.
          </p>
          <Button onClick={() => router.push("/login")} className="w-full">
            Go to Login
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative text-white">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.6)] bg-zinc-900">
          <Image src="/logo.png" alt="A1 Logo" fill className="object-cover mix-blend-screen" priority />
        </div>
        <h1 className="text-3xl font-bold text-foreground">A1</h1>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">{t.signUp}</h2>

          {error && (
            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md mb-4 text-center border border-destructive/50">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t.email || "Email"}</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t.password || "Password"}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t.confirmPassword || "Confirm Password"}</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="bg-background border-border text-foreground"
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-cyan-500 hover:bg-cyan-600 font-bold">
              {loading ? "Registering..." : t.signUp}
            </Button>
          </form>

          <div className="mt-6 text-center border-t border-zinc-800 pt-4">
            <p className="text-muted-foreground text-sm">
              {t.haveAccount || "Already have an account?"}{" "}
              <Link href="/login" className="text-cyan-500 font-semibold hover:underline">
                {t.login}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}