"use client"

import { useState } from "react"
import { Github, Key, User, Bell, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [webhookNotifications, setWebhookNotifications] = useState(false)

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account, integrations, and preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-secondary">
          <TabsTrigger value="profile" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <User className="mr-1.5 h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="integrations" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <Key className="mr-1.5 h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <Bell className="mr-1.5 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <Shield className="mr-1.5 h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Profile */}
        <TabsContent value="profile" className="mt-6">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Profile Information</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your personal details and email address.
            </p>
            <Separator className="my-6" />
            <form className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="firstName" className="text-sm text-foreground">First Name</Label>
                  <Input
                    id="firstName"
                    defaultValue="John"
                    className="border-border bg-input text-foreground"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="lastName" className="text-sm text-foreground">Last Name</Label>
                  <Input
                    id="lastName"
                    defaultValue="Doe"
                    className="border-border bg-input text-foreground"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-sm text-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john@example.com"
                  className="border-border bg-input text-foreground"
                />
              </div>
              <Button type="submit" className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
                Save Changes
              </Button>
            </form>
          </div>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="mt-6">
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-border/60 bg-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Github className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">GitHub</h3>
                    <p className="text-sm text-muted-foreground">
                      Connect your GitHub account to import repositories.
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="border-border text-foreground">
                  Connect
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Key className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">API Key</h3>
                    <p className="text-sm text-muted-foreground">
                      Generate an API key for programmatic access.
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="border-border text-foreground">
                  Generate
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-6">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Notification Preferences</h3>
            <Separator className="my-6" />
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive updates about completed documentation jobs.
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Webhook Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Send POST requests to your webhook URL on job completion.
                  </p>
                </div>
                <Switch
                  checked={webhookNotifications}
                  onCheckedChange={setWebhookNotifications}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="mt-6">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Change Password</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your password to keep your account secure.
            </p>
            <Separator className="my-6" />
            <form className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="current" className="text-sm text-foreground">Current Password</Label>
                <Input
                  id="current"
                  type="password"
                  className="border-border bg-input text-foreground placeholder:text-muted-foreground"
                  placeholder="Enter current password"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="new" className="text-sm text-foreground">New Password</Label>
                <Input
                  id="new"
                  type="password"
                  className="border-border bg-input text-foreground placeholder:text-muted-foreground"
                  placeholder="Enter new password"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="confirm" className="text-sm text-foreground">Confirm New Password</Label>
                <Input
                  id="confirm"
                  type="password"
                  className="border-border bg-input text-foreground placeholder:text-muted-foreground"
                  placeholder="Confirm new password"
                />
              </div>
              <Button type="submit" className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
                Update Password
              </Button>
            </form>
          </div>

          <div className="mt-6 rounded-xl border border-destructive/30 bg-card p-6">
            <h3 className="text-lg font-semibold text-destructive">Danger Zone</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Permanently delete your account and all associated data.
            </p>
            <Button variant="destructive" className="mt-4">
              Delete Account
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
