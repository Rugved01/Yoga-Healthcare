"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"

export default function ProfilePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    bio: "",
    yogaExperience: "beginner",
    healthConditions: "",
    emergencyContact: "",
    emergencyPhone: "",
  })

  useEffect(() => {
    // Redirect if not authenticated
    if (!loading && !user) {
      router.push("/login")
    }

    // Fetch user profile
    const fetchProfile = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid))

          if (userDoc.exists()) {
            const userData = userDoc.data()

            // Split display name into first and last name
            let firstName = ""
            let lastName = ""

            if (user.displayName) {
              const nameParts = user.displayName.split(" ")
              firstName = nameParts[0] || ""
              lastName = nameParts.slice(1).join(" ") || ""
            }

            setProfile({
              firstName,
              lastName,
              email: user.email || "",
              phone: userData.phone || "",
              address: userData.address || "",
              city: userData.city || "",
              state: userData.state || "",
              zipCode: userData.zipCode || "",
              bio: userData.bio || "",
              yogaExperience: userData.yogaExperience || "beginner",
              healthConditions: userData.healthConditions || "",
              emergencyContact: userData.emergencyContact || "",
              emergencyPhone: userData.emergencyPhone || "",
            })
          }
        } catch (error) {
          console.error("Error fetching profile:", error)
          setError("Failed to load profile data. Please try again.")
        } finally {
          setLoadingProfile(false)
        }
      }
    }

    if (user) {
      fetchProfile()
    }
  }, [user, loading, router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSaving(true)

    try {
      if (user) {
        // Update user profile in Firestore
        await updateDoc(doc(db, "users", user.uid), {
          phone: profile.phone,
          address: profile.address,
          city: profile.city,
          state: profile.state,
          zipCode: profile.zipCode,
          bio: profile.bio,
          yogaExperience: profile.yogaExperience,
          healthConditions: profile.healthConditions,
          emergencyContact: profile.emergencyContact,
          emergencyPhone: profile.emergencyPhone,
          updatedAt: new Date(),
        })

        toast({
          title: "Profile Updated",
          description: "Your profile has been successfully updated.",
        })
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      setError("Failed to update profile. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading || loadingProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
          <p className="text-sm text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300 mb-8">My Profile</h1>

      <Tabs defaultValue="personal" className="space-y-4">
        <TabsList>
          <TabsTrigger value="personal">Personal Information</TabsTrigger>
          <TabsTrigger value="yoga">Yoga Experience</TabsTrigger>
          <TabsTrigger value="health">Health Information</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details and contact information.</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form id="personal-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder.svg?height=80&width=80" alt={user?.displayName || "User"} />
                    <AvatarFallback className="text-2xl bg-teal-100 text-teal-700">
                      {profile.firstName.charAt(0)}
                      {profile.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">
                      Change Avatar
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" value={profile.firstName} onChange={handleChange} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" value={profile.lastName} onChange={handleChange} disabled />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleChange}
                      disabled
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" value={profile.phone} onChange={handleChange} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" value={profile.address} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" value={profile.city} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" name="state" value={profile.state} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">PIN Code</Label>
                    <Input id="zipCode" name="zipCode" value={profile.zipCode} onChange={handleChange} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    name="bio"
                    placeholder="Tell us a little about yourself..."
                    value={profile.bio}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button type="submit" form="personal-form" className="bg-teal-600 hover:bg-teal-700" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="yoga" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Yoga Experience</CardTitle>
              <CardDescription>Tell us about your yoga journey and preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <form id="yoga-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="yogaExperience">Experience Level</Label>
                  <select
                    id="yogaExperience"
                    name="yogaExperience"
                    value={profile.yogaExperience}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="beginner">Beginner (less than 6 months)</option>
                    <option value="intermediate">Intermediate (6 months to 2 years)</option>
                    <option value="advanced">Advanced (2+ years)</option>
                    <option value="instructor">Yoga Instructor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="yogaGoals">Your Yoga Goals</Label>
                  <Textarea
                    id="yogaGoals"
                    name="yogaGoals"
                    placeholder="What do you hope to achieve through your yoga practice?"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredStyles">Preferred Yoga Styles</Label>
                  <Textarea
                    id="preferredStyles"
                    name="preferredStyles"
                    placeholder="What styles of yoga do you enjoy? (e.g., Hatha, Vinyasa, Yin)"
                    rows={4}
                  />
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button type="submit" form="yoga-form" className="bg-teal-600 hover:bg-teal-700" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Health Information</CardTitle>
              <CardDescription>
                This information helps our instructors provide a safe and personalized experience. It will be kept
                confidential.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form id="health-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="healthConditions">Health Conditions</Label>
                  <Textarea
                    id="healthConditions"
                    name="healthConditions"
                    placeholder="Please list any health conditions, injuries, or limitations that may affect your practice."
                    value={profile.healthConditions}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <Label>Emergency Contact Information</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Contact Name</Label>
                      <Input
                        id="emergencyContact"
                        name="emergencyContact"
                        value={profile.emergencyContact}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Contact Phone</Label>
                      <Input
                        id="emergencyPhone"
                        name="emergencyPhone"
                        value={profile.emergencyPhone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button type="submit" form="health-form" className="bg-teal-600 hover:bg-teal-700" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your account security and password.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="bg-teal-600 hover:bg-teal-700">Update Password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
