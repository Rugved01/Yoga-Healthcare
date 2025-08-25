"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Clock, MapPin, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { getUserEnrollments } from "@/lib/enrollments"
import { getCourseById } from "@/lib/course-service"

// Mock schedule data - in a real app, this would come from the backend
const generateMockSchedule = (courses) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const timeSlots = ["06:00 AM", "08:00 AM", "10:00 AM", "12:00 PM", "04:00 PM", "06:00 PM", "07:30 PM"]

  const schedule = []

  // Generate upcoming classes for enrolled courses
  courses.forEach((course) => {
    // Generate 2-3 classes per course
    const numClasses = 2 + Math.floor(Math.random() * 2)

    for (let i = 0; i < numClasses; i++) {
      const day = days[Math.floor(Math.random() * days.length)]
      const time = timeSlots[Math.floor(Math.random() * timeSlots.length)]

      // Generate a date in the next 14 days
      const date = new Date()
      date.setDate(date.getDate() + Math.floor(Math.random() * 14) + 1)

      schedule.push({
        id: `${course.id}-${i}`,
        courseId: course.id,
        title: course.title,
        instructor: course.instructor?.name || "Instructor",
        day,
        time,
        date: date.toISOString().split("T")[0],
        location: "Main Studio",
        status: Math.random() > 0.2 ? "confirmed" : "waitlist",
      })
    }
  })

  // Sort by date
  schedule.sort((a, b) => new Date(a.date) - new Date(b.date))

  return schedule
}

export default function SchedulePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState([])
  const [schedule, setSchedule] = useState([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    // Redirect if not authenticated
    if (!loading && !user) {
      router.push("/login")
    }

    // Fetch user enrollments and course details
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
            }
          })

          const courseData = await Promise.all(coursePromises)
          setCourses(courseData)

          // Generate mock schedule based on enrolled courses
          const scheduleData = generateMockSchedule(courseData)
          setSchedule(scheduleData)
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
          <p className="text-sm text-muted-foreground">Loading your schedule...</p>
        </div>
      </div>
    )
  }

  // Group schedule by date
  const scheduleByDate = schedule.reduce((acc, session) => {
    if (!acc[session.date]) {
      acc[session.date] = []
    }
    acc[session.date].push(session)
    return acc
  }, {})

  // Sort dates
  const sortedDates = Object.keys(scheduleByDate).sort((a, b) => new Date(a) - new Date(b))

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300 mb-8">My Schedule</h1>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Classes</TabsTrigger>
          <TabsTrigger value="past">Past Classes</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-6">
          {sortedDates.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-4">No upcoming classes</h2>
              <p className="text-muted-foreground mb-8">You don't have any scheduled classes yet.</p>
              <Button asChild className="bg-teal-600 hover:bg-teal-700">
                <Link href="/courses">Browse Courses</Link>
              </Button>
            </div>
          ) : (
            sortedDates.map((date) => (
              <div key={date}>
                <h2 className="text-xl font-semibold mb-4">
                  {new Date(date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                </h2>
                <div className="space-y-4">
                  {scheduleByDate[date].map((session) => (
                    <Card key={session.id} className="border-teal-100 dark:border-teal-800">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center">
                              <h3 className="text-lg font-medium">{session.title}</h3>
                              <Badge
                                className={`ml-2 ${session.status === "confirmed" ? "bg-green-500" : "bg-yellow-500"}`}
                              >
                                {session.status === "confirmed" ? "Confirmed" : "Waitlist"}
                              </Badge>
                            </div>
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                              <User className="mr-1 h-4 w-4" />
                              <span>Instructor: {session.instructor}</span>
                            </div>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex items-center text-sm">
                              <Clock className="mr-1 h-4 w-4 text-teal-600" />
                              <span>{session.time}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <MapPin className="mr-1 h-4 w-4 text-teal-600" />
                              <span>{session.location}</span>
                            </div>
                          </div>
                          <div>
                            <Button variant="outline" size="sm">
                              Add to Calendar
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold mb-4">No past classes</h2>
            <p className="text-muted-foreground">Your completed classes will appear here.</p>
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Calendar View</CardTitle>
              <CardDescription>View your schedule in a monthly calendar format.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[500px] flex items-center justify-center border rounded-md">
                <p className="text-muted-foreground">Calendar view will be implemented here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
