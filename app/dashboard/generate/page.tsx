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

export default function GeneratePage() {
  const [step, setStep] = useState<Step>("source");
  const [source, setSource] = useState<"upload" | "github" | null>(null);
  const [repositoryUrl, setRepositoryUrl] = useState("");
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

  /**
   * Toggle document option selection
   */
  const toggleOption = (option: DocumentType) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option],
    );
  };

  /**
   * Handle the generation process
   * Calls Gemini API for each selected document type
   */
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

      // Mock code context - in a real app, this would come from the uploaded file or GitHub repo
      const codeContext = `
// Example source code context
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

      // Build prompts based on selected options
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

      // Generate all documents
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

      // Update generated docs with results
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

  /**
   * Download generated documentation
   */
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

  /**
   * Get filename for document type
   */
  const getFilename = (docType: DocumentType): string => {
    const filenames: Record<DocumentType, string> = {
      readme: "README.md",
      functions: "FUNCTIONS.md",
      api: "API.md",
      tests: "tests.ts",
    };
    return filenames[docType];
  };

  /**
   * Get MIME type for document
   */
  const getMimeType = (docType: DocumentType): string => {
    return docType === "tests" ? "text/typescript" : "text/markdown";
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Generate Documentation
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload your source code or connect a GitHub repository to get started.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="mb-10 flex items-center gap-4">
        {(["source", "options", "generating", "complete"] as Step[]).map(
          (s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                  step === s
                    ? "bg-primary text-primary-foreground"
                    : ["source", "options", "generating", "complete"].indexOf(
                          step,
                        ) > i
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground",
                )}
              >
                {["source", "options", "generating", "complete"].indexOf(step) >
                i ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  i + 1
                )}
              </div>
              {i < 3 && (
                <div
                  className={cn(
                    "hidden h-px w-8 sm:block lg:w-16",
                    ["source", "options", "generating", "complete"].indexOf(
                      step,
                    ) > i
                      ? "bg-primary/50"
                      : "bg-border",
                  )}
                />
              )}
            </div>
          ),
        )}
      </div>

      {/* Step 1: Choose Source */}
      {step === "source" && (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">
            Choose your source
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              onClick={() => setSource("upload")}
              className={cn(
                "flex flex-col items-center gap-3 rounded-xl border-2 p-8 text-center transition-all",
                source === "upload"
                  ? "border-primary bg-primary/5"
                  : "border-border/60 bg-card hover:border-primary/30",
              )}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Upload className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Upload ZIP</h3>
              <p className="text-sm text-muted-foreground">
                Upload a .zip file of your source code
              </p>
            </button>

            <button
              onClick={() => setSource("github")}
              className={cn(
                "flex flex-col items-center gap-3 rounded-xl border-2 p-8 text-center transition-all",
                source === "github"
                  ? "border-primary bg-primary/5"
                  : "border-border/60 bg-card hover:border-primary/30",
              )}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Github className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Connect GitHub</h3>
              <p className="text-sm text-muted-foreground">
                Link a repository from your GitHub account
              </p>
            </button>
          </div>

          {source === "upload" && (
            <div className="mt-4 rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
              <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
              <p className="mt-3 text-sm font-medium text-foreground">
                Drag and drop your ZIP file here
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                or click to browse (max 50MB)
              </p>
              <Button
                variant="outline"
                className="mt-4 border-border text-foreground"
              >
                Browse Files
              </Button>
            </div>
          )}

          {source === "github" && (
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="repo" className="text-sm text-foreground">
                  Repository URL
                </Label>
                <Input
                  id="repo"
                  placeholder="https://github.com/username/repository"
                  className="border-border bg-input text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button
                variant="outline"
                className="w-fit border-border text-foreground"
              >
                <Github className="mr-2 h-4 w-4" />
                Authorize GitHub
              </Button>
            </div>
          )}

          {source && (
            <Button
              onClick={() => setStep("options")}
              className="mt-4 w-fit bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      {/* Step 2: Options */}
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
                icon: FileText,
              },
              {
                id: "functions" as DocumentType,
                label: "Function Documentation",
                desc: "Detailed function-level docs",
                icon: FileText,
              },
              {
                id: "api" as DocumentType,
                label: "API Documentation",
                desc: "Endpoint and schema documentation",
                icon: FileText,
              },
              {
                id: "tests" as DocumentType,
                label: "Unit Test Cases",
                desc: "AI-generated test suites",
                icon: FileText,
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
              variant="outline"
              onClick={() => setStep("source")}
              className="border-border text-foreground"
            >
              Back
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={selectedOptions.length === 0 || isGenerating}
              className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Generate Documentation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Generating */}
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
                Our AI is analyzing your codebase. This typically takes 30-60
                seconds.
              </p>
            </div>
          </div>

          {/* Progress for each document type */}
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

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Step 4: Complete */}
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

          {/* Generated Documents List */}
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

                  {/* Preview of generated content */}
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

          {/* Download All Button */}
          <Button
            onClick={() => {
              generatedDocs
                .filter(
                  (doc) =>
                    selectedOptions.includes(doc.id) &&
                    doc.status === "completed",
                )
                .forEach((doc) => downloadDoc(doc));
            }}
            className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Download All Files
          </Button>

          {/* Generate More Button */}
          <Button
            onClick={() => {
              setStep("source");
              setSource(null);
              setSelectedOptions([]);
              setRepositoryUrl("");
              setError(null);
            }}
            variant="outline"
            className="border-border text-foreground"
          >
            Generate More
          </Button>
        </div>
      )}
    </div>
  );
}
