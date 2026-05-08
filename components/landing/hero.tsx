import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Documentation</span>
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
          Generate Docs from
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {" "}Source Code{" "}
          </span>
          Instantly
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
          Upload your repository or connect GitHub. Our AI reads your entire codebase and generates
          comprehensive documentation, API docs, and test cases in seconds.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/register">
            <Button size="lg" className="bg-primary px-8 text-primary-foreground hover:bg-primary/90">
              Start for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="border-border px-8 text-foreground">
              See How It Works
            </Button>
          </Link>
        </div>

        {/* Code preview mock */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card/80 shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-chart-4/60" />
              <div className="h-3 w-3 rounded-full bg-chart-3/60" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">generated-docs.md</span>
            </div>
            <div className="p-6 text-left font-mono text-sm leading-relaxed">
              <p className="text-muted-foreground">
                <span className="text-primary">{'# '}</span>
                <span className="text-foreground font-bold">UserService API Reference</span>
              </p>
              <p className="mt-3 text-muted-foreground">
                <span className="text-primary">{'## '}</span>
                <span className="text-foreground">{'createUser(data: UserInput)'}</span>
              </p>
              <p className="mt-1 text-muted-foreground">
                Creates a new user account with the provided data.
              </p>
              <p className="mt-3 text-muted-foreground">
                <span className="text-accent">@param</span> {'{UserInput}'} data - User registration details
              </p>
              <p className="text-muted-foreground">
                <span className="text-accent">@returns</span> {'{Promise<User>}'} The created user object
              </p>
              <p className="mt-3 text-muted-foreground">
                <span className="text-accent">@throws</span> {'{ValidationError}'} If email is invalid
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
