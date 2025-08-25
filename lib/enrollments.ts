import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  type Timestamp,
  serverTimestamp,
} from "firebase/firestore"
import { db } from "./firebase"

export type Enrollment = {
  id?: string
  userId: string
  courseId: string
  status: "active" | "inactive" | "pending" | "completed"
  enrollmentDate: Timestamp
  paymentStatus: "paid" | "pending" | "refunded" | "failed"
  amount: number
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

// Get enrollments for a user
export const getUserEnrollments = async (userId: string): Promise<Enrollment[]> => {
  try {
    const enrollmentsQuery = query(collection(db, "enrollments"), where("userId", "==", userId))
    const enrollmentsSnapshot = await getDocs(enrollmentsQuery)
    return enrollmentsSnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as Enrollment,
    )
  } catch (error) {
    console.error("Error getting user enrollments:", error)
    throw error
  }
}

// Create a new enrollment
export const createEnrollment = async (
  enrollment: Omit<Enrollment, "id" | "createdAt" | "updatedAt">,
): Promise<string> => {
  try {
    const enrollmentData = {
      ...enrollment,
      enrollmentDate: enrollment.enrollmentDate || serverTimestamp(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    const docRef = await addDoc(collection(db, "enrollments"), enrollmentData)
    return docRef.id
  } catch (error) {
    console.error("Error creating enrollment:", error)
    throw error
  }
}

// Update an enrollment
export const updateEnrollment = async (id: string, enrollment: Partial<Enrollment>): Promise<void> => {
  try {
    const enrollmentData = {
      ...enrollment,
      updatedAt: serverTimestamp(),
    }

    await updateDoc(doc(db, "enrollments", id), enrollmentData)
  } catch (error) {
    console.error("Error updating enrollment:", error)
    throw error
  }
}

// Get enrollment by ID
export const getEnrollmentById = async (id: string): Promise<Enrollment | null> => {
  try {
    const enrollmentDoc = await getDoc(doc(db, "enrollments", id))
    if (enrollmentDoc.exists()) {
      return { id: enrollmentDoc.id, ...enrollmentDoc.data() } as Enrollment
    }
    return null
  } catch (error) {
    console.error("Error getting enrollment:", error)
    throw error
  }
}

// Check if user is enrolled in a course
export const isUserEnrolled = async (userId: string, courseId: string): Promise<boolean> => {
  try {
    const enrollmentsQuery = query(
      collection(db, "enrollments"),
      where("userId", "==", userId),
      where("courseId", "==", courseId),
      where("status", "in", ["active", "completed"]),
    )
    const enrollmentsSnapshot = await getDocs(enrollmentsQuery)
    return !enrollmentsSnapshot.empty
  } catch (error) {
    console.error("Error checking enrollment status:", error)
    throw error
  }
}
