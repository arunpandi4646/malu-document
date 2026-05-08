"use client"

import { useState, useRef } from "react"
import {
  Sparkles, FileText, Github, GraduationCap, User, BookOpen,
  Download, RefreshCw, Copy, Check, ChevronDown, ChevronUp,
  AlertCircle, Loader2, FileDown, ListChecks, Upload, X, Paperclip,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

// ─── Default college document sections ───────────────────────────────────────
const DEFAULT_SECTIONS = [
  "Introduction",
  "Literature Review / Existing System",
  "Proposed System",
  "System Requirements",
  "System Design",
  "Implementation",
  "Testing",
  "Screenshots",
  "Conclusion",
  "Future Enhancements",
  "Bibliography / References",
  "Appendix",
]

// ─── Minimal Markdown → HTML converter ──────────────────────────────────────
function markdownToHtml(md: string): string {
  let html = md
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/```[\w]*\n?([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    .replace(/^---$/gm, "<hr/>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br/>")
  html = html.replace(/(<li>.*?<\/li>)/gs, "<ul>$1</ul>")
  return `<p>${html}</p>`
}

function MarkdownPreview({ content }: { content: string }) {
  return <div className="prose-doc" dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }} />
}

// ─── Collapsible Input Card ──────────────────────────────────────────────────
function InputCard({ id, icon: Icon, title, subtitle, children, defaultOpen = true, accentColor = "primary" }: {
  id: string; icon: React.ElementType; title: string; subtitle: string;
  children: React.ReactNode; defaultOpen?: boolean; accentColor?: string;
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="group/card rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 overflow-hidden">
      <button id={id} onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/20 transition-colors">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br shadow-sm transition-transform duration-200 group-hover/card:scale-105",
            accentColor === "violet" ? "from-violet-500/20 to-purple-500/10" :
            accentColor === "emerald" ? "from-emerald-500/20 to-teal-500/10" :
            accentColor === "amber" ? "from-amber-500/20 to-orange-500/10" :
            "from-primary/20 to-indigo-500/10"
          )}>
            <Icon className={cn("h-4.5 w-4.5",
              accentColor === "violet" ? "text-violet-600" :
              accentColor === "emerald" ? "text-emerald-600" :
              accentColor === "amber" ? "text-amber-600" : "text-primary"
            )} />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <p className="text-[11px] text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      <div className={cn("grid transition-all duration-300", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5 border-t border-border/30 pt-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
export default function DocumentDashboard() {
  const [name, setName] = useState("")
  const [title, setTitle] = useState("")
  const [github, setGithub] = useState("")
  const [sections, setSections] = useState<string[]>([...DEFAULT_SECTIONS])
  const [referenceFile, setReferenceFile] = useState<{ name: string; content: string } | null>(null)
  const [isReadingFile, setIsReadingFile] = useState(false)

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedDoc, setGeneratedDoc] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<"preview" | "raw">("preview")

  const previewRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canGenerate = name.trim() && title.trim()

  const toggleSection = (s: string) => {
    setSections(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  // ── File picker handler ──────────────────────────────────────────────────
  const handleFilePick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsReadingFile(true)
    try {
      const text = await file.text()
      setReferenceFile({ name: file.name, content: text })
    } catch {
      setError(`Failed to read file: ${file.name}`)
    } finally {
      setIsReadingFile(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const removeReferenceFile = () => setReferenceFile(null)

  const removeSection = (s: string) => setSections(prev => prev.filter(x => x !== s))

  // ── Generate ────────────────────────────────────────────────────────────────
  const handleGenerate = async () => {
    if (!canGenerate) return
    setIsGenerating(true); setError(null); setGeneratedDoc("")
    try {
      const res = await fetch("/api/groq-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, title, github, sections, referenceContent: referenceFile?.content || "" }),
      })
      const data = await res.json() as { content?: string; error?: string }
      if (!res.ok || data.error) throw new Error(data.error || "Failed to generate document.")
      setGeneratedDoc(data.content || "")
      setActiveTab("preview")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleReset = () => {
    setName(""); setTitle(""); setGithub("")
    setSections([...DEFAULT_SECTIONS]); setReferenceFile(null)
    setGeneratedDoc(""); setError(null)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedDoc)
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadMd = () => {
    const blob = new Blob([generatedDoc], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a"); a.href = url; a.download = `${title || "document"}.md`; a.click()
    URL.revokeObjectURL(url)
  }

  const handleDownloadPdf = () => {
    const html = markdownToHtml(generatedDoc)
    const win = window.open("", "_blank")
    if (!win) return
    win.document.write(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>${title || "Project Document"}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Inter',system-ui,sans-serif;font-size:13px;line-height:1.8;color:#1e293b;padding:56px 64px;max-width:900px;margin:0 auto}
        h1{font-size:26px;font-weight:700;margin:0 0 6px;color:#0f172a;border-bottom:3px solid #6366f1;padding-bottom:12px;margin-bottom:24px}
        h2{font-size:19px;font-weight:700;margin:36px 0 12px;color:#1e293b;border-left:4px solid #6366f1;padding-left:14px}
        h3{font-size:15px;font-weight:600;margin:20px 0 8px;color:#334155}
        p{margin:8px 0;color:#475569}
        ul,ol{margin:8px 0 8px 24px}
        li{margin:4px 0;color:#475569}
        code{background:#f1f5f9;border-radius:4px;padding:2px 6px;font-family:'Fira Code',monospace;font-size:11px;color:#7c3aed}
        pre{background:#0f172a;color:#e2e8f0;padding:16px;border-radius:8px;font-size:11px;overflow-x:auto;margin:12px 0}
        pre code{background:none;color:inherit;padding:0}
        strong{font-weight:600;color:#0f172a}
        hr{border:none;border-top:1px solid #e2e8f0;margin:28px 0}
        @media print{body{padding:24px 40px}h2{page-break-before:auto}}
      </style></head><body>${html}</body></html>`)
    win.document.close(); win.focus()
    setTimeout(() => { win.print(); win.close() }, 600)
  }

  return (
    <>
      <style>{`
        .prose-doc{color:var(--foreground);font-size:14px;line-height:1.8}
        .prose-doc h1{font-size:24px;font-weight:700;margin:0 0 8px;padding-bottom:10px;border-bottom:2px solid hsl(var(--primary)/0.3)}
        .prose-doc h2{font-size:18px;font-weight:700;margin:28px 0 10px;padding-left:12px;border-left:3px solid hsl(var(--primary));color:hsl(var(--primary))}
        .prose-doc h3{font-size:15px;font-weight:600;margin:18px 0 6px}
        .prose-doc p{margin:6px 0}
        .prose-doc ul,.prose-doc ol{margin:6px 0 6px 20px}
        .prose-doc li{margin:3px 0}
        .prose-doc code{background:hsl(var(--muted));border-radius:4px;padding:1px 5px;font-family:monospace;font-size:12px;color:hsl(var(--primary))}
        .prose-doc pre{background:hsl(var(--muted));border-radius:8px;padding:14px;font-size:12px;overflow-x:auto;margin:10px 0}
        .prose-doc pre code{background:none;padding:0}
        .prose-doc strong{font-weight:600}
        .prose-doc hr{border:none;border-top:1px solid hsl(var(--border));margin:20px 0}
        .glow-btn{box-shadow:0 0 24px hsl(var(--primary)/0.3)}
        .glow-btn:hover{box-shadow:0 0 36px hsl(var(--primary)/0.5)}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .float-anim{animation:float 3s ease-in-out infinite}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        .shimmer{background:linear-gradient(90deg,transparent 30%,hsl(var(--primary)/0.06) 50%,transparent 70%);background-size:200% 100%;animation:shimmer 2s infinite}
      `}</style>

      <div className="mx-auto max-w-7xl w-full pb-16">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-primary to-violet-600 shadow-lg shadow-primary/25 float-anim">
                <GraduationCap className="text-white h-6 w-6" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-card" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">
                Project Document Generator
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-primary" />
                AI-powered college project documentation · Gemini 2.5 Flash
              </p>
            </div>
          </div>
          <button onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors border border-border/60 rounded-xl px-3.5 py-2 hover:border-primary/30 hover:bg-muted/30">
            <RefreshCw className="h-3.5 w-3.5" /> Reset All
          </button>
        </div>

        {/* ── Layout ──────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.15fr] gap-6">

          {/* ── LEFT: Input Form ─────────────────────────────────────────── */}
          <div className="flex flex-col gap-4">

            {/* Student Name */}
            <InputCard id="card-name" icon={User} title="Student Name" subtitle="Your full name as it will appear on the document" accentColor="primary">
              <Input id="input-name" placeholder="e.g. Malu Krishnan" value={name} onChange={e => setName(e.target.value)}
                className="rounded-xl border-border/60 bg-muted/20 text-foreground focus-visible:ring-primary/30 h-11 text-sm" />
            </InputCard>

            {/* Project Title */}
            <InputCard id="card-title" icon={BookOpen} title="Project Title" subtitle="The title of your college project" accentColor="violet">
              <Input id="input-title" placeholder="e.g. AI-Powered Document Generation System" value={title} onChange={e => setTitle(e.target.value)}
                className="rounded-xl border-border/60 bg-muted/20 text-foreground focus-visible:ring-primary/30 h-11 text-sm" />
            </InputCard>

            {/* GitHub Repository */}
            <InputCard id="card-github" icon={Github} title="GitHub Repository" subtitle="Optional: link to your project repository" accentColor="emerald" defaultOpen={false}>
              <Input id="input-github" placeholder="https://github.com/username/repository" value={github} onChange={e => setGithub(e.target.value)}
                className="rounded-xl border-border/60 bg-muted/20 text-foreground focus-visible:ring-primary/30 h-11 text-sm" />
            </InputCard>

            {/* Document Sections */}
            <InputCard id="card-sections" icon={ListChecks} title="Document Sections" subtitle="Select which sections to include in the document" accentColor="amber">
              <div className="space-y-3">
                {/* Section chips */}
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_SECTIONS.map(s => {
                    const active = sections.includes(s)
                    return (
                      <button key={s} onClick={() => toggleSection(s)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border",
                          active
                            ? "bg-primary/10 text-primary border-primary/30 shadow-sm shadow-primary/10"
                            : "bg-muted/30 text-muted-foreground border-border/40 hover:border-primary/20 hover:text-foreground"
                        )}>
                        {s}
                      </button>
                    )
                  })}
                  {/* Custom added sections */}
                  {sections.filter(s => !DEFAULT_SECTIONS.includes(s)).map(s => (
                    <button key={s} onClick={() => removeSection(s)}
                      className="group/chip px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-600 border border-violet-500/30 flex items-center gap-1.5 transition-all hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30">
                      {s} <X className="h-3 w-3 opacity-60 group-hover/chip:opacity-100" />
                    </button>
                  ))}
                </div>

                {/* Add reference document */}
                <div className="flex flex-col gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".pdf,.docx,.doc,.txt,.md,.rtf"
                    onChange={handleFileChange}
                  />
                  <button onClick={handleFilePick} disabled={isReadingFile}
                    className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-primary/10 to-violet-500/10 text-primary border border-primary/20 hover:from-primary/15 hover:to-violet-500/15 transition-all duration-200 disabled:opacity-50">
                    {isReadingFile ? (
                      <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Reading file...</>
                    ) : (
                      <><Upload className="h-3.5 w-3.5" /> Add Reference Document</>
                    )}
                  </button>

                  {/* Show uploaded file */}
                  {referenceFile && (
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                      <div className="flex items-center gap-2 min-w-0">
                        <Paperclip className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 truncate">{referenceFile.name}</span>
                        <span className="text-[10px] text-muted-foreground shrink-0">({(referenceFile.content.length / 1024).toFixed(1)} KB)</span>
                      </div>
                      <button onClick={removeReferenceFile} className="text-muted-foreground hover:text-red-500 transition-colors shrink-0 ml-2">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <p className="text-[10px] text-muted-foreground">
                  {sections.length} section{sections.length !== 1 ? "s" : ""} selected · Click to toggle · Upload a reference doc for better results
                </p>
              </div>
            </InputCard>

            {/* ── Generate Button ───────────────────────────────────────────── */}
            <div className="flex flex-col gap-3 mt-1">
              <Button id="btn-generate" onClick={handleGenerate} disabled={isGenerating || !canGenerate}
                className={cn(
                  "w-full h-13 font-bold text-sm tracking-wide rounded-xl transition-all duration-300 glow-btn",
                  "bg-gradient-to-r from-indigo-500 via-primary to-violet-600 text-white hover:opacity-90 disabled:opacity-40 disabled:shadow-none"
                )}>
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4.5 w-4.5 animate-spin" /> Generating Document...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5" /> GENERATE PROJECT DOCUMENT
                  </span>
                )}
              </Button>
              {!canGenerate && (
                <p className="text-[11px] text-muted-foreground text-center">
                  Enter your name and project title to generate.
                </p>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800/50 p-4">
                <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}
          </div>

          {/* ── RIGHT: Output Preview ─────────────────────────────────────── */}
          <div className="flex flex-col">
            <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm shadow-sm overflow-hidden flex flex-col flex-1">

              {/* Output Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/30 bg-gradient-to-r from-muted/20 to-transparent">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-violet-500/10">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Generated Document</p>
                    <p className="text-[10px] text-muted-foreground">
                      {generatedDoc ? `${generatedDoc.split(" ").length} words · ${generatedDoc.length} chars` : "Output will appear here after generation"}
                    </p>
                  </div>
                </div>
                {generatedDoc && (
                  <div className="flex items-center gap-1 bg-muted/30 rounded-lg p-1">
                    {(["preview", "raw"] as const).map(tab => (
                      <button key={tab} onClick={() => setActiveTab(tab)}
                        className={cn("px-3 py-1 rounded-md text-xs font-semibold transition-all capitalize",
                          activeTab === tab ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                        )}>
                        {tab === "raw" ? "Markdown" : tab}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Output Body */}
              <div ref={previewRef} className="flex-1 overflow-y-auto p-6 min-h-[420px]">

                {/* Loading */}
                {isGenerating && (
                  <div className="flex flex-col items-center justify-center gap-5 py-16">
                    <div className="relative h-16 w-16">
                      <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                      <div className="absolute inset-2 rounded-full border-2 border-violet-500/20 border-b-violet-500 animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
                      <GraduationCap className="absolute inset-0 m-auto h-5 w-5 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-foreground">Generating your project document...</p>
                      <p className="text-xs text-muted-foreground mt-1">Gemini 2.5 Flash is writing your {sections.length} sections</p>
                    </div>
                    <div className="w-full max-w-sm space-y-3">
                      {[85, 55, 92, 45, 70, 60].map((w, i) => (
                        <div key={i} className="h-3 rounded-full shimmer bg-muted" style={{ width: `${w}%`, animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty state */}
                {!isGenerating && !generatedDoc && (
                  <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-muted/60 to-muted/30 border border-border/40">
                      <GraduationCap className="h-9 w-9 text-muted-foreground/40" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">No document generated yet</p>
                      <p className="text-xs text-muted-foreground/70 mt-1">Fill in your details and click Generate</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 mt-2 w-full max-w-xs">
                      {["Introduction", "System Design", "Implementation", "Testing", "Conclusion", "References"].map(s => (
                        <div key={s} className="rounded-lg border border-dashed border-border/40 bg-muted/15 px-2 py-2 text-[10px] text-muted-foreground/60 text-center">
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Content */}
                {!isGenerating && generatedDoc && (
                  activeTab === "preview"
                    ? <MarkdownPreview content={generatedDoc} />
                    : <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed">{generatedDoc}</pre>
                )}
              </div>

              {/* Download bar */}
              {generatedDoc && (
                <div className="px-5 py-3.5 border-t border-border/30 bg-gradient-to-r from-emerald-500/5 to-transparent flex items-center justify-between gap-3 flex-wrap">
                  <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-emerald-500" /> Document ready — download or copy
                  </Label>
                  <div className="flex items-center gap-2">
                    <button id="btn-copy" onClick={handleCopy}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border/60 rounded-xl px-3 py-1.5 transition-all hover:border-primary/30">
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "Copied!" : "Copy"}
                    </button>
                    <button id="btn-download-md" onClick={handleDownloadMd}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border/60 rounded-xl px-3 py-1.5 transition-all hover:border-primary/30">
                      <Download className="h-3.5 w-3.5" /> .MD
                    </button>
                    <button id="btn-download-pdf" onClick={handleDownloadPdf}
                      className="flex items-center gap-1.5 text-xs text-white bg-gradient-to-r from-indigo-500 via-primary to-violet-600 rounded-xl px-4 py-1.5 transition-all hover:opacity-90 font-semibold shadow-sm shadow-primary/20">
                      <FileDown className="h-3.5 w-3.5" /> PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
