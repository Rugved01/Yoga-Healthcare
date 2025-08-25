"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Bell, Mail, Save, Smartphone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useToast } from "@/components/ui/use-toast"

export default function SettingsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loadingSettings, setLoadingSettings] = useState(true)
  const [saving, setSaving] = useState(false)

  const [settings, setSettings] = useState({
    notifications: {
      email: {
        classReminders: true,
        newCourses: true,
        promotions: false,
        newsletter: true,
      },
      push: {
        classReminders: true,
        newCourses: false,
        promotions: false,
      },
      sms: {
        classReminders: false,
        emergencyAlerts: true,
      },
    },
    privacy: {
      showProfileToOthers: true,
      shareActivityWithInstructors: true,
      allowDataAnalysis: true,
    },
    accessibility: {
      highContrast: false,
      largerText: false,
      reduceAnimations: false,
    },
  })

  useEffect(() => {
    // Redirect if not authenticated
    if (!loading && !user) {
      router.push("/login")
    }

    // Fetch user settings
    const fetchSettings = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid))

          if (userDoc.exists() && userDoc.data().settings) {
            setSettings(userDoc.data().settings)
          }
        } catch (error) {
          console.error("Error fetching settings:", error)
        } finally {
          setLoadingSettings(false)
        }
      }
    }

    if (user) {
      fetchSettings()
    }
  }, [user, loading, router])

  const handleToggle = (category, type, setting) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: {
          ...prev[category][type],
          [setting]: !prev[category][type][setting],
        },
      },
    }))
  }

  const handleSaveSettings = async () => {
    if (!user) return

    setSaving(true)

    try {
      await updateDoc(doc(db, "users", user.uid), {
        settings,
      })

      toast({
        title: "Settings Saved",
        description: "Your preferences have been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving settings:", error)
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading || loadingSettings) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
          <p className="text-sm text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300 mb-8">Settings</h1>

      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>Manage what emails you receive from us</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="email-reminders">Class Reminders</Label>
                </div>
                <Switch
                  id="email-reminders"
                  checked={settings.notifications.email.classReminders}
                  onCheckedChange={() => handleToggle("notifications", "email", "classReminders")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="email-courses">New Course Announcements</Label>
                </div>
                <Switch
                  id="email-courses"
                  checked={settings.notifications.email.newCourses}
                  onCheckedChange={() => handleToggle("notifications", "email", "newCourses")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="email-promotions">Promotions and Offers</Label>
                </div>
                <Switch
                  id="email-promotions"
                  checked={settings.notifications.email.promotions}
                  onCheckedChange={() => handleToggle("notifications", "email", "promotions")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="email-newsletter">Monthly Newsletter</Label>
                </div>
                <Switch
                  id="email-newsletter"
                  checked={settings.notifications.email.newsletter}
                  onCheckedChange={() => handleToggle("notifications", "email", "newsletter")}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Push Notifications</CardTitle>
              <CardDescription>Manage notifications on your devices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="push-reminders">Class Reminders</Label>
                </div>
                <Switch
                  id="push-reminders"
                  checked={settings.notifications.push.classReminders}
                  onCheckedChange={() => handleToggle("notifications", "push", "classReminders")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="push-courses">New Course Announcements</Label>
                </div>
                <Switch
                  id="push-courses"
                  checked={settings.notifications.push.newCourses}
                  onCheckedChange={() => handleToggle("notifications", "push", "newCourses")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="push-promotions">Promotions and Offers</Label>
                </div>
                <Switch
                  id="push-promotions"
                  checked={settings.notifications.push.promotions}
                  onCheckedChange={() => handleToggle("notifications", "push", "promotions")}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SMS Notifications</CardTitle>
              <CardDescription>Manage text message alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="sms-reminders">Class Reminders</Label>
                </div>
                <Switch
                  id="sms-reminders"
                  checked={settings.notifications.sms.classReminders}
                  onCheckedChange={() => handleToggle("notifications", "sms", "classReminders")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4 text-teal-600" />
                  <Label htmlFor="sms-emergency">Emergency Alerts</Label>
                </div>
                <Switch
                  id="sms-emergency"
                  checked={settings.notifications.sms.emergencyAlerts}
                  onCheckedChange={() => handleToggle("notifications", "sms", "emergencyAlerts")}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>Control your data and privacy preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="show-profile" className="block mb-1">
                    Show Profile to Others
                  </Label>
                  <p className="text-sm text-muted-foreground">Allow other members to see your profile information</p>
                </div>
                <Switch
                  id="show-profile"
                  checked={settings.privacy.showProfileToOthers}
                  checked={settings.privacy.showProfileToOthers}
                  onCheckedChange={() => handleToggle("privacy", "showProfileToOthers")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="share-activity" className="block mb-1">
                    Share Activity with Instructors
                  </Label>
                  <p className="text-sm text-muted-foreground">Allow instructors to see your progress and activity</p>
                </div>
                <Switch
                  id="share-activity"
                  checked={settings.privacy.shareActivityWithInstructors}
                  onCheckedChange={() => handleToggle("privacy", "shareActivityWithInstructors")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="allow-analysis" className="block mb-1">
                    Allow Data Analysis
                  </Label>
                  <p className="text-sm text-muted-foreground">Allow us to analyze your data to improve our services</p>
                </div>
                <Switch
                  id="allow-analysis"
                  checked={settings.privacy.allowDataAnalysis}
                  onCheckedChange={() => handleToggle("privacy", "allowDataAnalysis")}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accessibility" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Accessibility Settings</CardTitle>
              <CardDescription>Customize your experience to suit your needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="high-contrast" className="block mb-1">
                    High Contrast Mode
                  </Label>
                  <p className="text-sm text-muted-foreground">Increase contrast for better visibility</p>
                </div>
                <Switch
                  id="high-contrast"
                  checked={settings.accessibility.highContrast}
                  onCheckedChange={() => handleToggle("accessibility", "highContrast")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="larger-text" className="block mb-1">
                    Larger Text
                  </Label>
                  <p className="text-sm text-muted-foreground">Increase text size throughout the application</p>
                </div>
                <Switch
                  id="larger-text"
                  checked={settings.accessibility.largerText}
                  onCheckedChange={() => handleToggle("accessibility", "largerText")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="reduce-animations" className="block mb-1">
                    Reduce Animations
                  </Label>
                  <p className="text-sm text-muted-foreground">Minimize motion effects and animations</p>
                </div>
                <Switch
                  id="reduce-animations"
                  checked={settings.accessibility.reduceAnimations}
                  onCheckedChange={() => handleToggle("accessibility", "reduceAnimations")}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your account preferences and data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Account Information</h3>
                <p className="text-sm text-muted-foreground">
                  Email: {user?.email}
                  <br />
                  Account created:{" "}
                  {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : "N/A"}
                </p>
              </div>

              <div className="space-y-2 pt-4">
                <h3 className="text-lg font-medium">Data Management</h3>
                <div className="flex flex-col gap-2">
                  <Button variant="outline">Download My Data</Button>
                  <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                    Delete My Account
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex justify-end">
        <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleSaveSettings} disabled={saving}>
          {saving ? (
            <>
              <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save All Settings
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
