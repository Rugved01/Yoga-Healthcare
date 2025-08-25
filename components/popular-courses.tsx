"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock, Star, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const courses = [
  {
    id: 1,
    title: "Gentle Flow for Beginners",
    description: "A perfect introduction to yoga with slow, mindful movements and proper alignment guidance.",
    level: "Beginner",
    duration: "60 min",
    instructor: "Anjali Desai",
    rating: 4.9,
    students: 1245,
    image: "https://images.unsplash.com/photo-1599447292461-69e1a4743b98?q=80&w=2000&auto=format&fit=crop",
    category: "Beginner",
    price: 2999,
  },
  {
    id: 2,
    title: "Therapeutic Yoga for Back Pain",
    description: "Specialized sequences designed to alleviate back pain and improve spinal health.",
    level: "All Levels",
    duration: "45 min",
    instructor: "Dr. Arjun Mehta",
    rating: 4.8,
    students: 987,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop",
    category: "Therapy-based",
    price: 3499,
  },
  {
    id: 3,
    title: "Mindfulness Meditation",
    description: "Develop present-moment awareness and mental clarity through guided meditation practices.",
    level: "All Levels",
    duration: "30 min",
    instructor: "Deepika Sharma",
    rating: 4.7,
    students: 1532,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2000&auto=format&fit=crop",
    category: "Meditation-focused",
    price: 1999,
  },
  {
    id: 4,
    title: "Power Vinyasa",
    description: "Dynamic, flowing sequences that build strength, flexibility and endurance.",
    level: "Advanced",
    duration: "75 min",
    instructor: "Karan Malhotra",
    rating: 4.9,
    students: 876,
    image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=2000&auto=format&fit=crop",
    category: "Advanced",
    price: 4999,
  },
]

export function PopularCourses() {
  const [visibleCourses, setVisibleCourses] = useState(3)

  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.slice(0, visibleCourses).map((course) => (
          <Card key={course.id} className="flex flex-col h-full border-sage-100 dark:border-sage-800">
            <CardHeader className="p-0">
              <div className="relative">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge className="absolute top-2 right-2 bg-primary">{course.level}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-6">
              <CardTitle className="text-xl mb-2 text-primary dark:text-primary">{course.title}</CardTitle>
              <CardDescription className="mb-4">{course.description}</CardDescription>
              <div className="flex items-center text-sm text-muted-foreground mb-2">
                <Clock className="h-4 w-4 mr-1" />
                <span>{course.duration}</span>
                <span className="mx-2">•</span>
                <Users className="h-4 w-4 mr-1" />
                <span>{course.students} students</span>
              </div>
              <div className="flex items-center text-sm">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="font-medium">{course.rating}</span>
                <span className="ml-2 text-muted-foreground">Instructor: {course.instructor}</span>
              </div>
              <div className="mt-2 text-primary dark:text-primary font-bold">
                ₹{course.price.toLocaleString("en-IN")}
              </div>
            </CardContent>
            <CardFooter className="pt-0 pb-6 px-6">
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href={`/courses/${course.id}`}>
                  View Course <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {visibleCourses < courses.length && (
        <div className="flex justify-center mt-8">
          <Button
            variant="outline"
            onClick={() => setVisibleCourses(courses.length)}
            className="border-primary text-primary hover:bg-primary/10 dark:border-primary dark:text-primary dark:hover:bg-primary/20"
          >
            View More Courses
          </Button>
        </div>
      )}
    </div>
  )
}
