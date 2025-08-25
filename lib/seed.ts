import { collection, doc, setDoc, getDocs, query, where, Timestamp, writeBatch } from "firebase/firestore"
import { db, auth } from "./firebase"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"

// Sample instructors (Indian names)
const instructors = [
  {
    id: "instructor1",
    name: "Anjali Desai",
    bio: "Anjali is a certified yoga instructor with over 10 years of experience. She specializes in making yoga accessible to beginners and creating a welcoming environment for all practitioners.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: "instructor2",
    name: "Dr. Arjun Mehta",
    bio: "Dr. Mehta combines his medical expertise with yoga practice to create specialized programs for individuals with chronic pain and mobility issues.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: "instructor3",
    name: "Deepika Sharma",
    bio: "Deepika has studied meditation practices around the world and specializes in helping students develop present-moment awareness and mental clarity.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: "instructor4",
    name: "Karan Malhotra",
    bio: "Karan's dynamic teaching style challenges students to push their boundaries while maintaining proper alignment and mindfulness.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: "instructor5",
    name: "Meera Kapoor",
    bio: "Meera is passionate about creating a welcoming environment for newcomers to yoga, focusing on building confidence and proper foundations.",
    image: "/placeholder.svg?height=100&width=100",
  },
]

// Sample courses with Indian instructors
const courses = [
  {
    id: "course1",
    title: "Gentle Flow for Beginners",
    description: "A perfect introduction to yoga with slow, mindful movements and proper alignment guidance.",
    level: "Beginner",
    duration: "60 min",
    sessions: 12,
    instructor: {
      id: "instructor1",
      name: "Anjali Desai",
    },
    rating: 4.9,
    students: 1245,
    image: "/placeholder.svg?height=200&width=300",
    category: "Beginner",
    price: 2999,
    features: [
      "12 guided video sessions",
      "Downloadable practice materials",
      "24/7 access to course content",
      "Community forum access",
      "Personalized feedback",
      "Certificate of completion",
    ],
    curriculum: [
      {
        title: "Introduction to Yoga",
        description: "Learn the basics of yoga philosophy and practice.",
        duration: "60 min",
      },
      {
        title: "Proper Breathing Techniques",
        description: "Master the foundational pranayama breathing methods.",
        duration: "45 min",
      },
      {
        title: "Basic Standing Poses",
        description: "Practice fundamental standing postures with proper alignment.",
        duration: "60 min",
      },
    ],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    id: "course2",
    title: "Therapeutic Yoga for Back Pain",
    description: "Specialized sequences designed to alleviate back pain and improve spinal health.",
    level: "All Levels",
    duration: "45 min",
    sessions: 8,
    instructor: {
      id: "instructor2",
      name: "Dr. Arjun Mehta",
    },
    rating: 4.8,
    students: 987,
    image: "/placeholder.svg?height=200&width=300",
    category: "Therapy-based",
    price: 3499,
    features: [
      "8 specialized therapy sessions",
      "Personal assessment consultation",
      "Customized practice recommendations",
      "Progress tracking tools",
      "Support community access",
      "Follow-up sessions",
    ],
    curriculum: [
      {
        title: "Understanding Back Pain",
        description: "Learn about the causes and types of back pain.",
        duration: "45 min",
      },
      {
        title: "Therapeutic Poses for Spinal Health",
        description: "Gentle exercises to strengthen and stretch the spine.",
        duration: "45 min",
      },
      {
        title: "Daily Practices for Pain Relief",
        description: "Simple routines to incorporate into daily life.",
        duration: "45 min",
      },
    ],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    id: "course3",
    title: "Mindfulness Meditation",
    description: "Develop present-moment awareness and mental clarity through guided meditation practices.",
    level: "All Levels",
    duration: "30 min",
    sessions: 10,
    instructor: {
      id: "instructor3",
      name: "Deepika Sharma",
    },
    rating: 4.7,
    students: 1532,
    image: "/placeholder.svg?height=200&width=300",
    category: "Meditation-focused",
    price: 1999,
    features: [
      "10 guided meditation sessions",
      "Morning and evening practice routines",
      "Downloadable audio meditations",
      "Mindfulness journal templates",
      "Weekly live Q&A sessions",
      "Lifetime access to materials",
    ],
    curriculum: [
      {
        title: "Introduction to Mindfulness",
        description: "Understanding the concepts and benefits of mindfulness practice.",
        duration: "30 min",
      },
      {
        title: "Breath Awareness Meditation",
        description: "Using the breath as an anchor for present-moment awareness.",
        duration: "30 min",
      },
      {
        title: "Body Scan Practice",
        description: "Developing awareness of physical sensations throughout the body.",
        duration: "30 min",
      },
    ],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    id: "course4",
    title: "Power Vinyasa",
    description: "Dynamic, flowing sequences that build strength, flexibility and endurance.",
    level: "Advanced",
    duration: "75 min",
    sessions: 16,
    instructor: {
      id: "instructor4",
      name: "Karan Malhotra",
    },
    rating: 4.9,
    students: 876,
    image: "/placeholder.svg?height=200&width=300",
    category: "Advanced",
    price: 3999,
    features: [
      "16 challenging flow sequences",
      "Advanced pose workshops",
      "Strength training supplements",
      "Personalized feedback on form",
      "Private community access",
      "Performance tracking tools",
    ],
    curriculum: [
      {
        title: "Foundations of Power Yoga",
        description: "Building the strength and awareness for advanced practice.",
        duration: "75 min",
      },
      {
        title: "Dynamic Flowing Sequences",
        description: "Linking breath with continuous movement in challenging flows.",
        duration: "75 min",
      },
      {
        title: "Advanced Inversions Workshop",
        description: "Safely approaching and mastering inverted poses.",
        duration: "75 min",
      },
    ],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    id: "course5",
    title: "Yin Yoga",
    description: "Slow-paced style of yoga with postures that are held for longer periods of time.",
    level: "Intermediate",
    duration: "60 min",
    sessions: 8,
    instructor: {
      id: "instructor5",
      name: "Meera Kapoor",
    },
    rating: 4.8,
    students: 754,
    image: "/placeholder.svg?height=200&width=300",
    category: "Beginner",
    price: 2499,
    features: [
      "8 restorative practice sessions",
      "Meridian theory introduction",
      "Prop usage guidelines",
      "Guided relaxation audio downloads",
      "Seasonal practice recommendations",
      "Personalized support",
    ],
    curriculum: [
      {
        title: "Introduction to Yin Yoga",
        description: "Understanding the principles and benefits of passive practice.",
        duration: "60 min",
      },
      {
        title: "Lower Body Yin Sequences",
        description: "Deep stretches for hips, hamstrings and lower back.",
        duration: "60 min",
      },
      {
        title: "Upper Body Yin Practice",
        description: "Gentle opening for shoulders, neck and spine.",
        duration: "60 min",
      },
    ],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
]

// Sample users with Indian names
const users = [
  {
    email: "admin@yogashanti.in",
    password: "admin123",
    displayName: "Rajesh Kumar",
    role: "admin",
  },
  {
    email: "user@example.com",
    password: "password123",
    displayName: "Priya Sharma",
    role: "user",
  },
  {
    email: "amit.patel@example.com",
    password: "user123",
    displayName: "Amit Patel",
    role: "user",
  },
]

// Seed the database with initial data
export const seedDatabase = async () => {
  try {
    // Create a batch write
    const batch = writeBatch(db)

    // Add instructors
    for (const instructor of instructors) {
      batch.set(doc(db, "instructors", instructor.id), instructor)
    }

    // Add courses
    for (const course of courses) {
      batch.set(doc(db, "courses", course.id), course)
    }

    // Commit the batch
    await batch.commit()

    // Create users (must be done outside of batch due to auth)
    for (const user of users) {
      try {
        // Check if user already exists
        const usersQuery = query(collection(db, "users"), where("email", "==", user.email))
        const usersSnapshot = await getDocs(usersQuery)

        if (usersSnapshot.empty) {
          // Create user in authentication
          const userCredential = await createUserWithEmailAndPassword(auth, user.email, user.password)

          // Update user profile
          await updateProfile(userCredential.user, { displayName: user.displayName })

          // Create user document in firestore
          await setDoc(doc(db, "users", userCredential.user.uid), {
            email: user.email,
            displayName: user.displayName,
            role: user.role,
            createdAt: Timestamp.now(),
          })

          console.log(`Created user: ${user.email}`)
        } else {
          console.log(`User already exists: ${user.email}`)
        }
      } catch (error) {
        console.error(`Error creating user ${user.email}:`, error)
      }
    }

    console.log("Database seeded successfully")
    return true
  } catch (error) {
    console.error("Error seeding database:", error)
    return false
  }
}

export const seedEnrollments = async (userId: string) => {
  try {
    // Create a batch write
    const batch = writeBatch(db)

    // Create sample enrollments for the user
    const enrollments = [
      {
        userId,
        courseId: "course1",
        status: "active",
        enrollmentDate: Timestamp.now(),
        paymentStatus: "paid",
        amount: 2999,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
      {
        userId,
        courseId: "course3",
        status: "active",
        enrollmentDate: Timestamp.now(),
        paymentStatus: "paid",
        amount: 1999,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
    ]

    for (let i = 0; i < enrollments.length; i++) {
      const enrollmentRef = doc(collection(db, "enrollments"))
      batch.set(enrollmentRef, enrollments[i])
    }

    // Commit the batch
    await batch.commit()
    console.log("Sample enrollments created successfully")
    return true
  } catch (error) {
    console.error("Error creating sample enrollments:", error)
    return false
  }
}

export const initializeData = async () => {
  try {
    await seedDatabase()
    return true
  } catch (error) {
    console.error("Error initializing data:", error)
    return false
  }
}
