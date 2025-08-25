"use client"

import { useEffect, useState } from "react"
import { initializeApp, getApps } from "firebase/app"
import firebaseConfig from "@/lib/firebase-config"
import { createDemoAdminUser, createDemoUser } from "@/lib/auth-service"

export function FirebaseInit() {
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    const initializeFirebase = async () => {
      if (!getApps().length) {
        try {
          // Check if all required Firebase config values are present
          const requiredKeys = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"]
          const missingKeys = requiredKeys.filter((key) => !firebaseConfig[key as keyof typeof firebaseConfig])

          if (missingKeys.length > 0) {
            console.error(`Missing Firebase configuration keys: ${missingKeys.join(", ")}`)
            console.error("Please check your .env.local file or environment variables")
            return
          }

          // Initialize Firebase
          const app = initializeApp(firebaseConfig)
          console.log("Firebase initialized successfully")

          // Initialize demo users
          await createDemoAdminUser()
          await createDemoUser()

          setInitialized(true)
        } catch (error) {
          console.error("Error initializing Firebase:", error)
        }
      } else {
        setInitialized(true)
      }
    }

    initializeFirebase()
  }, [])

  return null
}

export default FirebaseInit
