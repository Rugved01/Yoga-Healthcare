import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore"
import { db } from "./firebase"

export type Enrollment = {
  id?: string
  userId: string
  courseId: string
  status: "active" | "completed" | "cancelled" | "pending"
  enrollmentDate: Timestamp
  paymentStatus: "paid" | "pending" | "refunded" | "failed"
  paymentMethod: string
  amount: number
  userDetails?: {
    name: string
    email: string
    phone?: string
    address?: string
    city?: string
    state?: string
    zipCode?: string
  }
  createdAt?: any
  updatedAt?: any
}

// Get enrollments for a user
export const getUserEnrollments = async (userId: string): Promise<Enrollment[]> => {
  try {
    const enrollmentsRef = collection(db, "enrollments")
    const q = query(enrollmentsRef, where("userId", "==", userId))
    const enrollmentsSnapshot = await getDocs(q)

    return enrollmentsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Enrollment[]
  } catch (error) {
    console.error("Error getting user enrollments:", error)
    return []
  }
}

// Get enrollment by ID
export const getEnrollmentById = async (id: string): Promise<Enrollment | null> => {
  try {
    const enrollmentDoc = await getDoc(doc(db, "enrollments", id))

    if (enrollmentDoc.exists()) {
      return {
        id: enrollmentDoc.id,
        ...enrollmentDoc.data(),
      } as Enrollment
    }

    return null
  } catch (error) {
    console.error("Error getting enrollment:", error)
    return null
  }
}

// Create a new enrollment
export const createEnrollment = async (
  enrollment: Omit<Enrollment, "id" | "createdAt" | "updatedAt">,
): Promise<string | null> => {
  try {
    const enrollmentData = {
      ...enrollment,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    const docRef = await addDoc(collection(db, "enrollments"), enrollmentData)
    return docRef.id
  } catch (error) {
    console.error("Error creating enrollment:", error)
    return null
  }
}

// Update an enrollment
export const updateEnrollment = async (id: string, enrollment: Partial<Enrollment>): Promise<boolean> => {
  try {
    const enrollmentData = {
      ...enrollment,
      updatedAt: serverTimestamp(),
    }

    await updateDoc(doc(db, "enrollments", id), enrollmentData)
    return true
  } catch (error) {
    console.error("Error updating enrollment:", error)
    return false
  }
}

// Check if user is enrolled in a course
export const isUserEnrolled = async (userId: string, courseId: string): Promise<boolean> => {
  try {
    const enrollmentsRef = collection(db, "enrollments")
    const q = query(
      enrollmentsRef,
      where("userId", "==", userId),
      where("courseId", "==", courseId),
      where("status", "in", ["active", "completed"]),
    )
    const enrollmentsSnapshot = await getDocs(q)

    return !enrollmentsSnapshot.empty
  } catch (error) {
    console.error("Error checking enrollment status:", error)
    return false
  }
}

// Get all enrollments (for admin)
export const getAllEnrollments = async (): Promise<Enrollment[]> => {
  try {
    const enrollmentsRef = collection(db, "enrollments")
    const enrollmentsSnapshot = await getDocs(enrollmentsRef)

    return enrollmentsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Enrollment[]
  } catch (error) {
    console.error("Error getting all enrollments:", error)
    return []
  }
}
