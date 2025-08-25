"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Calendar, Clock, Heart, LineChart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserNav } from "@/components/user-nav"
import { DashboardNav } from "@/components/dashboard-nav"
import { useAuth } from "@/contexts/auth-context"
import { getUserEnrollments } from "@/lib/enrollments"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [enrollments, setEnrollments] = useState([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    // Redirect if not authenticated
    if (!loading && !user) {
      router.push("/login")
    }

    // Fetch user enrollments
    const fetchEnrollments = async () => {
      if (user) {
        try {
          const userEnrollments = await getUserEnrollments(user.uid)
          setEnrollments(userEnrollments)
        } catch (error) {
          console.error("Error fetching enrollments:", error)
        } finally {
          setLoadingData(false)
        }
      }
    }

    if (user) {
      fetchEnrollments()
    }
  }, [user, loading, router])

  if (loading || loadingData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b">
        <div className="flex h-16 items-center px-4 container">
          <DashboardNav className="mx-6" />
          <div className="ml-auto flex items-center space-x-4">
            <UserNav />
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-4 p-8 pt-6 container">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-teal-700 dark:text-teal-300">Dashboard</h2>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              View Calendar
            </Button>
            <Button className="bg-teal-600 hover:bg-teal-700">
              <Clock className="mr-2 h-4 w-4" />
              Book a Class
            </Button>
          </div>
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
                  <Calendar className="h-4 w-4 text-teal-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24</div>
                  <p className="text-xs text-muted-foreground">+2 from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Practice Hours</CardTitle>
                  <Clock className="h-4 w-4 text-teal-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">18.5</div>
                  <p className="text-xs text-muted-foreground">+4.5 from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Wellness Score</CardTitle>
                  <Heart className="h-4 w-4 text-teal-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">78%</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Streak</CardTitle>
                  <LineChart className="h-4 w-4 text-teal-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">7 days</div>
                  <p className="text-xs text-muted-foreground">Keep it going!</p>
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle className="text-teal-700 dark:text-teal-300">Upcoming Classes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Gentle Flow for Beginners",
                        instructor: "Sarah Johnson",
                        date: "Tomorrow, 9:00 AM",
                      },
                      {
                        title: "Mindfulness Meditation",
                        instructor: "Emma Williams",
                        date: "Wednesday, 6:30 PM",
                      },
                      {
                        title: "Therapeutic Yoga for Back Pain",
                        instructor: "Dr. Michael Chen",
                        date: "Friday, 10:00 AM",
                      },
                    ].map((session, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{session.title}</p>
                          <p className="text-sm text-muted-foreground">Instructor: {session.instructor}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-muted-foreground">{session.date}</p>
                          <Button variant="outline" size="sm">
                            Join
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View All Classes
                  </Button>
                </CardFooter>
              </Card>
              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle className="text-teal-700 dark:text-teal-300">Your Progress</CardTitle>
                  <CardDescription>Track your wellness journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">Flexibility</div>
                      <div className="text-sm font-medium">65%</div>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">Strength</div>
                      <div className="text-sm font-medium">48%</div>
                    </div>
                    <Progress value={48} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">Mindfulness</div>
                      <div className="text-sm font-medium">82%</div>
                    </div>
                    <Progress value={82} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">Balance</div>
                      <div className="text-sm font-medium">57%</div>
                    </div>
                    <Progress value={57} className="h-2" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View Detailed Progress
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-teal-700 dark:text-teal-300">Your Wellness Journey</CardTitle>
                <CardDescription>Track your progress over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center border rounded-md">
                  <p className="text-muted-foreground">Progress charts will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="courses" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Gentle Flow for Beginners",
                  description: "A perfect introduction to yoga with slow, mindful movements.",
                  progress: 75,
                  image: "/placeholder.svg?height=100&width=200",
                },
                {
                  title: "Mindfulness Meditation",
                  description: "Develop present-moment awareness and mental clarity.",
                  progress: 40,
                  image: "/placeholder.svg?height=100&width=200",
                },
                {
                  title: "Therapeutic Yoga for Back Pain",
                  description: "Specialized sequences designed to alleviate back pain.",
                  progress: 20,
                  image: "/placeholder.svg?height=100&width=200",
                },
              ].map((course, index) => (
                <Card key={index}>
                  <CardHeader className="p-0">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-lg mb-2 text-teal-700 dark:text-teal-300">{course.title}</CardTitle>
                    <CardDescription className="mb-4">{course.description}</CardDescription>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Progress</div>
                        <div className="text-sm font-medium">{course.progress}%</div>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 pb-6 px-6">
                    <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                      <Link href={`/courses/${index + 1}`}>
                        Continue <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="recommendations" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-teal-700 dark:text-teal-300">Personalized Recommendations</CardTitle>
                <CardDescription>Courses tailored to your goals and progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: "Power Vinyasa",
                      description:
                        "Based on your progress in strength training, this course will help you advance further.",
                      match: "92% match",
                    },
                    {
                      title: "Deep Relaxation Techniques",
                      description: "Complement your mindfulness practice with these advanced relaxation methods.",
                      match: "87% match",
                    },
                    {
                      title: "Advanced Balance Poses",
                      description: "Take your balance skills to the next level with these challenging poses.",
                      match: "78% match",
                    },
                  ].map((recommendation, index) => (
                    <div key={index} className="flex items-start space-x-4 border-b pb-4 last:border-0 last:pb-0">
                      <div className="rounded-md bg-teal-100 dark:bg-teal-900 p-2">
                        <Heart className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium leading-none">{recommendation.title}</p>
                          <span className="text-xs bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 px-2 py-1 rounded-full">
                            {recommendation.match}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Take Recommendation Quiz
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
