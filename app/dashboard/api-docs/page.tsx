import { Code2, ExternalLink, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/projects",
    description: "List all projects for the authenticated user",
    response: '{ "projects": [{ "id": "...", "name": "..." }] }',
  },
  {
    method: "POST",
    path: "/api/v1/projects",
    description: "Create a new project by uploading source code",
    response: '{ "project": { "id": "...", "status": "processing" } }',
  },
  {
    method: "GET",
    path: "/api/v1/projects/:id/docs",
    description: "Get generated documentation for a project",
    response: '{ "docs": [{ "type": "readme", "content": "..." }] }',
  },
  {
    method: "POST",
    path: "/api/v1/generate",
    description: "Trigger documentation generation for a project",
    response: '{ "job_id": "...", "status": "queued" }',
  },
  {
    method: "GET",
    path: "/api/v1/jobs/:id",
    description: "Check the status of a generation job",
    response: '{ "job_id": "...", "status": "completed", "progress": 100 }',
  },
]

function getMethodColor(method: string) {
  const colors: Record<string, string> = {
    GET: "bg-green-500/10 text-green-400",
    POST: "bg-blue-500/10 text-blue-400",
    PUT: "bg-yellow-500/10 text-yellow-400",
    DELETE: "bg-red-500/10 text-red-400",
  }
  return colors[method] || "bg-muted text-muted-foreground"
}

export default function ApiDocsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">API Documentation</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            REST API reference for the CodeDocAI platform. Use these endpoints to integrate with your workflows.
          </p>
        </div>
        <Button variant="outline" className="border-border text-foreground">
          <ExternalLink className="mr-2 h-4 w-4" />
          OpenAPI Spec
        </Button>
      </div>

      {/* Base URL */}
      <div className="mb-8 rounded-xl border border-border/60 bg-card p-5">
        <p className="text-xs font-medium text-muted-foreground uppercase">Base URL</p>
        <div className="mt-2 flex items-center gap-3">
          <code className="flex-1 rounded-lg bg-secondary px-4 py-2 font-mono text-sm text-foreground">
            https://api.codedocai.com/v1
          </code>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" aria-label="Copy base URL">
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Endpoints */}
      <div className="flex flex-col gap-4">
        {endpoints.map((endpoint, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/60 bg-card overflow-hidden"
          >
            <div className="flex items-center gap-4 px-6 py-4">
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-bold ${getMethodColor(endpoint.method)}`}
              >
                {endpoint.method}
              </span>
              <code className="font-mono text-sm text-foreground">{endpoint.path}</code>
            </div>
            <div className="border-t border-border/40 px-6 py-4">
              <p className="text-sm text-muted-foreground">{endpoint.description}</p>
              <div className="mt-3">
                <p className="mb-1 text-xs font-medium text-muted-foreground">Response</p>
                <pre className="overflow-x-auto rounded-lg bg-secondary p-3 font-mono text-xs text-foreground">
                  {endpoint.response}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
