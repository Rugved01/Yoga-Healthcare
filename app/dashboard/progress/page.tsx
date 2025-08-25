"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Award, Calendar, Clock, Target } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { getUserEnrollments } from "@/lib/enrollments"
import { getCourseById } from "@/lib/course-service"

// Mock progress data - in a real app, this would come from the backend
const generateMockProgress = () => {
  return {
    streak: 7,
    totalPracticeHours: 24.5,
    totalClasses: 18,
    skillProgress: {
      flexibility: Math.floor(Math.random() * 100),
      strength: Math.floor(Math.random() * 100),
      balance: Math.floor(Math.random() * 100),
      mindfulness: Math.floor(Math.random() * 100),
      breathing: Math.floor(Math.random() * 100),
    },
    achievements: [
      { id: 1, title: "First Class", description: "Completed your first yoga class", date: "2023-08-15", icon: "🎉" },
      {
        id: 2,
        title: "Week Streak",
        description: "Practiced yoga for 7 consecutive days",
        date: "2023-08-21",
        icon: "🔥",
      },
      {
        id: 3,
        title: "Flexibility Level 1",
        description: "Achieved beginner flexibility milestone",
        date: "2023-09-05",
        icon: "🧘",
      },
    ],
    recentActivity: [
      { id: 1, type: "class", title: "Gentle Flow for Beginners", date: "2023-09-10", duration: 60 },
      { id: 2, type: "practice", title: "Home Practice - Morning Routine", date: "2023-09-08", duration: 30 },
      { id: 3, type: "assessment", title: "Flexibility Assessment", date: "2023-09-05", score: "Intermediate" },
    ],
  }
}

export default function ProgressPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState([])
  const [progress, setProgress] = useState(null)
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    // Redirect if not authenticated
    if (!loading && !user) {
      router.push("/login")
    }

    // Fetch user enrollments and progress data
    const fetchData = async () => {
      if (user) {
        try {
          const userEnrollments = await getUserEnrollments(user.uid)
          setEnrollments(userEnrollments)

          // Fetch course details for each enrollment
          const coursePromises = userEnrollments.map(async (enrollment) => {
            const course = await getCourseById(enrollment.courseId)
            return {
              ...course,
              enrollmentId: enrollment.id,
              enrollmentDate: enrollment.enrollmentDate,
              status: enrollment.status,
              // Mock progress data (in a real app, this would come from a progress tracking system)
              progress: Math.floor(Math.random() * 100),
            }
          })

          const courseData = await Promise.all(coursePromises)
          setCourses(courseData)

          // Generate mock progress data
          setProgress(generateMockProgress())
        } catch (error) {
          console.error("Error fetching data:", error)
        } finally {
          setLoadingData(false)
        }
      }
    }

    if (user) {
      fetchData()
    }
  }, [user, loading, router])

  if (loading || loadingData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
          <p className="text-sm text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300 mb-8">My Progress</h1>

      {/* Progress Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <div className="h-4 w-4 text-teal-600">🔥</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress.streak} days</div>
            <p className="text-xs text-muted-foreground">Keep practicing daily!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Practice Hours</CardTitle>
            <Clock className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress.totalPracticeHours}</div>
            <p className="text-xs text-muted-foreground">Total hours on the mat</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Classes Completed</CardTitle>
            <Calendar className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress.totalClasses}</div>
            <p className="text-xs text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress.achievements.length}</div>
            <p className="text-xs text-muted-foreground">Milestones reached</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="skills" className="space-y-4">
        <TabsList>
          <TabsTrigger value="skills">Skill Progress</TabsTrigger>
          <TabsTrigger value="courses">Course Progress</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Skill Development</CardTitle>
              <CardDescription>Track your progress in key yoga skills</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-teal-600" />
                    <div className="text-sm font-medium">Flexibility</div>
                  </div>
                  <div className="text-sm font-medium">{progress.skillProgress.flexibility}%</div>
                </div>
                <Progress value={progress.skillProgress.flexibility} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-teal-600" />
                    <div className="text-sm font-medium">Strength</div>
                  </div>
                  <div className="text-sm font-medium">{progress.skillProgress.strength}%</div>
                </div>
                <Progress value={progress.skillProgress.strength} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-teal-600" />
                    <div className="text-sm font-medium">Balance</div>
                  </div>
                  <div className="text-sm font-medium">{progress.skillProgress.balance}%</div>
                </div>
                <Progress value={progress.skillProgress.balance} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-teal-600" />
                    <div className="text-sm font-medium">Mindfulness</div>
                  </div>
                  <div className="text-sm font-medium">{progress.skillProgress.mindfulness}%</div>
                </div>
                <Progress value={progress.skillProgress.mindfulness} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-teal-600" />
                    <div className="text-sm font-medium">Breathing Techniques</div>
                  </div>
                  <div className="text-sm font-medium">{progress.skillProgress.breathing}%</div>
                </div>
                <Progress value={progress.skillProgress.breathing} className="h-2" />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Take Skill Assessment</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="border-teal-100 dark:border-teal-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">Progress</div>
                      <div className="text-sm font-medium">{course.progress}%</div>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <div>
                      Completed: {Math.floor((course.progress / 100) * course.sessions)} / {course.sessions} sessions
                    </div>
                    <div>Last activity: 3 days ago</div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                    <Link href={`/dashboard/courses/${course.id}`}>
                      Continue Course <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Achievements</CardTitle>
              <CardDescription>Milestones and badges you've earned on your yoga journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {progress.achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-start space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-2xl">
                      {achievement.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-medium">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Earned on {new Date(achievement.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Achievements
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest yoga sessions and assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {progress.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start">
                    <div className="mr-4 rounded-full p-2 bg-teal-100 text-teal-700">
                      {activity.type === "class" ? (
                        <Calendar className="h-4 w-4" />
                      ) : activity.type === "practice" ? (
                        <Clock className="h-4 w-4" />
                      ) : (
                        <Target className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.date).toLocaleDateString()}
                        {activity.duration && ` • ${activity.duration} minutes`}
                        {activity.score && ` • Score: ${activity.score}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View Full Activity Log
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
