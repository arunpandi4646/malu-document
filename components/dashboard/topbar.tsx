"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, LogIn, LogOut, User, Settings } from "lucide-react"

export function DashboardTopbar() {
  const { user, loading } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      router.push("/login")
    } catch (error) {
      console.error("Sign out error:", error)
    }
  }

  const getInitials = (name: string | null) => {
    if (!name) return "U"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card/50 px-5 backdrop-blur-sm">
      {/* Left: Brand breadcrumb */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">CodeDocAI</span>
          <span className="text-muted-foreground/40">/</span>
          <span className="text-sm text-muted-foreground">Dashboard</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">

        {/* Create New */}
        <Button
          size="sm"
          className="h-8 gap-1.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-sm shadow-primary/20 px-3 text-xs"
          onClick={() => router.push("/dashboard")}
        >
          <Plus className="h-3.5 w-3.5" />
          Create New
        </Button>

        {/* Auth section */}
        {loading ? (
          <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
        ) : user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                id="user-profile-menu"
                className="flex items-center gap-2 rounded-xl border border-border bg-card hover:bg-secondary px-2 py-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? "User"} />
                  <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-bold">
                    {getInitials(user.displayName)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-xs font-semibold text-foreground leading-none">
                    {user.displayName ?? "User"}
                  </span>
                  <span className="text-[10px] text-muted-foreground leading-none mt-0.5 max-w-[120px] truncate">
                    {user.email}
                  </span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 shadow-lg rounded-xl">
              <DropdownMenuLabel className="font-normal">
                <p className="text-xs font-semibold text-foreground">{user.displayName ?? "User"}</p>
                <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile" className="flex items-center gap-2 cursor-pointer">
                  <User className="h-4 w-4" />
                  <span className="text-sm">Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings" className="flex items-center gap-2 cursor-pointer">
                  <Settings className="h-4 w-4" />
                  <span className="text-sm">Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="flex items-center gap-2 text-destructive focus:text-destructive cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm">Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              id="topbar-login-btn"
              size="sm"
              variant="outline"
              className="h-8 px-3 text-xs font-semibold"
              onClick={() => router.push("/login")}
            >
              <LogIn className="h-3.5 w-3.5 mr-1.5" />
              Login
            </Button>
            <Button
              id="topbar-signup-btn"
              size="sm"
              className="h-8 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => router.push("/register")}
            >
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
