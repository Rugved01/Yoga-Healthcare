"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BarChart, Calendar, CreditCard, Heart, Home, MessageSquare, Settings, User } from "lucide-react"

interface DashboardNavProps {
  className?: string
}

export function DashboardNav({ className }: DashboardNavProps) {
  const pathname = usePathname()

  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: Home,
    },
    {
      title: "My Courses",
      href: "/dashboard/courses",
      icon: BarChart,
    },
    {
      title: "Schedule",
      href: "/dashboard/schedule",
      icon: Calendar,
    },
    {
      title: "Progress",
      href: "/dashboard/progress",
      icon: Heart,
    },
    {
      title: "Messages",
      href: "/dashboard/messages",
      icon: MessageSquare,
    },
    {
      title: "Billing",
      href: "/dashboard/billing",
      icon: CreditCard,
    },
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: User,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  return (
    <nav className={cn("flex items-center space-x-4 lg:space-x-6", className)}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center text-sm font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400",
            pathname === item.href ? "text-teal-600 dark:text-teal-400" : "text-muted-foreground",
          )}
        >
          <item.icon className="mr-2 h-4 w-4" />
          <span className="hidden md:inline-block">{item.title}</span>
        </Link>
      ))}
    </nav>
  )
}
