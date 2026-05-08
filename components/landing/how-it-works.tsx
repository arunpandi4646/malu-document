import { Upload, Cpu, FileCheck } from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload or Connect",
    description:
      "Upload a ZIP file of your source code or connect your GitHub repository directly.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analyzes Code",
    description:
      "Our AI engine reads every file, understands the structure, and generates comprehensive documentation.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Download & Deploy",
    description:
      "Review the generated docs, make edits if needed, and download as Markdown or PDF.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Three steps to perfect documentation
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-card">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Step {item.step}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
