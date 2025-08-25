import { initializeApp, getApps } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import firebaseConfig from "./firebase-config"

// Initialize Firebase
let app
if (!getApps().length) {
  try {
    app = initializeApp(firebaseConfig)
    console.log("Firebase initialized in firebase.ts")
  } catch (error) {
    console.error("Error initializing Firebase in firebase.ts:", error)
    throw error
  }
} else {
  app = getApps()[0]
}

// Initialize Firebase services
const auth = getAuth(app)
const db = getFirestore(app)

export { app, auth, db }
