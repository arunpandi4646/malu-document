"use client"

import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import { 
  User, 
  Mail, 
  Shield, 
  Calendar, 
  LogOut, 
  Camera,
  Settings,
  Bell,
  CreditCard,
  Key
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/firebase"
import { signOut } from "firebase/auth"
import { cn } from "@/lib/utils"

export default function ProfilePage() {
  const { user } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      router.push("/login")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  if (!user) return null

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Profile</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="relative group">
            <div className="aspect-square rounded-3xl bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20 transition-all duration-300 group-hover:border-primary/40 group-hover:scale-[1.02] shadow-sm">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || "User"} 
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-16 w-16 text-primary" />
              )}
            </div>
            <button className="absolute bottom-4 right-4 h-10 w-10 rounded-xl bg-background border border-border shadow-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-all hover:scale-110 active:scale-95">
              <Camera className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 h-11 rounded-xl border-border/60 hover:bg-muted/50 transition-all"
              onClick={() => router.push("/dashboard/settings")}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 h-11 rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 transition-all"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Main Details */}
        <div className="space-y-6">
          {/* Account Details Card */}
          <div className="rounded-3xl border border-border bg-card shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border/50">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Account Details
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <User className="h-3 w-3" />
                    Full Name
                  </label>
                  <div className="flex h-11 items-center px-4 rounded-xl bg-muted/30 border border-border/50 font-medium text-foreground">
                    {user.displayName || "Not set"}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <Mail className="h-3 w-3" />
                    Email Address
                  </label>
                  <div className="flex h-11 items-center px-4 rounded-xl bg-muted/30 border border-border/50 font-medium text-foreground">
                    {user.email || "Not set"}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/50">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      Email Verified
                    </p>
                    <p className="text-xs text-muted-foreground">Verification status of your account email</p>
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    user.emailVerified 
                      ? "bg-emerald-100 text-emerald-700" 
                      : "bg-amber-100 text-amber-700"
                  )}>
                    {user.emailVerified ? "Verified" : "Pending"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Access Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card p-5 hover:border-primary/30 transition-colors shadow-sm cursor-pointer group">
              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Bell className="h-5 w-5 text-blue-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Notifications</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Manage your alert preferences</p>
            </div>
            
            <div className="rounded-2xl border border-border bg-card p-5 hover:border-primary/30 transition-colors shadow-sm cursor-pointer group">
              <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Key className="h-5 w-5 text-purple-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Security</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Password and 2FA settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
