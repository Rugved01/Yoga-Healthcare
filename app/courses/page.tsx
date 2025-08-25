import Link from "next/link"
import { ArrowRight, Filter, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const courses = [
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

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-sage-50 to-white dark:from-sage-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary dark:text-primary">
                Our Yoga Courses
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Explore our diverse range of yoga classes designed to meet you wherever you are on your wellness
                journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="w-full py-8 bg-white dark:bg-background border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-auto flex items-center gap-2">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search courses..."
                  className="w-full pl-8 bg-white dark:bg-background"
                />
              </div>
            </div>
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filter:</span>
              </div>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="therapy">Therapeutic</SelectItem>
                  <SelectItem value="meditation">Meditation</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90+ minutes</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="w-full py-12 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course) => (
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
                    <span>{course.duration}</span>
                    <span className="mx-2">•</span>
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="font-medium">{course.rating} ★</span>
                    <span className="ml-2 text-muted-foreground">Instructor: {course.instructor.name}</span>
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
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="w-full py-12 md:py-24 bg-sage-50 dark:bg-sage-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary dark:text-primary">
                Get Personalized Recommendations
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Tell us about your goals and preferences, and our AI will suggest the perfect courses for you.
              </p>
            </div>
            <Button asChild className="mt-4 bg-primary hover:bg-primary/90">
              <Link href="/personalized-recommendations">
                Take the Quiz <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
