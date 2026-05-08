import { FileText, Code2, TestTubeDiagonal, GitBranch, Download, History } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "README Generation",
    description:
      "Automatically generate comprehensive README files with project overview, setup instructions, and usage examples.",
  },
  {
    icon: Code2,
    title: "Function Documentation",
    description:
      "Detailed documentation for every function, class, and module with parameter descriptions and return types.",
  },
  {
    icon: TestTubeDiagonal,
    title: "Unit Test Cases",
    description:
      "AI generates meaningful test cases covering edge cases, happy paths, and error scenarios for your codebase.",
  },
  {
    icon: GitBranch,
    title: "GitHub Integration",
    description:
      "Connect your GitHub repositories directly. We pull your code and generate docs without manual uploads.",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    description:
      "Download your generated documentation as Markdown, PDF, or integrate directly into your repository.",
  },
  {
    icon: History,
    title: "Version History",
    description:
      "Track all your documentation generations. Compare versions and restore previous outputs anytime.",
  },
]

export function Features() {
  return (
    <section id="features" className="px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">Features</p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Everything you need to document your code
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            From README files to unit tests, CodeDocAI covers every aspect of code documentation
            with AI-powered precision.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
