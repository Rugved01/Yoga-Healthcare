"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Users, Star, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"

export default function CoursePage({ params }: { params: { id: string } }) {
  const [course, setCourse] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    // This would normally fetch from your API/Firebase
    // For now, we'll use the mock data
    const mockCourses = [
      {
        id: 1,
        title: "Gentle Flow for Beginners",
        description: "A perfect introduction to yoga with slow, mindful movements and proper alignment guidance.",
        longDescription:
          "This beginner-friendly course introduces you to the fundamentals of yoga through gentle, flowing sequences. You'll learn proper alignment, basic poses, and breathing techniques in a supportive environment. Perfect for those new to yoga or returning after a break.",
        level: "Beginner",
        duration: "60 min",
        instructor: {
          name: "Anjali Desai",
          bio: "Anjali has been teaching yoga for over 10 years and specializes in making yoga accessible to beginners.",
          image: "https://images.unsplash.com/photo-1594751543129-6701ad444259?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.9,
        students: 1245,
        image: "https://images.unsplash.com/photo-1599447292461-69e1a4743b98?q=80&w=2000&auto=format&fit=crop",
        category: "Beginner",
        price: 2999,
        sessions: 12,
        features: [
          "Proper alignment fundamentals",
          "Breathing techniques",
          "Gentle stretching sequences",
          "Meditation basics",
          "Stress reduction practices",
        ],
        curriculum: [
          {
            title: "Introduction to Yoga",
            description: "Learn the history and philosophy of yoga, and what to expect in this course.",
            duration: "60 min",
          },
          {
            title: "Foundational Poses",
            description: "Master the basic poses that form the building blocks of your practice.",
            duration: "60 min",
          },
          {
            title: "Breath and Movement",
            description: "Connect your breath with movement for a more mindful practice.",
            duration: "60 min",
          },
        ],
      },
      {
        id: 2,
        title: "Therapeutic Yoga for Back Pain",
        description: "Specialized sequences designed to alleviate back pain and improve spinal health.",
        longDescription:
          "This therapeutic course focuses on gentle movements and targeted poses to relieve back pain, improve posture, and strengthen the core muscles that support your spine. Suitable for all levels, including those with chronic back issues.",
        level: "All Levels",
        duration: "45 min",
        instructor: {
          name: "Dr. Arjun Mehta",
          bio: "Dr. Arjun combines his medical expertise as an orthopedic specialist with 15 years of yoga practice to create therapeutic programs.",
          image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.8,
        students: 987,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop",
        category: "Therapy-based",
        price: 3499,
        sessions: 8,
        features: [
          "Personalized pain assessment",
          "Spine-friendly modifications",
          "Core strengthening exercises",
          "Posture improvement techniques",
          "Self-massage methods",
        ],
        curriculum: [
          {
            title: "Understanding Back Pain",
            description: "Learn about the causes of back pain and how yoga can help.",
            duration: "45 min",
          },
          {
            title: "Gentle Relief Sequences",
            description: "Practice gentle movements that provide immediate relief.",
            duration: "45 min",
          },
          {
            title: "Building Core Strength",
            description: "Strengthen the muscles that support your spine.",
            duration: "45 min",
          },
        ],
      },
      {
        id: 3,
        title: "Mindfulness Meditation",
        description: "Develop present-moment awareness and mental clarity through guided meditation practices.",
        longDescription:
          "This meditation course teaches you how to cultivate mindfulness in your daily life. Through guided practices, you'll learn to observe your thoughts without judgment, reduce stress, and develop greater mental clarity and emotional balance.",
        level: "All Levels",
        duration: "30 min",
        instructor: {
          name: "Deepika Sharma",
          bio: "Deepika has studied meditation in India and Nepal for over 20 years and brings a wealth of knowledge to her teaching.",
          image: "https://images.unsplash.com/photo-1592621385612-4d7129426394?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.7,
        students: 1532,
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2000&auto=format&fit=crop",
        category: "Meditation-focused",
        price: 1999,
        sessions: 10,
        features: [
          "Guided meditation practices",
          "Breathing techniques",
          "Stress reduction methods",
          "Mindful living strategies",
          "Sleep improvement techniques",
        ],
        curriculum: [
          {
            title: "Foundations of Mindfulness",
            description: "Learn what mindfulness is and how it can benefit your life.",
            duration: "30 min",
          },
          {
            title: "Breath Awareness",
            description: "Use the breath as an anchor for your attention.",
            duration: "30 min",
          },
          {
            title: "Body Scan Meditation",
            description: "Develop awareness of physical sensations throughout the body.",
            duration: "30 min",
          },
        ],
      },
      {
        id: 4,
        title: "Power Vinyasa",
        description: "Dynamic, flowing sequences that build strength, flexibility and endurance.",
        longDescription:
          "This energetic vinyasa flow class will challenge your strength, flexibility, and endurance. Moving through dynamic sequences synchronized with breath, you'll build heat, increase stamina, and develop a deeper mind-body connection.",
        level: "Advanced",
        duration: "75 min",
        instructor: {
          name: "Karan Malhotra",
          bio: "Karan is a former athlete who brings his passion for movement and strength to his powerful vinyasa classes.",
          image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.9,
        students: 876,
        image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=2000&auto=format&fit=crop",
        category: "Advanced",
        price: 4999,
        sessions: 16,
        features: [
          "Advanced pose variations",
          "Strength-building sequences",
          "Inversions and arm balances",
          "Core-intensive work",
          "Endurance training",
        ],
        curriculum: [
          {
            title: "Building Heat",
            description: "Dynamic sequences to warm up the body and prepare for challenging poses.",
            duration: "75 min",
          },
          {
            title: "Core Power",
            description: "Focus on building core strength for stability in advanced poses.",
            duration: "75 min",
          },
          {
            title: "Inversions Workshop",
            description: "Learn to safely practice headstands, handstands, and other inversions.",
            duration: "75 min",
          },
        ],
      },
      {
        id: 5,
        title: "Yin Yoga",
        description: "Slow-paced style of yoga with postures that are held for longer periods of time.",
        longDescription:
          "Yin Yoga targets the deep connective tissues of the body with long-held, passive poses. This practice helps increase flexibility, improve joint mobility, and create a sense of deep relaxation and renewal.",
        level: "Intermediate",
        duration: "60 min",
        instructor: {
          name: "Priya Patel",
          bio: "Priya specializes in Yin Yoga and has studied with some of the world's leading Yin teachers.",
          image: "https://images.unsplash.com/photo-1581803118522-7b72a50f7e9f?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.8,
        students: 754,
        image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?q=80&w=2000&auto=format&fit=crop",
        category: "Beginner",
        price: 2499,
        sessions: 8,
        features: [
          "Deep fascial release",
          "Joint mobility work",
          "Meridian stimulation",
          "Meditative practice",
          "Stress reduction",
        ],
        curriculum: [
          {
            title: "Introduction to Yin",
            description: "Learn the principles and benefits of Yin Yoga.",
            duration: "60 min",
          },
          {
            title: "Lower Body Release",
            description: "Focus on hips, hamstrings, and lower back.",
            duration: "60 min",
          },
          {
            title: "Upper Body Opening",
            description: "Target shoulders, chest, and upper back.",
            duration: "60 min",
          },
        ],
      },
      {
        id: 6,
        title: "Prenatal Yoga",
        description: "Safe and nurturing practice designed specifically for expectant mothers.",
        longDescription:
          "This prenatal yoga course offers safe, gentle practices specifically designed for expectant mothers. You'll learn poses to ease pregnancy discomforts, breathing techniques for labor, and connect with a community of other mothers-to-be.",
        level: "All Levels",
        duration: "45 min",
        instructor: {
          name: "Neha Gupta",
          bio: "Neha is a certified prenatal yoga instructor and doula with over 8 years of experience supporting expectant mothers.",
          image: "https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.9,
        students: 632,
        image: "https://images.unsplash.com/photo-1608404862898-ca7de5c2eb4a?q=80&w=2000&auto=format&fit=crop",
        category: "Therapy-based",
        price: 3299,
        sessions: 12,
        features: [
          "Pregnancy-safe modifications",
          "Pelvic floor exercises",
          "Labor preparation techniques",
          "Breathing for birth",
          "Community support",
        ],
        curriculum: [
          {
            title: "First Trimester Practice",
            description: "Gentle poses and techniques for early pregnancy.",
            duration: "45 min",
          },
          {
            title: "Second Trimester Strength",
            description: "Build strength and stability as your body changes.",
            duration: "45 min",
          },
          {
            title: "Third Trimester Preparation",
            description: "Prepare your body and mind for birth.",
            duration: "45 min",
          },
        ],
      },
      {
        id: 7,
        title: "Yoga for Stress Relief",
        description: "Gentle practices focused on reducing stress and anxiety through breath and movement.",
        longDescription:
          "This stress-relief focused course combines gentle yoga poses, breathing exercises, and meditation techniques specifically designed to activate your body's relaxation response. Learn practical tools to manage stress and anxiety in your daily life.",
        level: "All Levels",
        duration: "45 min",
        instructor: {
          name: "Rahul Verma",
          bio: "Rahul combines his background in psychology with yoga to create effective stress management programs.",
          image: "https://images.unsplash.com/photo-1563991655280-cb95c90ca2fb?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.7,
        students: 1087,
        image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=2000&auto=format&fit=crop",
        category: "Therapy-based",
        price: 2299,
        sessions: 8,
        features: [
          "Anxiety-reducing techniques",
          "Nervous system regulation",
          "Restorative poses",
          "Breathing practices",
          "Guided relaxation",
        ],
        curriculum: [
          {
            title: "Understanding Stress",
            description: "Learn how stress affects your body and mind.",
            duration: "45 min",
          },
          {
            title: "Breath as Medicine",
            description: "Breathing techniques to calm the nervous system.",
            duration: "45 min",
          },
          {
            title: "Restorative Practice",
            description: "Deeply relaxing poses supported by props.",
            duration: "45 min",
          },
        ],
      },
      {
        id: 8,
        title: "Advanced Inversions",
        description: "Master challenging inverted postures with proper technique and alignment.",
        longDescription:
          "This advanced course focuses on the art of inversions - from headstands to handstands and everything in between. You'll build the necessary strength, balance, and confidence to safely turn your world upside down.",
        level: "Advanced",
        duration: "90 min",
        instructor: {
          name: "Sanjana Kapoor",
          bio: "Sanjana is known for her graceful yet powerful practice and has been teaching advanced yoga for 12 years.",
          image: "https://images.unsplash.com/photo-1597223557154-721c1cecc4b0?q=80&w=1400&auto=format&fit=crop",
        },
        rating: 4.8,
        students: 543,
        image: "https://images.unsplash.com/photo-1566501206188-5dd0cf160a0e?q=80&w=2000&auto=format&fit=crop",
        category: "Advanced",
        price: 5499,
        sessions: 10,
        features: [
          "Headstand variations",
          "Handstand progressions",
          "Forearm balance techniques",
          "Shoulder opening exercises",
          "Core strengthening",
        ],
        curriculum: [
          {
            title: "Building the Foundation",
            description: "Develop the strength and alignment needed for safe inversions.",
            duration: "90 min",
          },
          {
            title: "Headstand Workshop",
            description: "Master the king of all yoga poses with proper technique.",
            duration: "90 min",
          },
          {
            title: "Handstand Journey",
            description: "Progressive steps to finding balance in handstand.",
            duration: "90 min",
          },
        ],
      },
    ]

    const foundCourse = mockCourses.find((c) => c.id === Number.parseInt(params.id))
    setCourse(foundCourse || null)
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <div className="container py-12 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="h-8 w-64 bg-gray-200 rounded mb-4 mx-auto"></div>
          <div className="h-4 w-32 bg-gray-200 rounded mx-auto"></div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
        <p className="mb-6">The course you are looking for does not exist.</p>
        <Button asChild>
          <Link href="/courses">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Courses
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/courses">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Courses
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course Details */}
        <div className="lg:col-span-2">
          <div className="relative rounded-lg overflow-hidden mb-6">
            <img
              src={course.image || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-white">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{course.sessions} sessions</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{course.students} students</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-yellow-400" />
                  <span>{course.rating}</span>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="mb-8">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="instructor">Instructor</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">About This Course</h2>
                <p className="text-muted-foreground">{course.longDescription}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">What You'll Learn</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {course.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="curriculum" className="space-y-6">
              <h2 className="text-2xl font-bold mb-4">Course Curriculum</h2>
              <div className="space-y-4">
                {course.curriculum.map((item: any, index: number) => (
                  <Card key={index}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Session {index + 1}: {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{item.description}</CardDescription>
                      <div className="flex items-center mt-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{item.duration}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="instructor" className="space-y-6">
              <h2 className="text-2xl font-bold mb-4">Meet Your Instructor</h2>
              <div className="flex flex-col md:flex-row items-start gap-6">
                <img
                  src={course.instructor.image || "/placeholder.svg"}
                  alt={course.instructor.name}
                  className="w-32 h-32 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold mb-2">{course.instructor.name}</h3>
                  <p className="text-muted-foreground">{course.instructor.bio}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Enrollment Card */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">₹{course.price.toLocaleString("en-IN")}</CardTitle>
              <CardDescription>Full course access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
                  <span>{course.sessions} guided sessions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
                  <span>Lifetime access</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
                  <span>Certificate of completion</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
                  <span>Community support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={() => {
                  if (!user) {
                    router.push("/login")
                  } else {
                    router.push(`/courses/${params.id}/enroll`)
                  }
                }}
              >
                {!user ? "Login to Enroll" : "Enroll Now"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
