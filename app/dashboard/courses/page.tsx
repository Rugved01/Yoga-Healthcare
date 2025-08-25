"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Clock, Star, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import { getUserEnrollments } from "@/lib/enrollments"
import { getCourseById } from "@/lib/course-service"

export default function UserCoursesPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState([])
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
              // Mock progress data (in a real app, this would come from a progress tracking system)
              progress: Math.floor(Math.random() * 100),
            }
          })

          const courseData = await Promise.all(coursePromises)
          setCourses(courseData)
        } catch (error) {
          console.error("Error fetching enrollments:", error)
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
          <p className="text-sm text-muted-foreground">Loading your courses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-teal-700 dark:text-teal-300">My Courses</h1>
        <Button asChild className="bg-teal-600 hover:bg-teal-700">
          <Link href="/courses">Browse More Courses</Link>
        </Button>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">You haven't enrolled in any courses yet</h2>
          <p className="text-muted-foreground mb-8">Explore our courses and start your wellness journey today!</p>
          <Button asChild className="bg-teal-600 hover:bg-teal-700">
            <Link href="/courses">Browse Courses</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="flex flex-col h-full border-teal-100 dark:border-teal-800">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={course.image || "/placeholder.svg?height=200&width=300"}
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 right-2 bg-teal-600">{course.level}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <CardTitle className="text-xl mb-2 text-teal-700 dark:text-teal-300">{course.title}</CardTitle>
                <CardDescription className="mb-4">{course.description}</CardDescription>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{course.duration}</span>
                  <span className="mx-2">•</span>
                  <Users className="h-4 w-4 mr-1" />
                  <span>{course.students} students</span>
                </div>
                <div className="flex items-center text-sm mb-4">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="font-medium">{course.rating}</span>
                  <span className="ml-2 text-gray-500 dark:text-gray-400">Instructor: {course.instructor?.name}</span>
                </div>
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
                  <Link href={`/dashboard/courses/${course.id}`}>
                    Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
