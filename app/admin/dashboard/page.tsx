"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Search,
  MoreHorizontal,
  Download,
  Filter,
  BarChart,
  Settings,
  User,
  Calendar,
  Home,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/firebase"
import { collection, getDocs, query, limit, orderBy } from "firebase/firestore"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const { user, loading: authLoading, userRole } = useAuth()
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [activities, setActivities] = useState([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEnrollments: 0,
    totalRevenue: 0,
    activeCourses: 0,
  })

  const fetchData = async () => {
    try {
      // Fetch users
      const usersSnapshot = await getDocs(query(collection(db, "users"), limit(20)))
      const usersData = usersSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setUsers(usersData)
      setStats((prev) => ({ ...prev, totalUsers: usersData.length }))

      // Fetch courses
      const coursesSnapshot = await getDocs(query(collection(db, "courses"), limit(20)))
      const coursesData = coursesSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setCourses(coursesData)
      setStats((prev) => ({ ...prev, activeCourses: coursesData.length }))

      // Fetch enrollments
      const enrollmentsSnapshot = await getDocs(query(collection(db, "enrollments"), limit(20)))
      const enrollmentsData = enrollmentsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setEnrollments(enrollmentsData)
      setStats((prev) => ({
        ...prev,
        totalEnrollments: enrollmentsData.length,
        totalRevenue: enrollmentsData.reduce((sum, enrollment) => sum + (enrollment.amount || 0), 0),
      }))

      // Fetch recent activities (last 10 enrollments)
      const recentActivitiesSnapshot = await getDocs(
        query(collection(db, "enrollments"), orderBy("createdAt", "desc"), limit(10)),
      )
      const activitiesData = recentActivitiesSnapshot.docs.map((doc) => ({
        id: doc.id,
        type: "enrollment",
        ...doc.data(),
      }))
      setActivities(activitiesData)

      setLoading(false)
    } catch (error) {
      console.error("Error fetching data:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    // Check if user is logged in and is an admin
    if (!authLoading) {
      if (user && userRole === "admin") {
        setIsAdmin(true)
        fetchData()
      } else {
        // Redirect non-admin users
        router.push("/dashboard")
      }
    }
  }, [user, userRole, authLoading, router])

  if (loading || authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b">
        <div className="flex h-16 items-center px-4 container">
          <Link href="/admin/dashboard" className="text-xl font-bold text-teal-700 dark:text-teal-300 mr-8">
            Admin Dashboard
          </Link>
          <nav className="flex items-center space-x-4 lg:space-x-6">
            <Link href="/admin/dashboard" className="text-sm font-medium text-teal-700 dark:text-teal-300">
              <Home className="h-4 w-4 mr-1 inline" />
              Overview
            </Link>
            <Link
              href="/admin/users"
              className="text-sm font-medium text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300"
            >
              <User className="h-4 w-4 mr-1 inline" />
              Users
            </Link>
            <Link
              href="/admin/courses"
              className="text-sm font-medium text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300"
            >
              <BookOpen className="h-4 w-4 mr-1 inline" />
              Courses
            </Link>
            <Link
              href="/admin/enrollments"
              className="text-sm font-medium text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300"
            >
              <Calendar className="h-4 w-4 mr-1 inline" />
              Enrollments
            </Link>
            <Link
              href="/admin/reports"
              className="text-sm font-medium text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300"
            >
              <BarChart className="h-4 w-4 mr-1 inline" />
              Reports
            </Link>
            <Link
              href="/admin/settings"
              className="text-sm font-medium text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300"
            >
              <Settings className="h-4 w-4 mr-1 inline" />
              Settings
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" className="text-sm text-muted-foreground hover:text-teal-700 dark:hover:text-teal-300">
              View Site
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-4 p-8 pt-6 container">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-teal-700 dark:text-teal-300">Dashboard Overview</h2>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
              <BookOpen className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalEnrollments}</div>
              <p className="text-xs text-muted-foreground">+3 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+₹5,670 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
              <TrendingUp className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeCourses}</div>
              <p className="text-xs text-muted-foreground">+1 from last month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="enrollments">Enrollments</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="activities">Recent Activities</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    type="search"
                    placeholder="Search users..."
                    className="w-full pl-8 bg-white dark:bg-background"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
              <Button className="bg-teal-600 hover:bg-teal-700">Add New User</Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage your users and their access to the platform.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Join Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Enrolled Courses</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage
                                src={user.avatar || "/placeholder.svg"}
                                alt={user.displayName || user.name}
                              />
                              <AvatarFallback className="bg-teal-100 text-teal-700">
                                {(user.displayName || user.name || "User")
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span>{user.displayName || user.name || "User"}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          {user.createdAt ? new Date(user.createdAt.seconds * 1000).toLocaleDateString() : "N/A"}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-500">Active</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={user.role === "admin" ? "bg-purple-500" : "bg-blue-500"}>
                            {user.role || "user"}
                          </Badge>
                        </TableCell>
                        <TableCell>{enrollments.filter((e) => e.userId === user.id).length}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Edit User</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">Deactivate User</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {users.length} of {users.length} users
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Enrollments Tab */}
          <TabsContent value="enrollments" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    type="search"
                    placeholder="Search enrollments..."
                    className="w-full pl-8 bg-white dark:bg-background"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Payment Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="refunded">Refunded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-teal-600 hover:bg-teal-700">Add Enrollment</Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Enrollment Management</CardTitle>
                <CardDescription>Manage course enrollments and payments.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Enrollment Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {enrollments.map((enrollment) => {
                      const user = users.find((u) => u.id === enrollment.userId) || {}
                      const course = courses.find((c) => c.id === enrollment.courseId) || {}

                      return (
                        <TableRow key={enrollment.id}>
                          <TableCell className="font-medium">#{enrollment.id.substring(0, 6)}</TableCell>
                          <TableCell>
                            {user.displayName || user.name || enrollment.userDetails?.name || "Unknown User"}
                          </TableCell>
                          <TableCell>{course.title || "Unknown Course"}</TableCell>
                          <TableCell>
                            {enrollment.enrollmentDate
                              ? new Date(enrollment.enrollmentDate.seconds * 1000).toLocaleDateString()
                              : "N/A"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                enrollment.status === "active"
                                  ? "bg-green-500"
                                  : enrollment.status === "pending"
                                    ? "bg-yellow-500"
                                    : "bg-gray-500"
                              }
                            >
                              {enrollment.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                enrollment.paymentStatus === "paid"
                                  ? "bg-green-500"
                                  : enrollment.paymentStatus === "pending"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }
                            >
                              {enrollment.paymentStatus}
                            </Badge>
                          </TableCell>
                          <TableCell>₹{enrollment.amount}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">Actions</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Update Status</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">Process Refund</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {enrollments.length} of {enrollments.length} enrollments
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <Input
                    type="search"
                    placeholder="Search courses..."
                    className="w-full pl-8 bg-white dark:bg-background"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                    <SelectItem value="therapy">Therapy-based</SelectItem>
                    <SelectItem value="meditation">Meditation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-teal-600 hover:bg-teal-700">Add New Course</Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Course Management</CardTitle>
                <CardDescription>Manage your yoga courses and their content.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Course Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Enrollments</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course) => {
                      const courseEnrollments = enrollments.filter((e) => e.courseId === course.id)

                      return (
                        <TableRow key={course.id}>
                          <TableCell className="font-medium">#{course.id.substring(0, 6)}</TableCell>
                          <TableCell>{course.title}</TableCell>
                          <TableCell>{course.category}</TableCell>
                          <TableCell>{course.instructor?.name || "Unknown"}</TableCell>
                          <TableCell>₹{course.price}</TableCell>
                          <TableCell>{courseEnrollments.length}</TableCell>
                          <TableCell>{course.rating} ★</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">Actions</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Edit Course</DropdownMenuItem>
                                <DropdownMenuItem>Manage Content</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">Deactivate Course</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {courses.length} of {courses.length} courses
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Track recent enrollments, payments, and refunds.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {activities.map((activity) => {
                    const user = users.find((u) => u.id === activity.userId) || {}
                    const course = courses.find((c) => c.id === activity.courseId) || {}

                    return (
                      <div key={activity.id} className="flex items-center">
                        <div className="mr-4 rounded-full p-2 bg-blue-100 text-blue-600">
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">New Enrollment</p>
                          <p className="text-sm text-muted-foreground">
                            {user.displayName || user.name || activity.userDetails?.name || "Unknown User"} enrolled in{" "}
                            {course.title || "Unknown Course"}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-sm text-muted-foreground">
                            {activity.createdAt
                              ? new Date(activity.createdAt.seconds * 1000).toLocaleDateString()
                              : "N/A"}
                          </div>
                          <div className="font-medium text-green-600">+ ₹{activity.amount}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View All Activities
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
