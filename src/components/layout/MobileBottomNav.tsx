"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useUserStore } from "@/store/useUserStore"
import { Home, BookOpen, Award, Clock, BarChart3 } from "lucide-react"

export function MobileBottomNav() {
  const pathname = usePathname()
  const { reviewQueue } = useUserStore()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const todayStr = mounted ? new Date().toISOString().split("T")[0] : ""
  const dueReviewCount = mounted
    ? Object.values(reviewQueue || {}).filter((item) => item.dueDate <= todayStr).length
    : 0

  const tabs = [
    {
      href: "/",
      label: "Home",
      icon: Home,
      active: pathname === "/",
    },
    {
      href: "/#explore",
      label: "Learn",
      icon: BookOpen,
      active: pathname.startsWith("/learn"),
    },
    {
      href: "/practice/quiz",
      label: "Quizzes",
      icon: Award,
      active: pathname.startsWith("/practice/quiz"),
    },
    {
      href: "/practice/review",
      label: "Review",
      icon: Clock,
      active: pathname.startsWith("/practice/review"),
      badge: dueReviewCount > 0 ? dueReviewCount : undefined,
    },
    {
      href: "/dashboard",
      label: "Progress",
      icon: BarChart3,
      active: pathname === "/dashboard",
    },
  ]

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t border-border bg-background/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_16px_rgba(0,0,0,0.4)]"
    >
      <div className="grid grid-cols-5 h-full max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] transition-colors relative active:scale-95 ${
                tab.active
                  ? "text-primary font-bold"
                  : "text-muted-foreground hover:text-foreground font-medium"
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon className={`w-5 h-5 ${tab.active ? "stroke-[2.5]" : "stroke-[1.75]"}`} />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center leading-none">
                    {tab.badge > 99 ? "99+" : tab.badge}
                  </span>
                )}
              </div>
              <span>{tab.label}</span>
              {tab.active && (
                <span className="w-4 h-0.5 rounded-full bg-primary absolute bottom-1" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
