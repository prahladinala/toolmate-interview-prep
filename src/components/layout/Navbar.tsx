"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import dynamic from "next/dynamic"
import { useUserStore } from "@/store/useUserStore"
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher"
import { triggerInstallPrompt } from "@/lib/pwa"

const SearchDialog = dynamic(
  () => import("@/components/search/SearchDialog").then((m) => m.SearchDialog),
  { ssr: false }
)
import {
  Flame,
  Star,
  Search,
  ChevronDown,
  Award,
  Code2,
  BrainCircuit,
  Layers,
  Clock,
  Network,
  BarChart3,
  BookOpen,
  Menu,
  X,
  Download,
  FileText,
  ExternalLink,
} from "lucide-react"

const PRACTICE_ITEMS = [
  {
    href: "/practice/quiz",
    label: "Quiz Hub & Cert Packs",
    desc: "Jutro 117Q, AWS, Meta, System Design & Quick Tests",
    icon: Layers,
  },
  {
    href: "/practice/quiz/jutro",
    label: "Guidewire Jutro Exam",
    desc: "Proctored 117-question certification bank",
    icon: Award,
  },
  {
    href: "/practice/mock",
    label: "Mock Interview Room",
    desc: "Timed AI-evaluated technical screening",
    icon: BrainCircuit,
  },
  {
    href: "/practice/playground",
    label: "Code Playground",
    desc: "Run JS/TS solutions with automated test suites",
    icon: Code2,
  },
  {
    href: "/practice/whiteboard",
    label: "Design Whiteboard",
    desc: "Interactive system architecture diagramming canvas",
    icon: Network,
  },
]

export function Navbar() {
  const { xp, streak, recordVisit, reviewQueue } = useUserStore()
  const [mounted, setMounted] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [practiceOpen, setPracticeOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const practiceRef = React.useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  React.useEffect(() => {
    setMounted(true)
    recordVisit()
  }, [recordVisit])

  // Close menus on route change
  React.useEffect(() => {
    setPracticeOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

  // Global Cmd+K / Ctrl+K listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
      if (e.key === "Escape") {
        setPracticeOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Outside click for Practice dropdown
  React.useEffect(() => {
    if (!practiceOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (practiceRef.current && !practiceRef.current.contains(e.target as Node)) {
        setPracticeOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [practiceOpen])

  // Count due reviews today (guarded until mounted to keep SSR/client HTML identical)
  const todayStr = mounted ? new Date().toISOString().split("T")[0] : ""
  const dueReviewCount = mounted
    ? Object.values(reviewQueue || {}).filter((item) => item.dueDate <= todayStr).length
    : 0
  const displayStreak = mounted ? streak : 0
  const displayXp = mounted ? xp : 0

  const isLearnActive = pathname.startsWith("/learn")
  const isPracticeActive =
    pathname.startsWith("/practice/quiz") ||
    pathname.startsWith("/practice/mock") ||
    pathname.startsWith("/practice/playground") ||
    pathname.startsWith("/practice/whiteboard")
  const isReviewActive = pathname.startsWith("/practice/review")
  const isDashboardActive = pathname === "/dashboard"

  const navItemClass = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
      active
        ? "bg-accent text-accent-foreground font-bold border border-border retro-shadow-sm [[data-ui-theme=minimal]_&]:shadow-none [[data-ui-theme=minimal]_&]:border-primary/25"
        : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent"
    }`

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 w-full border-b-2 border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 [[data-ui-theme=minimal]_&]:bg-background/85 [[data-ui-theme=minimal]_&]:backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto flex h-14 md:h-16 items-center justify-between px-3 sm:px-6 lg:px-8 gap-2 sm:gap-3">
          {/* Left: Brand + Calm Top-Level Links */}
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="retro-only text-base sm:text-lg font-black tracking-tight border-2 border-border px-2 py-0.5 bg-primary text-primary-foreground retro-shadow-sm rotate-[-2deg]">
                ToolMate
              </span>
              <span className="retro-only hidden sm:inline-block font-bold text-sm">
                Interview Prep
              </span>
              <span className="minimal-only text-base sm:text-lg font-bold tracking-tight flex items-center gap-1">
                <span>ToolMate</span>
                <span className="text-primary sm:hidden max-[360px]:hidden">Prep</span>
                <span className="text-primary hidden sm:inline">Interview</span>
              </span>
            </Link>

            {/* Clean Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <Link href="/#explore" className={navItemClass(isLearnActive)}>
                <BookOpen className="w-4 h-4" />
                <span>Topics</span>
              </Link>

              {/* Practice Dropdown (Consolidates 5 practice tools cleanly) */}
              <div ref={practiceRef} className="relative">
                <button
                  type="button"
                  onClick={() => setPracticeOpen((prev) => !prev)}
                  aria-expanded={practiceOpen}
                  aria-haspopup="menu"
                  className={navItemClass(isPracticeActive)}
                >
                  <Layers className="w-4 h-4" />
                  <span>Practice</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      practiceOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {practiceOpen && (
                  <div
                    role="menu"
                    aria-label="Practice modes"
                    className="absolute left-0 top-11 z-50 w-80 rounded-2xl border-2 border-border bg-popover text-popover-foreground p-2 retro-shadow shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-1"
                  >
                    {PRACTICE_ITEMS.map((item) => {
                      const Icon = item.icon
                      const active = pathname === item.href
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                            active
                              ? "bg-accent text-accent-foreground"
                              : "hover:bg-muted text-foreground"
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-muted border border-border/60 shrink-0">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-snug">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-muted-foreground leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>

              <Link href="/practice/review" className={navItemClass(isReviewActive)}>
                <Clock className="w-4 h-4" />
                <span>Review</span>
                {dueReviewCount > 0 && (
                  <span className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none">
                    {dueReviewCount}
                  </span>
                )}
              </Link>

              <Link href="/dashboard" className={navItemClass(isDashboardActive)}>
                <BarChart3 className="w-4 h-4" />
                <span>Progress</span>
              </Link>

              <a
                href="https://resume.toolmate.co.in"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 text-muted-foreground hover:text-primary hover:bg-muted border border-transparent"
              >
                <FileText className="w-4 h-4 text-primary" />
                <span>Resume Builder</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right: Grouped Essential Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Important Mobile Link: Resume Builder App Pill */}
            <a
              href="https://resume.toolmate.co.in"
              target="_blank"
              rel="noreferrer"
              aria-label="Open ToolMate ATS Resume Builder"
              className="lg:hidden h-9 px-2.5 flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent/60 hover:bg-accent text-accent-foreground text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Resume</span>
            </a>

            {/* Compact Command Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="h-9 flex items-center gap-2 border-2 border-border bg-card hover:bg-muted px-2.5 sm:px-3 rounded-xl retro-shadow-sm text-xs font-semibold transition-all text-muted-foreground cursor-pointer [[data-ui-theme=minimal]_&]:rounded-full"
              aria-label="Search topics and questions (Command K)"
            >
              <Search className="w-4 h-4 text-primary shrink-0" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] uppercase bg-muted border border-border rounded font-mono font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Compact Progress Pill (Links cleanly to Dashboard) */}
            <Link
              href="/dashboard"
              title="View your XP, daily streak, and study analytics"
              className="hidden sm:flex h-9 items-center gap-2.5 border-2 border-border bg-card hover:bg-muted px-3 rounded-full retro-shadow-sm font-bold text-xs transition-all"
            >
              <span className="flex items-center text-orange-500">
                <Flame className="mr-1 h-3.5 w-3.5 fill-orange-500" />
                {displayStreak}d
              </span>
              <span className="w-px h-3.5 bg-border" />
              <span className="flex items-center text-amber-500">
                <Star className="mr-1 h-3.5 w-3.5 fill-amber-500" />
                {displayXp} XP
              </span>
            </Link>

            {/* Unified Theme Switcher */}
            <ThemeSwitcher />

            {/* Accessible Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-xl border-2 border-border bg-card hover:bg-muted text-foreground retro-shadow-sm cursor-pointer [[data-ui-theme=minimal]_&]:rounded-full"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-border bg-background px-4 pt-4 pb-24 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            {/* Mobile XP & Streak Summary */}
            <Link
              href="/dashboard"
              className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/50"
            >
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="flex items-center text-orange-500">
                  <Flame className="mr-1 h-4 w-4 fill-orange-500" />
                  {displayStreak} Day Streak
                </span>
                <span className="flex items-center text-amber-500">
                  <Star className="mr-1 h-4 w-4 fill-amber-500" />
                  {displayXp} XP
                </span>
              </div>
              <span className="text-xs font-bold text-primary">Dashboard →</span>
            </Link>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Learn &amp; Review
              </div>
              <Link
                href="/#explore"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-muted min-h-[44px]"
              >
                <BookOpen className="w-4 h-4 text-primary" />
                <span>Browse All 17 Topics</span>
              </Link>
              <Link
                href="/practice/review"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-muted min-h-[44px]"
              >
                <span className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Spaced Review (SM-2)</span>
                </span>
                {dueReviewCount > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full font-bold">
                    {dueReviewCount} due
                  </span>
                )}
              </Link>
            </div>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Practice Modes
              </div>
              {PRACTICE_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-muted min-h-[44px]"
                  >
                    <Icon className="w-4 h-4 text-primary shrink-0" />
                    <div className="min-w-0">
                      <div>{item.label}</div>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="space-y-2 pt-1">
              <a
                href="https://resume.toolmate.co.in"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-sm font-bold min-h-[44px] active:scale-[0.99] transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    Resume Builder
                    <span className="block text-[11px] font-normal text-muted-foreground">
                      Free ATS resume maker &amp; PDF export
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  triggerInstallPrompt()
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-primary/30 bg-accent/60 text-accent-foreground text-sm font-bold min-h-[44px] cursor-pointer"
              >
                <Download className="w-4 h-4 text-primary shrink-0" />
                <span>Install App</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Global Search Dialog Modal */}
      {searchOpen && (
        <SearchDialog isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  )
}
