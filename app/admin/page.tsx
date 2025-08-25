"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"

// Mock data for the admin dashboard
const USERS = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya@example.com",
    joinDate: "2023-05-15",
    status: "active",
    enrolledCourses: 3,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Amit Patel",
    email: "amit@example.com",
    joinDate: "2023-06-22",
    status: "active",
    enrolledCourses: 2,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@example.com",
    joinDate: "2023-07-10",
    status: "inactive",
    enrolledCourses: 1,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Neha Gupta",
    email: "neha@example.com",
    joinDate: "2023-08-05",
    status: "active",
    enrolledCourses: 4,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram@example.com",
    joinDate: "2023-09-18",
    status: "active",
    enrolledCourses: 2,
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

const ENROLLMENTS = [
  {
    id: 1,
    userId: 1,
    userName: "Priya Sharma",
    courseId: 1,
    courseName: "Gentle Flow for Beginners",
    enrollmentDate: "2023-06-10",
    status: "active",
    paymentStatus: "paid",
    amount: 2999,
  },
  {
    id: 2,
    userId: 1,
    userName: "Priya Sharma",
    courseId: 3,
    courseName: "Mindfulness Meditation",
    enrollmentDate: "2023-07-15",
    status: "active",
    paymentStatus: "paid",
    amount: 1999,
  },
  {
    id: 3,
    userId: 2,
    userName: "Amit Patel",
    courseId: 2,
    courseName: "Therapeutic Yoga for Back Pain",
    enrollmentDate: "2023-07-22",
    status: "active",
    paymentStatus: "paid",
    amount: 3499,
  },
  {
    id: 4,
    userId: 3,
    userName: "Rahul Verma",
    courseId: 4,
    courseName: "Power Vinyasa",
    enrollmentDate: "2023-08-05",
    status: "inactive",
    paymentStatus: "refunded",
    amount: 3999,
  },
  {
    id: 5,
    userId: 4,
    userName: "Neha Gupta",
    courseId: 1,
    courseName: "Gentle Flow for Beginners",
    enrollmentDate: "2023-08-12",
    status: "active",
    paymentStatus: "paid",
    amount: 2999,
  },
  {
    id: 6,
    userId: 4,
    userName: "Neha Gupta",
    courseId: 2,
    courseName: "Therapeutic Yoga for Back Pain",
    enrollmentDate: "2023-09-01",
    status: "active",
    paymentStatus: "paid",
    amount: 3499,
  },
  {
    id: 7,
    userId: 5,
    userName: "Vikram Singh",
    courseId: 5,
    courseName: "Yin Yoga",
    enrollmentDate: "2023-09-20",
    status: "pending",
    paymentStatus: "pending",
    amount: 2499,
  },
]

const COURSES = [
  {
    id: 1,
    title: "Gentle Flow for Beginners",
    category: "Beginner",
    instructor: "Anjali Desai",
    enrollments: 245,
    revenue: 734755,
    rating: 4.9,
  },
  {
    id: 2,
    title: "Therapeutic Yoga for Back Pain",
    category: "Therapy-based",
    instructor: "Dr. Arjun Mehta",
    enrollments: 187,
    revenue: 654313,
    rating: 4.8,
  },
  {
    id: 3,
    title: "Mindfulness Meditation",
    category: "Meditation-focused",
    instructor: "Deepika Sharma",
    enrollments: 312,
    revenue: 623688,
    rating: 4.7,
  },
  {
    id: 4,
    title: "Power Vinyasa",
    category: "Advanced",
    instructor: "Karan Malhotra",
    enrollments: 156,
    revenue: 623844,
    rating: 4.9,
  },
  {
    id: 5,
    title: "Yin Yoga",
    category: "Intermediate",
    instructor: "Meera Kapoor",
    enrollments: 198,
    revenue: 494802,
    rating: 4.8,
  },
]

const RECENT_ACTIVITIES = [
  {
    id: 1,
    type: "enrollment",
    user: "Vikram Singh",
    course: "Yin Yoga",
    date: "2023-09-20",
    amount: 2499,
  },
  {
    id: 2,
    type: "payment",
    user: "Neha Gupta",
    course: "Therapeutic Yoga for Back Pain",
    date: "2023-09-01",
    amount: 3499,
  },
  {
    id: 3,
    type: "refund",
    user: "Rahul Verma",
    course: "Power Vinyasa",
    date: "2023-08-10",
    amount: 3999,
  },
  {
    id: 4,
    type: "enrollment",
    user: "Amit Patel",
    course: "Therapeutic Yoga for Back Pain",
    date: "2023-07-22",
    amount: 3499,
  },
  {
    id: 5,
    type: "payment",
    user: "Priya Sharma",
    course: "Mindfulness Meditation",
    date: "2023-07-15",
    amount: 1999,
  },
]

export default function AdminPage() {
  const router = useRouter()
  const { user, loading, userRole } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (user && userRole === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/login")
      }
    }
  }, [user, userRole, loading, router])

  if (loading) {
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
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
        <p className="text-sm text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  )
}
