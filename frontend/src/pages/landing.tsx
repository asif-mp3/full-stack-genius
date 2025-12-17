import { Link } from 'wouter'
import { Button } from '@/components/ui/button'
import { GradientBackground } from '@/components/gradient-background'
import { CustomCursor } from '@/components/custom-cursor'
import { GrainOverlay } from '@/components/grain-overlay'
import { Brain, MessageSquare, BarChart3, Zap, Shield, Globe } from 'lucide-react'

export default function Landing() {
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
            <Link href="/login">
              <Button variant="ghost" className="font-mono text-sm text-white hover:text-white/80 hover:bg-white/10">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="font-mono text-sm bg-white text-black hover:bg-white/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex min-h-screen w-screen snap-start items-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="space-y-6">
            <h1 className="font-sans text-6xl font-normal leading-tight tracking-tight text-white md:text-7xl lg:text-8xl">
              AI-Powered
              <br />
              Business
              <br />
              <span className="text-white/40">Intelligence</span>
            </h1>
            <p className="max-w-2xl font-sans text-sm text-white/70 md:text-base leading-relaxed">
              Transform your business with intelligent insights and automated analysis.
              <br />
              Make data-driven decisions faster with Kiwi's advanced AI capabilities.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/signup">
                <Button size="lg" className="font-mono bg-white text-black hover:bg-white/90">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/chat">
                <Button size="lg" variant="outline" className="font-mono border-white text-white hover:bg-white/10">
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-screen snap-start px-6 py-20 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-16">
            <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-white md:text-6xl">
              Capabilities
            </h2>
            <p className="font-mono text-sm text-white/60 md:text-base">/ Intelligent features</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <Brain className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">AI Analysis</h3>
              <p className="font-mono text-sm text-white/60">
                Advanced machine learning algorithms analyze your data to uncover hidden patterns and insights.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <MessageSquare className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">Natural Language</h3>
              <p className="font-mono text-sm text-white/60">
                Ask questions in plain English and get instant, accurate answers from your business data.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <BarChart3 className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">Real-time Insights</h3>
              <p className="font-mono text-sm text-white/60">
                Monitor key metrics and receive instant alerts when important changes occur in your data.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <Zap className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">Automation</h3>
              <p className="font-mono text-sm text-white/60">
                Automate repetitive analysis tasks and focus on strategic decision-making.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <Shield className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">Enterprise Security</h3>
              <p className="font-mono text-sm text-white/60">
                Bank-level encryption and compliance with industry standards to keep your data safe.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10">
              <Globe className="mb-4 h-12 w-12 text-white/80" />
              <h3 className="mb-2 font-sans text-2xl font-light text-white">Multi-language</h3>
              <p className="font-mono text-sm text-white/60">
                Analyze and communicate in multiple languages with seamless translation support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-screen snap-start px-6 py-32 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-4xl text-center">
          <h2 className="mb-6 font-sans text-5xl font-light tracking-tight text-white md:text-6xl">
            Ready to get started?
          </h2>
          <p className="mb-8 font-sans text-lg text-white/70 leading-relaxed">
            Join thousands of businesses making smarter decisions with AI-powered insights.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="font-mono bg-white text-black hover:bg-white/90">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/chat">
              <Button size="lg" variant="outline" className="font-mono border-white text-white hover:bg-white/10">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-screen border-t border-white/10 px-6 py-12 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-sans text-xl font-light text-white">Kiwi</h3>
              <p className="font-mono text-sm text-white/60">
                AI-powered business intelligence platform
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-sm text-white/80">Product</h4>
              <ul className="space-y-2 font-mono text-sm text-white/60">
                <li><Link href="/chat" className="hover:text-white">Features</Link></li>
                <li><Link href="/signup" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/chat" className="hover:text-white">Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-sm text-white/80">Company</h4>
              <ul className="space-y-2 font-mono text-sm text-white/60">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-sm text-white/80">Legal</h4>
              <ul className="space-y-2 font-mono text-sm text-white/60">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center font-mono text-sm text-white/40">
            © 2024 Kiwi. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
