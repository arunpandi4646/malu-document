"use client";

import { useState } from "react";
import {
  Upload,
  Github,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import {
  buildReadmePrompt,
  buildFunctionDocPrompt,
  buildApiDocPrompt,
  buildTestPrompt,
  generateWithGemini,
} from "@/lib/gemini";

type Step = "source" | "options" | "generating" | "complete";
type DocumentType = "readme" | "functions" | "api" | "tests";

interface GeneratedDoc {
  id: DocumentType;
  label: string;
  content: string;
  status: "pending" | "generating" | "completed" | "error";
  error?: string;
}

/**
 * Test page for the generate feature without authentication
 */
export default function GenerateTestPage() {
  const [step, setStep] = useState<Step>("options");
  const [selectedOptions, setSelectedOptions] = useState<DocumentType[]>([]);
  const [generatedDocs, setGeneratedDocs] = useState<GeneratedDoc[]>([
    {
      id: "readme",
      label: "README Documentation",
      content: "",
      status: "pending",
    },
    {
      id: "functions",
      label: "Function Documentation",
      content: "",
      status: "pending",
    },
    { id: "api", label: "API Documentation", content: "", status: "pending" },
    { id: "tests", label: "Unit Test Cases", content: "", status: "pending" },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleOption = (option: DocumentType) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option],
    );
  };

  const handleGenerate = async () => {
    console.log("🚀 Generate button clicked!", {
      selectedOptions,
      isGenerating,
    });

    try {
      setError(null);
      setIsGenerating(true);
      setStep("generating");

      console.log("📝 Marked docs as generating");

      // Mark selected documents as "generating"
      setGeneratedDocs((prev) =>
        prev.map((doc) =>
          selectedOptions.includes(doc.id)
            ? { ...doc, status: "generating" as const }
            : doc,
        ),
      );

      const codeContext = `
export function analyze(data: unknown[]): { count: number; items: string[] } {
  return { count: data.length, items: data.map(String) }
}

export async function fetchFromApi(url: string): Promise<Response> {
  return fetch(url, { method: 'GET' })
}

interface Config {
  apiKey: string
  timeout: number
  retries: number
}
`;

      const prompts: { type: DocumentType; prompt: string }[] = [];

      if (selectedOptions.includes("readme")) {
        prompts.push({
          type: "readme",
          prompt: buildReadmePrompt(codeContext),
        });
      }
      if (selectedOptions.includes("functions")) {
        prompts.push({
          type: "functions",
          prompt: buildFunctionDocPrompt(codeContext),
        });
      }
      if (selectedOptions.includes("api")) {
        prompts.push({ type: "api", prompt: buildApiDocPrompt(codeContext) });
      }
      if (selectedOptions.includes("tests")) {
        prompts.push({ type: "tests", prompt: buildTestPrompt(codeContext) });
      }

      console.log("📬 Sending prompts to API:", prompts);

      const results = await Promise.allSettled(
        prompts.map((p) =>
          generateWithGemini({ prompt: p.prompt, documentType: p.type })
            .then((result) => {
              console.log(`✓ Generated ${p.type}:`, result);
              return {
                type: p.type,
                content: result.content,
              };
            })
            .catch((error) => {
              console.error(`✗ Failed to generate ${p.type}:`, error);
              throw error;
            }),
        ),
      );

      console.log("All generation results:", results);

      const resultMap = new Map<
        DocumentType,
        {
          status: "fulfilled" | "rejected";
          value?: { type: DocumentType; content: string };
          reason?: Error;
        }
      >();
      results.forEach((result, index) => {
        const docType = prompts[index].type;
        if (result.status === "fulfilled") {
          resultMap.set(docType, result);
        } else if (result.status === "rejected") {
          resultMap.set(docType, result);
        }
      });

      setGeneratedDocs((prev) =>
        prev.map((doc) => {
          if (!selectedOptions.includes(doc.id)) {
            return doc;
          }

          const result = resultMap.get(doc.id);

          if (result && result.status === "fulfilled") {
            return {
              ...doc,
              status: "completed",
              content: result.value?.content || "",
            };
          }

          if (result && result.status === "rejected") {
            return {
              ...doc,
              status: "error",
              error:
                result.reason instanceof Error
                  ? result.reason.message
                  : "Generation failed",
            };
          }

          return { ...doc, status: "pending" };
        }),
      );

      setStep("complete");
    } catch (err) {
      console.error("❌ Generation error caught:", err);
      const errorMsg =
        err instanceof Error
          ? err.message
          : "An error occurred during generation";
      setError(errorMsg);
      console.error("Generation error:", err);
    } finally {
      console.log("🏁 Generation complete, setting isGenerating to false");
      setIsGenerating(false);
    }
  };

  const downloadDoc = (doc: GeneratedDoc) => {
    const element = document.createElement("a");
    const filename = getFilename(doc.id);
    const mimeType = getMimeType(doc.id);

    const blob = new Blob([doc.content], { type: mimeType });
    element.href = URL.createObjectURL(blob);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(element.href);
  };

  const getFilename = (docType: DocumentType): string => {
    const filenames: Record<DocumentType, string> = {
      readme: "README.md",
      functions: "FUNCTIONS.md",
      api: "API.md",
      tests: "tests.ts",
    };
    return filenames[docType];
  };

  const getMimeType = (docType: DocumentType): string => {
    return docType === "tests" ? "text/typescript" : "text/markdown";
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">
            Generate Documentation (Test)
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Select documentation types and click Generate to test the API
            integration. Check the browser console (F12) for debug logs.
          </p>
        </div>

        {step === "options" && (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-semibold text-foreground">
              What would you like to generate?
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  id: "readme" as DocumentType,
                  label: "README Documentation",
                  desc: "Project overview and setup guide",
                },
                {
                  id: "functions" as DocumentType,
                  label: "Function Documentation",
                  desc: "Detailed function-level docs",
                },
                {
                  id: "api" as DocumentType,
                  label: "API Documentation",
                  desc: "Endpoint and schema documentation",
                },
                {
                  id: "tests" as DocumentType,
                  label: "Unit Test Cases",
                  desc: "AI-generated test suites",
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/30"
                >
                  <input
                    type="checkbox"
                    checked={selectedOptions.includes(opt.id)}
                    onChange={() => toggleOption(opt.id)}
                    className="mt-0.5 accent-[oklch(0.55_0.2_265)]"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {opt.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-3">
              <Button
                onClick={handleGenerate}
                disabled={selectedOptions.length === 0 || isGenerating}
                className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {isGenerating ? "Generating..." : "Generate Documentation"}
                {!isGenerating && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </div>

            <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-900 dark:bg-blue-900/20 dark:text-blue-200">
              <p className="font-semibold mb-2">Debug Instructions:</p>
              <ol className="space-y-1 list-decimal list-inside">
                <li>Select at least one documentation type above</li>
                <li>Click "Generate Documentation" button</li>
                <li>Open browser console (F12) to see debug logs</li>
                <li>Wait for generation to complete</li>
              </ol>
            </div>
          </div>
        )}

        {step === "generating" && (
          <div className="flex flex-col gap-6 py-8">
            <div className="flex flex-col items-center gap-6 text-center mb-8">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Generating Documentation
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our AI is analyzing your codebase. This may take 30-60
                  seconds...
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {generatedDocs
                .filter((doc) => selectedOptions.includes(doc.id))
                .map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 rounded-lg border border-border/60 bg-card p-4"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {doc.label}
                      </p>
                    </div>
                    {doc.status === "generating" && (
                      <>
                        <div className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                          <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
                        </div>
                      </>
                    )}
                    {doc.status === "completed" && (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="text-xs font-medium">Complete</span>
                      </div>
                    )}
                    {doc.status === "error" && (
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-xs font-medium">Error</span>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {step === "complete" && (
          <div className="flex flex-col items-center gap-6 py-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground">
                Documentation Generated
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {selectedOptions.length} documentation{" "}
                {selectedOptions.length === 1 ? "type has" : "types have"} been
                generated successfully.
              </p>
            </div>

            <div className="w-full max-w-md space-y-3">
              {generatedDocs
                .filter((doc) => selectedOptions.includes(doc.id))
                .map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/30"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {doc.status === "completed" ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-red-600" />
                        )}
                        <span className="text-sm font-medium text-foreground">
                          {doc.label}
                        </span>
                      </div>
                      {doc.status === "completed" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => downloadDoc(doc)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          Download
                        </Button>
                      )}
                    </div>

                    {doc.status === "completed" && (
                      <div className="mt-2 max-h-40 overflow-y-auto rounded bg-secondary/30 p-3">
                        <p className="whitespace-pre-wrap text-xs text-muted-foreground line-clamp-5">
                          {doc.content}
                        </p>
                      </div>
                    )}

                    {doc.status === "error" && (
                      <div className="mt-2 rounded bg-red-500/10 p-3">
                        <p className="text-xs text-red-600">
                          {doc.error || "Generation failed"}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
            </div>

            <Button
              onClick={() => {
                setStep("options");
                setSelectedOptions([]);
                setError(null);
                setGeneratedDocs((prev) =>
                  prev.map((doc) => ({
                    ...doc,
                    status: "pending",
                    content: "",
                  })),
                );
              }}
              variant="outline"
              className="border-border text-foreground"
            >
              Generate More
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
