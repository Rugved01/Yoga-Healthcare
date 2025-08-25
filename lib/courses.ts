import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  type Timestamp,
  serverTimestamp,
} from "firebase/firestore"
import { db } from "./firebase"

export type Course = {
  id?: string
  title: string
  description: string
  level: string
  duration: string
  sessions: number
  instructor: {
    id: string
    name: string
  }
  rating?: number
  students?: number
  image: string
  price: number
  category: string
  features: string[]
  curriculum: {
    title: string
    description: string
    duration: string
  }[]
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

// Get all courses
export const getAllCourses = async (): Promise<Course[]> => {
  try {
    const coursesSnapshot = await getDocs(collection(db, "courses"))
    return coursesSnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as Course,
    )
  } catch (error) {
    console.error("Error getting courses:", error)
    throw error
  }
}

// Get course by ID
export const getCourseById = async (id: string): Promise<Course | null> => {
  try {
    const courseDoc = await getDoc(doc(db, "courses", id))
    if (courseDoc.exists()) {
      return { id: courseDoc.id, ...courseDoc.data() } as Course
    }
    return null
  } catch (error) {
    console.error("Error getting course:", error)
    throw error
  }
}

// Get courses by category
export const getCoursesByCategory = async (category: string): Promise<Course[]> => {
  try {
    const coursesQuery = query(collection(db, "courses"), where("category", "==", category))
    const coursesSnapshot = await getDocs(coursesQuery)
    return coursesSnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as Course,
    )
  } catch (error) {
    console.error("Error getting courses by category:", error)
    throw error
  }
}

// Create a new course
export const createCourse = async (course: Omit<Course, "id" | "createdAt" | "updatedAt">): Promise<string> => {
  try {
    const courseData = {
      ...course,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    const docRef = await addDoc(collection(db, "courses"), courseData)
    return docRef.id
  } catch (error) {
    console.error("Error creating course:", error)
    throw error
  }
}

// Update an existing course
export const updateCourse = async (id: string, course: Partial<Course>): Promise<void> => {
  try {
    const courseData = {
      ...course,
      updatedAt: serverTimestamp(),
    }

    await updateDoc(doc(db, "courses", id), courseData)
  } catch (error) {
    console.error("Error updating course:", error)
    throw error
  }
}

// Delete a course
export const deleteCourse = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, "courses", id))
  } catch (error) {
    console.error("Error deleting course:", error)
    throw error
  }
}
