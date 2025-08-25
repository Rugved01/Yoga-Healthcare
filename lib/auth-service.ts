import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth"
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore"
import { app } from "@/lib/firebase"

// Get Firebase instances
const auth = getAuth(app)
const db = getFirestore(app)

// Sign in with email and password
export const signIn = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid))

    if (userDoc.exists()) {
      return {
        user: {
          uid: user.uid,
          email: user.email,
          ...userDoc.data(),
        },
        error: null,
      }
    } else {
      return {
        user: {
          uid: user.uid,
          email: user.email,
          role: "user",
        },
        error: null,
      }
    }
  } catch (error: any) {
    console.error("Sign in error:", error)

    // Provide more specific error messages
    let errorMessage = "Failed to sign in"

    if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
      errorMessage = "Invalid email or password"
    } else if (error.code === "auth/too-many-requests") {
      errorMessage = "Too many failed login attempts. Please try again later"
    } else if (error.code === "auth/network-request-failed") {
      errorMessage = "Network error. Please check your connection"
    }

    return {
      user: null,
      error: errorMessage,
    }
  }
}

// Sign up with email and password
export const signUp = async (email: string, password: string, name: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Create user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      name: name,
      role: "user",
      createdAt: new Date().toISOString(),
    })

    return {
      user: {
        uid: user.uid,
        email: user.email,
        name: name,
        role: "user",
      },
      error: null,
    }
  } catch (error: any) {
    console.error("Sign up error:", error)

    // Provide more specific error messages
    let errorMessage = "Failed to sign up"

    if (error.code === "auth/email-already-in-use") {
      errorMessage = "Email already in use"
    } else if (error.code === "auth/weak-password") {
      errorMessage = "Password is too weak"
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Invalid email address"
    }

    return {
      user: null,
      error: errorMessage,
    }
  }
}

// Sign out
export const signOut = async () => {
  try {
    await firebaseSignOut(auth)
    return { error: null }
  } catch (error: any) {
    console.error("Sign out error:", error)
    return { error: error.message || "Failed to sign out" }
  }
}

// Get current user
export const getCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe()
      resolve(user)
    })
  })
}

// Check if user is admin
export const isAdmin = async (uid: string) => {
  try {
    const userDoc = await getDoc(doc(db, "users", uid))

    if (userDoc.exists() && userDoc.data().role === "admin") {
      return true
    }

    return false
  } catch (error) {
    console.error("Admin check error:", error)
    return false
  }
}

// Create demo admin user
export const createDemoAdminUser = async () => {
  try {
    const email = "admin@yogashanti.com"
    const password = "admin123"

    // Check if user already exists
    try {
      await signInWithEmailAndPassword(auth, email, password)
      console.log("Demo admin user already exists")
      await firebaseSignOut(auth)
      return
    } catch (error) {
      // User doesn't exist, create it
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Create user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      name: "Admin User",
      role: "admin",
      createdAt: new Date().toISOString(),
    })

    console.log("Demo admin user created successfully")
    await firebaseSignOut(auth)
  } catch (error) {
    console.error("Error creating demo admin user:", error)
  }
}

// Create demo regular user
export const createDemoUser = async () => {
  try {
    const email = "user@yogashanti.com"
    const password = "user123"

    // Check if user already exists
    try {
      await signInWithEmailAndPassword(auth, email, password)
      console.log("Demo user already exists")
      await firebaseSignOut(auth)
      return
    } catch (error) {
      // User doesn't exist, create it
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Create user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      name: "Demo User",
      role: "user",
      createdAt: new Date().toISOString(),
    })

    console.log("Demo user created successfully")
    await firebaseSignOut(auth)
  } catch (error) {
    console.error("Error creating demo user:", error)
  }
}
