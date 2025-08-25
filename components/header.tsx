"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { useAuth } from "@/contexts/auth-context"
import { signOut } from "@/lib/auth"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, loading, userRole } = useAuth()
  const isAuthenticated = !!user
  const router = useRouter()
  const pathname = usePathname()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    try {
      await signOut()
      router.push("/")
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" : "bg-background"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary dark:text-primary">YogaShanti</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium ${pathname === "/" ? "text-primary dark:text-primary" : "hover:text-primary dark:hover:text-primary"}`}
          >
            Home
          </Link>
          <Link
            href="/courses"
            className={`text-sm font-medium ${pathname === "/courses" || pathname.startsWith("/courses/") ? "text-primary dark:text-primary" : "hover:text-primary dark:hover:text-primary"}`}
          >
            Courses
          </Link>
          <Link
            href="/about"
            className={`text-sm font-medium ${pathname === "/about" ? "text-primary dark:text-primary" : "hover:text-primary dark:hover:text-primary"}`}
          >
            About
          </Link>
          <Link
            href="/blog"
            className={`text-sm font-medium ${pathname === "/blog" || pathname.startsWith("/blog/") ? "text-primary dark:text-primary" : "hover:text-primary dark:hover:text-primary"}`}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium ${pathname === "/contact" ? "text-primary dark:text-primary" : "hover:text-primary dark:hover:text-primary"}`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {!loading && (
            <>
              {isAuthenticated ? (
                <div className="hidden md:flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" alt={user?.displayName || "User"} />
                          <AvatarFallback className="bg-sage-100 text-primary">
                            {user?.displayName
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("") || "U"}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <div className="flex flex-col space-y-1 p-2">
                        <p className="text-sm font-medium leading-none">{user?.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard">Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/profile">Profile</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/courses">My Courses</Link>
                      </DropdownMenuItem>
                      {userRole === "admin" && (
                        <DropdownMenuItem asChild>
                          <Link href="/admin/dashboard">Admin Panel</Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Button variant="outline" asChild>
                    <Link href="/login">Log In</Link>
                  </Button>
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </div>
              )}
            </>
          )}
          <ModeToggle />
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t">
          <div className="container py-4 flex flex-col gap-4">
            <Link
              href="/"
              className={`text-sm font-medium p-2 ${pathname === "/" ? "bg-sage-50 text-primary dark:bg-sage-900/20 dark:text-primary" : "hover:bg-muted"} rounded-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/courses"
              className={`text-sm font-medium p-2 ${pathname === "/courses" || pathname.startsWith("/courses/") ? "bg-sage-50 text-primary dark:bg-sage-900/20 dark:text-primary" : "hover:bg-muted"} rounded-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium p-2 ${pathname === "/about" ? "bg-sage-50 text-primary dark:bg-sage-900/20 dark:text-primary" : "hover:bg-muted"} rounded-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/blog"
              className={`text-sm font-medium p-2 ${pathname === "/blog" || pathname.startsWith("/blog/") ? "bg-sage-50 text-primary dark:bg-sage-900/20 dark:text-primary" : "hover:bg-muted"} rounded-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-medium p-2 ${pathname === "/contact" ? "bg-sage-50 text-primary dark:bg-sage-900/20 dark:text-primary" : "hover:bg-muted"} rounded-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>

            {!loading && (
              <>
                {isAuthenticated ? (
                  <>
                    <div className="pt-2 border-t">
                      <div className="flex items-center gap-3 p-2">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src="/placeholder.svg?height=36&width=36" alt={user?.displayName || "User"} />
                          <AvatarFallback className="bg-sage-100 text-primary">
                            {user?.displayName
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("") || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{user?.displayName}</p>
                          <p className="text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                      </div>
                      <Link
                        href="/dashboard"
                        className="text-sm font-medium p-2 hover:bg-muted rounded-md flex items-center mt-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      {userRole === "admin" && (
                        <Link
                          href="/admin/dashboard"
                          className="text-sm font-medium p-2 hover:bg-muted rounded-md flex items-center"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Admin Panel
                        </Link>
                      )}
                      <Button
                        variant="outline"
                        className="w-full justify-center mt-2"
                        onClick={() => {
                          handleLogout()
                          setIsMenuOpen(false)
                        }}
                      >
                        Log Out
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 pt-2 border-t">
                    <Button variant="outline" asChild className="w-full justify-center">
                      <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                        Log In
                      </Link>
                    </Button>
                    <Button asChild className="w-full justify-center bg-primary hover:bg-primary/90">
                      <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                        Sign Up
                      </Link>
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
