"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Eye, EyeOff, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { signInWithGoogle, signInWithGithub } from "@/lib/firebase-auth"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export default function RegisterPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [isGithubLoading, setIsGithubLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard")
    }
  }, [user, loading, router])

  const handleGoogleSignIn = async () => {
    if (isGoogleLoading || isGithubLoading) return
    setIsGoogleLoading(true)
    setErrorMsg(null)
    try {
      await signInWithGoogle()
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Google sign-up failed:", error)
      if (error?.code !== "auth/popup-closed-by-user") {
        setErrorMsg(
          error?.message || "Failed to sign up with Google. Please try again."
        )
      }
    } finally {
      setIsGoogleLoading(false)
    }
  }

  const handleGithubSignIn = async () => {
    if (isGoogleLoading || isGithubLoading) return
    setIsGithubLoading(true)
    setErrorMsg(null)
    try {
      await signInWithGithub()
      router.push("/dashboard")
    } catch (error: any) {
      if (error?.code !== "auth/popup-closed-by-user") {
        setErrorMsg("Failed to sign up with GitHub. Please try again.")
      }
    } finally {
      setIsGithubLoading(false)
    }
  }

  if (loading || user) {
    return (
      <div className="flex flex-col items-center gap-3 py-12">
        <div className="h-8 w-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
        <p className="text-sm text-muted-foreground">Redirecting…</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Get started with CodeDocAI — free forever, no credit card required.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/8 p-3.5 text-sm text-destructive">
          <span className="shrink-0 mt-0.5">⚠️</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* OAuth buttons */}
      <div className="flex flex-col gap-3">
        <Button
          id="google-register-btn"
          variant="outline"
          className="w-full border-border bg-card text-foreground hover:bg-secondary font-medium gap-2.5 h-11 rounded-xl"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isGithubLoading}
        >
          {isGoogleLoading ? (
            <span className="h-4 w-4 rounded-full border-2 border-muted border-t-foreground animate-spin" />
          ) : (
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          )}
          {isGoogleLoading ? "Connecting…" : "Continue with Google"}
        </Button>

        <Button
          id="github-register-btn"
          variant="outline"
          className="w-full border-border bg-card text-foreground hover:bg-secondary font-medium gap-2.5 h-11 rounded-xl"
          onClick={handleGithubSignIn}
          disabled={isGoogleLoading || isGithubLoading}
        >
          {isGithubLoading ? (
            <span className="h-4 w-4 rounded-full border-2 border-muted border-t-foreground animate-spin" />
          ) : (
            <Github className="h-4 w-4" />
          )}
          {isGithubLoading ? "Connecting…" : "Continue with GitHub"}
        </Button>
      </div>

      <div className="my-6 flex items-center gap-4">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground uppercase tracking-wider">or</span>
        <Separator className="flex-1" />
      </div>

      {/* Email/Password form */}
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="register-name" className="text-sm font-medium text-foreground">
            Full Name
          </Label>
          <Input
            id="register-name"
            type="text"
            placeholder="John Doe"
            className="h-11 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-primary/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-email" className="text-sm font-medium text-foreground">
            Email
          </Label>
          <Input
            id="register-email"
            type="email"
            placeholder="you@example.com"
            className="h-11 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-primary/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-password" className="text-sm font-medium text-foreground">
            Password
          </Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              className="h-11 rounded-xl border-border bg-card pr-11 text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-primary/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground">Must be at least 8 characters</p>
        </div>

        <Button
          id="register-submit-btn"
          type="submit"
          className="mt-1 h-11 w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-sm shadow-primary/20"
        >
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline font-medium">
          Log in
        </Link>
      </p>
    </div>
  )
}
