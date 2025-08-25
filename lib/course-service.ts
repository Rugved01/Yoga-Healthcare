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
  serverTimestamp,
  orderBy,
} from "firebase/firestore"
import { db } from "./firebase"

export type Course = {
  id?: string
  title: string
  description: string
  level: string
  duration: string
  instructor: {
    id: string
    name: string
    bio?: string
    image?: string
  }
  rating?: number
  students?: number
  image: string
  price: number
  category: string
  sessions: number
  features?: string[]
  curriculum?: {
    title: string
    description: string
    duration: string
  }[]
  createdAt?: any
  updatedAt?: any
}

// Get all courses
export const getAllCourses = async (): Promise<Course[]> => {
  try {
    const coursesRef = collection(db, "courses")
    const coursesSnapshot = await getDocs(coursesRef)

    return coursesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Course[]
  } catch (error) {
    console.error("Error getting courses:", error)
    return []
  }
}

// Get course by ID
export const getCourseById = async (id: string): Promise<Course | null> => {
  try {
    const courseDoc = await getDoc(doc(db, "courses", id))

    if (courseDoc.exists()) {
      return {
        id: courseDoc.id,
        ...courseDoc.data(),
      } as Course
    }

    return null
  } catch (error) {
    console.error("Error getting course:", error)
    return null
  }
}

// Get courses by category
export const getCoursesByCategory = async (category: string): Promise<Course[]> => {
  try {
    const coursesRef = collection(db, "courses")
    const q = query(coursesRef, where("category", "==", category))
    const coursesSnapshot = await getDocs(q)

    return coursesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Course[]
  } catch (error) {
    console.error("Error getting courses by category:", error)
    return []
  }
}

// Get popular courses
export const getPopularCourses = async (limit = 4): Promise<Course[]> => {
  try {
    const coursesRef = collection(db, "courses")
    const q = query(coursesRef, orderBy("students", "desc"), limit(limit))
    const coursesSnapshot = await getDocs(q)

    return coursesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Course[]
  } catch (error) {
    console.error("Error getting popular courses:", error)
    return []
  }
}

// Create a new course
export const createCourse = async (course: Omit<Course, "id" | "createdAt" | "updatedAt">): Promise<string | null> => {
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
    return null
  }
}

// Update a course
export const updateCourse = async (id: string, course: Partial<Course>): Promise<boolean> => {
  try {
    const courseData = {
      ...course,
      updatedAt: serverTimestamp(),
    }

    await updateDoc(doc(db, "courses", id), courseData)
    return true
  } catch (error) {
    console.error("Error updating course:", error)
    return false
  }
}

// Delete a course
export const deleteCourse = async (id: string): Promise<boolean> => {
  try {
    await deleteDoc(doc(db, "courses", id))
    return true
  } catch (error) {
    console.error("Error deleting course:", error)
    return false
  }
}
