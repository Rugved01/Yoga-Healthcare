"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  getCurrentUser,
  isAdmin as checkIsAdmin,
  signIn as authSignIn,
  signOut as authSignOut,
  signUp as authSignUp,
} from "@/lib/auth-service"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"

interface AuthUser {
  uid: string
  email: string | null
  role?: string
  name?: string
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  isAdmin: boolean
  userRole?: string
  signIn: (email: string, password: string) => Promise<{ user: any; error: string | null }>
  signUp: (email: string, password: string, name: string) => Promise<{ user: any; error: string | null }>
  signOut: () => Promise<{ error: string | null }>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
  signIn: async () => ({ user: null, error: "Not implemented" }),
  signUp: async () => ({ user: null, error: "Not implemented" }),
  signOut: async () => ({ error: "Not implemented" }),
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [adminStatus, setAdminStatus] = useState(false)
  const [userRole, setUserRole] = useState<string | undefined>(undefined)

  useEffect(() => {
    const initAuth = async () => {
      try {
        setLoading(true)
        const firebaseUser = await getCurrentUser()

        if (firebaseUser) {
          const admin = await checkIsAdmin(firebaseUser.uid)
          setAdminStatus(admin)

          // Get user data from Firestore
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid))
          const role = userDoc.exists() ? userDoc.data().role || "user" : "user"
          setUserRole(role)

          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            role: role,
            name: userDoc.exists() ? userDoc.data().name : undefined,
          })
        } else {
          // Ensure no user is logged in by default
          setUser(null)
          setAdminStatus(false)
          setUserRole(undefined)
        }
      } catch (error) {
        console.error("Auth initialization error:", error)
        setUser(null)
        setAdminStatus(false)
        setUserRole(undefined)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const handleSignIn = async (email: string, password: string) => {
    const result = await authSignIn(email, password)

    if (result.user) {
      setUser(result.user)
      const admin = await checkIsAdmin(result.user.uid)
      setAdminStatus(admin)
      setUserRole(result.user.role || "user")
    }

    return result
  }

  const handleSignUp = async (email: string, password: string, name: string) => {
    const result = await authSignUp(email, password, name)

    if (result.user) {
      setUser(result.user)
      setAdminStatus(false) // New users are not admins by default
      setUserRole("user")
    }

    return result
  }

  const handleSignOut = async () => {
    const result = await authSignOut()

    if (!result.error) {
      setUser(null)
      setAdminStatus(false)
      setUserRole(undefined)
    }

    return result
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin: adminStatus,
        userRole,
        signIn: handleSignIn,
        signUp: handleSignUp,
        signOut: handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
