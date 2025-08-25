import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
  fetchSignInMethodsForEmail,
} from "firebase/auth"
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore"
import { auth, db } from "./firebase"

// Demo users for testing
const DEMO_USERS = [
  {
    email: "admin@yogahealth.com",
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
]

// Check if a user exists
export const userExists = async (email: string) => {
  try {
    const methods = await fetchSignInMethodsForEmail(auth, email)
    return methods.length > 0
  } catch (error) {
    console.error("Error checking if user exists:", error)
    return false
  }
}

// Create a demo user if it doesn't exist
export const createDemoUserIfNeeded = async (email: string, password: string) => {
  const demoUser = DEMO_USERS.find((user) => user.email === email)

  if (!demoUser) {
    throw new Error("Invalid demo credentials")
  }

  try {
    // Check if user exists
    const exists = await userExists(email)

    if (!exists) {
      // Create the user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)

      // Update profile
      await updateProfile(userCredential.user, { displayName: demoUser.displayName })

      // Create user document
      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        displayName: demoUser.displayName,
        role: demoUser.role,
        createdAt: serverTimestamp(),
      })

      console.log("Demo user created:", email)
      return userCredential.user
    }

    // User exists, just sign in
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
  } catch (error) {
    console.error("Error creating demo user:", error)
    throw error
  }
}

// Sign up a new user
export const signUp = async (email: string, password: string, displayName: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)

    // Update the user's profile with display name
    await updateProfile(userCredential.user, { displayName })

    // Create a user document in Firestore
    await setDoc(doc(db, "users", userCredential.user.uid), {
      email,
      displayName,
      role: "user",
      createdAt: serverTimestamp(),
    })

    return userCredential.user
  } catch (error) {
    console.error("Error signing up:", error)
    throw error
  }
}

// Sign in an existing user
export const signIn = async (email: string, password: string) => {
  try {
    // Check if this is a demo user
    const isDemoUser = DEMO_USERS.some((user) => user.email === email)

    if (isDemoUser) {
      return await createDemoUserIfNeeded(email, password)
    }

    // Regular sign in
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
  } catch (error) {
    console.error("Error signing in:", error)
    throw error
  }
}

// Sign out the current user
export const signOut = async () => {
  try {
    await firebaseSignOut(auth)
  } catch (error) {
    console.error("Error signing out:", error)
    throw error
  }
}

// Get the current user's role
export const getUserRole = async (user: User) => {
  try {
    const userDoc = await getDoc(doc(db, "users", user.uid))
    if (userDoc.exists()) {
      return userDoc.data().role
    }
    return "user" // Default role
  } catch (error) {
    console.error("Error getting user role:", error)
    return "user" // Default role on error
  }
}

// Check if the current user is an admin
export const isAdmin = async (user: User) => {
  const role = await getUserRole(user)
  return role === "admin"
}
