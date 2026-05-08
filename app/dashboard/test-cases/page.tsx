import { TestTubeDiagonal, CheckCircle2, XCircle, Clock, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const testSuites = [
  {
    project: "next-ecommerce",
    generatedAt: "2 hours ago",
    totalTests: 32,
    passing: 28,
    failing: 2,
    pending: 2,
    suites: [
      { name: "UserService.test.ts", tests: 8, passing: 7, failing: 1 },
      { name: "CartService.test.ts", tests: 6, passing: 6, failing: 0 },
      { name: "PaymentService.test.ts", tests: 10, passing: 8, failing: 1 },
      { name: "ProductService.test.ts", tests: 8, passing: 7, failing: 0 },
    ],
  },
  {
    project: "fastapi-backend",
    generatedAt: "5 hours ago",
    totalTests: 18,
    passing: 18,
    failing: 0,
    pending: 0,
    suites: [
      { name: "test_auth.py", tests: 6, passing: 6, failing: 0 },
      { name: "test_users.py", tests: 5, passing: 5, failing: 0 },
      { name: "test_projects.py", tests: 7, passing: 7, failing: 0 },
    ],
  },
]

export default function TestCasesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Test Cases</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          AI-generated unit test cases for your projects. Download and run them in your local environment.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {testSuites.map((suite) => (
          <div key={suite.project} className="rounded-xl border border-border/60 bg-card">
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <TestTubeDiagonal className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{suite.project}</h3>
                  <p className="text-xs text-muted-foreground">Generated {suite.generatedAt}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-border text-foreground">
                <Download className="mr-1 h-3.5 w-3.5" />
                Download All
              </Button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-4 border-b border-border/40">
              <div className="p-4 text-center">
                <p className="text-lg font-bold text-foreground">{suite.totalTests}</p>
                <p className="text-xs text-muted-foreground">Total Tests</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-lg font-bold text-green-400">{suite.passing}</p>
                <p className="text-xs text-muted-foreground">Passing</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-lg font-bold text-red-400">{suite.failing}</p>
                <p className="text-xs text-muted-foreground">Failing</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-lg font-bold text-yellow-400">{suite.pending}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>

            {/* Suites */}
            <div className="divide-y divide-border/40">
              {suite.suites.map((s) => (
                <div key={s.name} className="flex items-center justify-between px-6 py-3">
                  <div className="flex items-center gap-3">
                    {s.failing > 0 ? (
                      <XCircle className="h-4 w-4 text-red-400" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                    )}
                    <span className="font-mono text-sm text-foreground">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{s.tests} tests</span>
                    <span className="text-green-400">{s.passing} pass</span>
                    {s.failing > 0 && <span className="text-red-400">{s.failing} fail</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
