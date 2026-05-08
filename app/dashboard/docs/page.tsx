"use client"

import { 
  FileText, 
  BookOpen, 
  Code2, 
  Zap, 
  Terminal, 
  Cpu,
  Search,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowRight
} from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const sections = [
  {
    title: "Getting Started",
    description: "Learn the fundamentals and how to set up your first workspace.",
    icon: Zap,
    color: "bg-amber-100 text-amber-600",
    href: "/dashboard/docs/getting-started"
  },
  {
    title: "API Reference",
    description: "Full guide to our REST API endpoints and data structures.",
    icon: Code2,
    color: "bg-blue-100 text-blue-600",
    href: "/dashboard/api-docs"
  },
  {
    title: "Document Generation",
    description: "Deep dive into AI models and prompt engineering techniques.",
    icon: Sparkles,
    color: "bg-purple-100 text-purple-600",
    href: "/dashboard/docs/generation"
  },
  {
    title: "Deployment Guide",
    description: "How to export and host your generated documentation sites.",
    icon: Layers,
    color: "bg-emerald-100 text-emerald-600",
    href: "/dashboard/docs/deploy"
  }
]

export default function DocsPage() {
  const router = useRouter()

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-12 lg:p-16 border border-primary/10">
        <div className="relative z-10 max-w-2xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 mb-6">
            <BookOpen className="h-6 w-6" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Documentation Center
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Everything you need to build, generate, and deploy premium documentation using next-generation AI.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search tutorials, API keys, models..." 
                className="h-12 pl-12 rounded-2xl border-border bg-background/80 backdrop-blur-sm focus-visible:ring-primary/20 transition-all font-medium text-sm"
              />
            </div>
            <Button className="h-12 px-8 rounded-2xl bg-primary text-white font-bold hover:scale-[1.02] transition-all shadow-md shadow-primary/20 group">
              Get Started <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 pointer-events-none">
          <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-20 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((section) => (
          <div 
            key={section.title}
            onClick={() => router.push(section.href)}
            className="group cursor-pointer rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
          >
            <div className={`h-14 w-14 rounded-2xl ${section.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <section.icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">{section.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
              {section.description}
            </p>
            <div className="flex items-center text-xs font-bold text-primary group-hover:gap-2 transition-all">
              LEARN MORE <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Resources */}
      <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
        {/* Release Notes */}
        <div className="rounded-[2.5rem] border border-border bg-card/50 p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Terminal className="h-6 w-6 text-primary" />
              Latest Updates
            </h3>
            <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/5 rounded-xl font-bold text-xs uppercase tracking-wider">
              Changelog
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/30 transition-colors">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-muted flex items-center justify-center text-xs font-bold">
                1.4
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold">New Claude 3.5 Sonnet Integration</p>
                <p className="text-xs text-muted-foreground">Improved generation quality for legal and technical documents.</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Oct 12, 2023</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/30 transition-colors">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-muted flex items-center justify-center text-xs font-bold">
                1.3
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold">Enhanced PDF Parsing</p>
                <p className="text-xs text-muted-foreground">Optimized table extraction and OCR accuracy for document analysis.</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Oct 05, 2023</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="rounded-[2.5rem] bg-zinc-900 p-8 text-zinc-100 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">Need Help?</h3>
          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
            Our support engineers are available during business hours to help you solve integration challenges.
          </p>
          <div className="space-y-3">
            <Button className="w-full h-11 rounded-xl bg-white text-zinc-900 font-bold hover:bg-zinc-200 transition-colors">
              Contact Support
            </Button>
            <Button variant="outline" className="w-full h-11 rounded-xl border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-colors">
              Community Forums
            </Button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-zinc-800 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-zinc-800 flex items-center justify-center">
              <Cpu className="h-6 w-6 text-zinc-400" />
            </div>
            <div>
              <p className="text-xs font-bold">Platform Status</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">All Systems Operational</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
