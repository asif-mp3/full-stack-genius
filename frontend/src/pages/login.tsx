import { useState } from "react"
import { Link, useLocation } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/useAuth"
import { GradientBackground } from "@/components/gradient-background"
import { CustomCursor } from "@/components/custom-cursor"
import { GrainOverlay } from "@/components/grain-overlay"

export default function Login() {
  const [, setLocation] = useLocation()
  const { signIn, signInWithGoogle, signInWithGithub } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const result = await signIn(email, password)
      if (result.error) {
        setError(result.error.message)
      } else {
        setLocation("/chat")
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during login")
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError("")
    setLoading(true)
    try {
      await signInWithGoogle()
    } catch (err: any) {
      setError(err.message || "Google sign-in failed")
      setLoading(false)
    }
  }

  const handleGithubSignIn = async () => {
    setError("")
    setLoading(true)
    try {
      await signInWithGithub()
    } catch (err: any) {
      setError(err.message || "GitHub sign-in failed")
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GradientBackground />
      <CustomCursor />
      <GrainOverlay />

      {/* Navigation */}
      <nav className="fixed top-0 z-40 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-6 py-4 md:px-12">
          <Link href="/">
            <span className="font-sans text-2xl font-light tracking-tight text-white">Kiwi</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/signup">
              <Button className="font-mono text-sm bg-white text-black hover:bg-white/90">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Login Form */}
      <div className="flex min-h-screen items-center justify-center px-4 pt-20">
        <div className="w-full max-w-md space-y-8 border border-white/10 bg-black/40 p-8 backdrop-blur-md">
          <div className="text-center">
            <h1 className="font-sans text-4xl font-light tracking-tight text-white">Welcome back</h1>
            <p className="mt-2 font-mono text-sm text-white/60">
              Sign in to your account to continue
            </p>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleGoogleSignIn}
              variant="outline"
              className="w-full border-white/20 bg-white/5 font-mono text-white hover:bg-white/10"
              disabled={loading}
            >
              Continue with Google
            </Button>

            <Button
              onClick={handleGithubSignIn}
              variant="outline"
              className="w-full border-white/20 bg-white/5 font-mono text-white hover:bg-white/10"
              disabled={loading}
            >
              Continue with GitHub
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-black/40 px-2 font-mono text-white/60">
                Or continue with
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md border border-red-500/20 bg-red-500/10 p-3 font-mono text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="font-mono text-sm font-medium text-white">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="border-white/20 bg-white/5 font-mono text-white placeholder:text-white/40"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="font-mono text-sm font-medium text-white">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                required
                disabled={loading}
                className="border-white/20 bg-white/5 font-mono text-white placeholder:text-white/40"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-white font-mono text-black hover:bg-white/90"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="text-center font-mono text-sm text-white/60">
            Don't have an account?{" "}
            <Link href="/signup" className="font-medium text-white hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
