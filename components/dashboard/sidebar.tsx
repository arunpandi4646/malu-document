"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sparkles,
  FileText,
  Palette,
  LayoutTemplate,
  User,
  MessageSquare,
  Settings,
  Code2,
  PanelLeftClose,
  PanelLeftOpen,
  Upload,
  Loader2,
} from "lucide-react"
import { storage } from "@/lib/firebase"
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage"
import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Create", href: "/dashboard", icon: Sparkles },
  { label: "Docs", href: "/dashboard/docs", icon: FileText },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 1. Validation
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]
    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload only PDF or DOCX files.")
      return
    }

    if (!user) {
      toast.error("You must be logged in to upload files.")
      return
    }

    setIsUploading(true)

    try {
      // 2. Implementation: Firebase Storage Ref
      const storageRef = ref(storage, `uploads/${user.uid}/${Date.now()}-${file.name}`)

      // 3. Start Upload
      const uploadTask = uploadBytesResumable(storageRef, file)

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          console.log(`Upload is ${progress}% done`)
        },
        (error) => {
          console.error("Upload error:", error)
          toast.error("Failed to upload file.")
          setIsUploading(false)
        },
        async () => {
          // 4. Success
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
          console.log("File available at:", downloadURL)

          toast.success(`${file.name} uploaded successfully!`, {
            description: "Your file is being processed for AI analysis.",
          })

          // Clear the input
          if (fileInputRef.current) fileInputRef.current.value = ""
          setIsUploading(false)
        }
      )
    } catch (err) {
      console.error(err)
      toast.error("An unexpected error occurred during upload.")
      setIsUploading(false)
    }
  }

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 ease-in-out relative",
        collapsed ? "w-[60px]" : "w-[72px]"
      )}
    >
      {/* Logo */}
      <div className="flex flex-col items-center pt-5 pb-3">
        <Link
          href="/dashboard"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90 transition-all duration-200 hover:scale-105"
          aria-label="CodeDocAI Home"
        >
          <Code2 className="h-5 w-5" />
        </Link>
      </div>

      <div className="mx-3 my-1 h-px bg-sidebar-border" />

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-none">
        <ul className="flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={item.label}
                  className={cn(
                    "group flex flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] font-semibold tracking-wide transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                        : "group-hover:bg-secondary"
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                  </div>
                  <span className="leading-none">{item.label}</span>
                </Link>
              </li>
            )
          })}

          <div className="mx-2 my-2 h-px bg-sidebar-border/50" />

          {/* Action Items - Import */}
          <li>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              title="Import File (PDF, DOCX)"
              className="w-full group flex flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] font-semibold tracking-wide transition-all duration-200 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-50"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg group-hover:bg-secondary transition-all duration-200">
                {isUploading ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
                ) : (
                  <Upload className="h-4 w-4 shrink-0" />
                )}
              </div>
              <span className="leading-none">{isUploading ? "Uploading..." : "Import"}</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
            />
          </li>
        </ul>
      </nav>

      {/* Bottom toggle */}
      <div className="border-t border-sidebar-border py-3 flex flex-col items-center">
        <button
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-200"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>
    </aside>
  )
}
