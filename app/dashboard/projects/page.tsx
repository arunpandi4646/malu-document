import Link from "next/link"
import { FolderKanban, Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const projects = [
  {
    id: "next-ecommerce",
    name: "next-ecommerce",
    description: "Full-stack e-commerce built with Next.js and Stripe integration",
    language: "TypeScript",
    docsCount: 14,
    testsCount: 32,
    lastUpdated: "2 hours ago",
    status: "active" as const,
  },
  {
    id: "fastapi-backend",
    name: "fastapi-backend",
    description: "REST API backend with authentication, rate limiting, and database ORM",
    language: "Python",
    docsCount: 8,
    testsCount: 18,
    lastUpdated: "5 hours ago",
    status: "active" as const,
  },
  {
    id: "react-dashboard",
    name: "react-dashboard",
    description: "Admin dashboard with real-time analytics and data visualization",
    language: "JavaScript",
    docsCount: 22,
    testsCount: 45,
    lastUpdated: "1 day ago",
    status: "active" as const,
  },
  {
    id: "rust-cli-tool",
    name: "rust-cli-tool",
    description: "Command-line utility for processing and transforming data files",
    language: "Rust",
    docsCount: 6,
    testsCount: 12,
    lastUpdated: "3 days ago",
    status: "processing" as const,
  },
  {
    id: "go-microservice",
    name: "go-microservice",
    description: "Lightweight microservice handling user authentication flows",
    language: "Go",
    docsCount: 4,
    testsCount: 9,
    lastUpdated: "1 week ago",
    status: "active" as const,
  },
  {
    id: "vue-storefront",
    name: "vue-storefront",
    description: "Progressive web app storefront with offline capabilities",
    language: "Vue",
    docsCount: 11,
    testsCount: 28,
    lastUpdated: "2 weeks ago",
    status: "active" as const,
  },
]

function getLanguageColor(lang: string): string {
  const colors: Record<string, string> = {
    TypeScript: "bg-blue-500",
    Python: "bg-yellow-500",
    JavaScript: "bg-yellow-400",
    Rust: "bg-orange-500",
    Go: "bg-cyan-500",
    Vue: "bg-green-500",
  }
  return colors[lang] || "bg-muted-foreground"
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your connected repositories and generated documentation.
          </p>
        </div>
        <Link href="/dashboard/generate">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search projects..."
          className="border-border bg-input pl-10 text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/dashboard/projects/${project.id}`}
            className="group rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-primary/30 hover:bg-card/80"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <FolderKanban className="h-5 w-5 text-muted-foreground" />
              </div>
              {project.status === "processing" && (
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
                  Processing
                </span>
              )}
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">{project.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {project.description}
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${getLanguageColor(project.language)}`} />
                {project.language}
              </span>
              <span>{project.docsCount} docs</span>
              <span>{project.testsCount} tests</span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Updated {project.lastUpdated}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
