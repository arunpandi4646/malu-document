import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left panel – branding */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-border p-12 lg:flex bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute top-1/2 right-0 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-blue-300/10 blur-3xl" />
        </div>

        {/* Logo */}
        <Link href="/" className="relative flex items-center gap-2.5 w-fit">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/25">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">CodeDocAI</span>
        </Link>

        {/* Center content */}
        <div className="relative space-y-8">
          {/* Feature list */}
          <ul className="space-y-4">
            {[
              { icon: "⚡", text: "Generate documents in seconds with AI" },
              { icon: "📄", text: "Reports, proposals, sales sheets & more" },
              { icon: "🔒", text: "Private file storage for 90 days" },
              { icon: "🤖", text: "GPT-4, Claude & Gemini support" },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span className="text-lg leading-none mt-0.5">{item.icon}</span>
                <span className="text-sm text-foreground/80 leading-relaxed">{item.text}</span>
              </li>
            ))}
          </ul>

          {/* Testimonial */}
          <div className="rounded-2xl border border-border/60 bg-white/70 backdrop-blur-sm p-5 shadow-sm">
            <blockquote className="text-sm font-medium leading-relaxed text-foreground">
              &ldquo;CodeDocAI saved our team over 20 hours a week on documentation. The AI-generated docs are surprisingly accurate and thorough.&rdquo;
            </blockquote>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-indigo-400 flex items-center justify-center text-xs font-bold text-white">
                SC
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Sarah Chen</p>
                <p className="text-[11px] text-muted-foreground">Engineering Lead, TechCorp</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-muted-foreground">
          Trusted by <span className="font-semibold text-foreground">10,000+</span> developers worldwide
        </p>
      </div>

      {/* Right panel – form */}
      <div className="flex w-full items-center justify-center p-6 lg:w-1/2 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2.5 mb-8 w-fit">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold text-foreground">CodeDocAI</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  )
}
