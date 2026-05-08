"use client"

import { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  FileText,
  Code2,
  TestTubeDiagonal,
  Download,
  GitBranch,
  Clock,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data for demo
const projectData = {
  name: "next-ecommerce",
  description: "Full-stack e-commerce built with Next.js and Stripe integration",
  language: "TypeScript",
  repo: "github.com/johndoe/next-ecommerce",
  lastGenerated: "2 hours ago",
  files: 87,
  functions: 234,
}

const generatedDocs = [
  { type: "README", status: "completed", generatedAt: "2 hours ago", words: 1200 },
  { type: "API Documentation", status: "completed", generatedAt: "2 hours ago", words: 3400 },
  { type: "Function Docs", status: "completed", generatedAt: "2 hours ago", words: 8900 },
  { type: "Unit Test Cases", status: "completed", generatedAt: "3 hours ago", words: 5600 },
]

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/projects"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{slug}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{projectData.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                {projectData.language}
              </span>
              <span className="flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5" />
                {projectData.repo}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Last generated {projectData.lastGenerated}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-border text-foreground">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Repo
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Regenerate
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border/60 bg-card p-4">
          <p className="text-xs text-muted-foreground">Files Analyzed</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{projectData.files}</p>
        </div>
        <div className="rounded-xl border border-border/60 bg-card p-4">
          <p className="text-xs text-muted-foreground">Functions Found</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{projectData.functions}</p>
        </div>
        <div className="rounded-xl border border-border/60 bg-card p-4">
          <p className="text-xs text-muted-foreground">Docs Generated</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{generatedDocs.length}</p>
        </div>
        <div className="rounded-xl border border-border/60 bg-card p-4">
          <p className="text-xs text-muted-foreground">Total Words</p>
          <p className="mt-1 text-2xl font-bold text-foreground">
            {generatedDocs.reduce((acc, d) => acc + d.words, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Generated Outputs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-secondary">
          <TabsTrigger value="all" className="data-[state=active]:bg-card data-[state=active]:text-foreground">All</TabsTrigger>
          <TabsTrigger value="docs" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Docs</TabsTrigger>
          <TabsTrigger value="tests" className="data-[state=active]:bg-card data-[state=active]:text-foreground">Tests</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="flex flex-col gap-3">
            {generatedDocs.map((doc) => (
              <div
                key={doc.type}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {doc.type.includes("Test") ? (
                      <TestTubeDiagonal className="h-5 w-5 text-primary" />
                    ) : doc.type.includes("API") ? (
                      <Code2 className="h-5 w-5 text-primary" />
                    ) : (
                      <FileText className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{doc.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {doc.words.toLocaleString()} words &middot; Generated {doc.generatedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground">
                    <Download className="mr-1 h-3.5 w-3.5" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="docs" className="mt-4">
          <div className="flex flex-col gap-3">
            {generatedDocs.filter(d => !d.type.includes("Test")).map((doc) => (
              <div
                key={doc.type}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {doc.type.includes("API") ? (
                      <Code2 className="h-5 w-5 text-primary" />
                    ) : (
                      <FileText className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{doc.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {doc.words.toLocaleString()} words &middot; Generated {doc.generatedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground">
                    <Download className="mr-1 h-3.5 w-3.5" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tests" className="mt-4">
          <div className="flex flex-col gap-3">
            {generatedDocs.filter(d => d.type.includes("Test")).map((doc) => (
              <div
                key={doc.type}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TestTubeDiagonal className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{doc.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {doc.words.toLocaleString()} words &middot; Generated {doc.generatedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground">
                    <Download className="mr-1 h-3.5 w-3.5" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
