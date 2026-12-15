"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useUserStore } from "@/store/useUserStore"
import { isItemDue } from "@/lib/spacedRepetition"
import { RetroCard, RetroCardHeader, RetroCardTitle, RetroCardContent } from "@/components/retro/retro-card"
import { RetroButton } from "@/components/retro/retro-button"
import { RetroBadge } from "@/components/retro/retro-badge"
import {
  Flame,
  Star,
  Award,
  CheckCircle2,
  Clock,
  Bookmark,
  FileEdit,
  Download,
  Upload,
  Calendar,
  ArrowRight,
  ShieldAlert,
} from "lucide-react"

export function DashboardClient({ headerText }: { headerText: React.ReactNode }) {
  const {
    xp,
    streak,
    completedTopics,
    unlockedBadges,
    bookmarks,
    notes,
    mastery,
    reviewQueue,
    studyTimeSeconds,
    dailyActivity,
    quizAttempts,
    mockSessions,
    exportUserData,
    importUserData,
  } = useUserStore()

  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "bookmarks" | "notes" | "history">("overview")
  const [importMessage, setImportMessage] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-6 md:space-y-8">
        {headerText}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-2xl border-2 border-border bg-muted/30 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  const totalCurriculumTopics = 1604
  const completionPercentage = Math.round((completedTopics.length / totalCurriculumTopics) * 100)

  // Mastered topics
  const masteredCount = Object.values(mastery || {}).filter((m) => m.level === "mastered").length

  // Due reviews today
  const todayStr = new Date().toISOString().split("T")[0]
  const dueReviewsCount = Object.values(reviewQueue || {}).filter((item) =>
    isItemDue(item.dueDate, todayStr)
  ).length

  // Calculate average quiz accuracy
  const totalQuizScore = quizAttempts.reduce((acc, q) => acc + q.score, 0)
  const totalQuizQuestions = quizAttempts.reduce((acc, q) => acc + q.totalQuestions, 0)
  const accuracyRate =
    totalQuizQuestions > 0 ? Math.round((totalQuizScore / totalQuizQuestions) * 100) : 0

  // Format study time
  const hours = Math.floor(studyTimeSeconds / 3600)
  const minutes = Math.floor((studyTimeSeconds % 3600) / 60)

  // Generate last 28 days for activity heatmap
  const days: Array<{ date: string; completed: number; seconds: number }> = []
  for (let i = 27; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split("T")[0]
    const activity = dailyActivity[dateStr] || { topicsCompleted: 0, seconds: 0 }
    days.push({
      date: dateStr,
      completed: activity.topicsCompleted,
      seconds: activity.seconds,
    })
  }

  const handleExport = () => {
    const dataStr = exportUserData()
    const blob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `interview-prep-backup-${todayStr}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string
      if (content) {
        const success = importUserData(content)
        setImportMessage(success ? "Data imported successfully!" : "Failed to import file. Invalid format.")
        setTimeout(() => setImportMessage(null), 3000)
      }
    }
    reader.readAsText(file)
  }

  const studyTimeDisplay = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`

  return (
    <div className="max-w-7xl mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-6 md:space-y-8">
      {/* Title & Data Sovereignty Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {headerText}
        <div className="flex items-center gap-2 shrink-0">
          <RetroButton
            variant="secondary"
            size="sm"
            onClick={handleExport}
            className="flex items-center gap-1.5"
          >
            <Download size={14} /> Export
          </RetroButton>
          <label className="cursor-pointer">
            <span className="inline-flex items-center justify-center gap-1.5 h-9 px-3 border-2 border-border rounded-full text-xs font-bold bg-muted hover:bg-muted/80 text-foreground transition-all whitespace-nowrap [[data-ui-theme=minimal]_&]:border">
              <Upload size={14} /> Import
            </span>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
        </div>
      </div>

      {importMessage && (
        <div className="p-3 bg-accent/30 border border-primary/30 rounded-xl text-xs font-bold text-foreground">
          {importMessage}
        </div>
      )}

      {/* Primary KPI Grid (Responsive 2x2 on phones with crisp compact padding) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {/* Total XP */}
        <RetroCard className="bg-yellow-50 dark:bg-yellow-950/20 border-yellow-500 [[data-ui-theme=minimal]_&]:bg-card [[data-ui-theme=minimal]_&]:border-border min-w-0">
          <RetroCardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between pb-1.5 sm:pb-2 space-y-0">
            <span className="text-[11px] sm:text-xs font-black uppercase text-yellow-800 dark:text-yellow-400 [[data-ui-theme=minimal]_&]:text-muted-foreground truncate">
              Total XP
            </span>
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500 fill-yellow-500 shrink-0" />
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-yellow-950 dark:text-yellow-100 [[data-ui-theme=minimal]_&]:text-foreground">
              {xp}
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-yellow-700 dark:text-yellow-400 [[data-ui-theme=minimal]_&]:text-muted-foreground mt-1 truncate">
              Level {Math.floor(xp / 100) + 1} Candidate
            </div>
          </RetroCardContent>
        </RetroCard>

        {/* Day Streak */}
        <RetroCard className="bg-orange-50 dark:bg-orange-950/20 border-orange-500 [[data-ui-theme=minimal]_&]:bg-card [[data-ui-theme=minimal]_&]:border-border min-w-0">
          <RetroCardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between pb-1.5 sm:pb-2 space-y-0">
            <span className="text-[11px] sm:text-xs font-black uppercase text-orange-800 dark:text-orange-400 [[data-ui-theme=minimal]_&]:text-muted-foreground truncate">
              Streak
            </span>
            <Flame className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500 fill-orange-500 shrink-0" />
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-orange-950 dark:text-orange-100 [[data-ui-theme=minimal]_&]:text-foreground">
              {streak} <span className="text-base sm:text-xl font-bold">Days</span>
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-orange-700 dark:text-orange-400 [[data-ui-theme=minimal]_&]:text-muted-foreground mt-1 truncate">
              {streak > 0 ? "Active today" : "Start today!"}
            </div>
          </RetroCardContent>
        </RetroCard>

        {/* Completed Topics */}
        <RetroCard className="bg-green-50 dark:bg-green-950/20 border-green-500 [[data-ui-theme=minimal]_&]:bg-card [[data-ui-theme=minimal]_&]:border-border min-w-0">
          <RetroCardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between pb-1.5 sm:pb-2 space-y-0">
            <span className="text-[11px] sm:text-xs font-black uppercase text-green-800 dark:text-green-400 [[data-ui-theme=minimal]_&]:text-muted-foreground truncate">
              Completed
            </span>
            <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500 shrink-0" />
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-green-950 dark:text-green-100 [[data-ui-theme=minimal]_&]:text-foreground">
              {completedTopics.length}
              <span className="text-xs sm:text-base font-bold text-muted-foreground ml-1">
                /{totalCurriculumTopics}
              </span>
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-green-700 dark:text-green-400 [[data-ui-theme=minimal]_&]:text-muted-foreground mt-1 truncate">
              {completionPercentage}% covered
            </div>
          </RetroCardContent>
        </RetroCard>

        {/* Spaced Review Due */}
        <RetroCard className="bg-purple-50 dark:bg-purple-950/20 border-purple-500 [[data-ui-theme=minimal]_&]:bg-card [[data-ui-theme=minimal]_&]:border-border min-w-0">
          <RetroCardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between pb-1.5 sm:pb-2 space-y-0">
            <span className="text-[11px] sm:text-xs font-black uppercase text-purple-800 dark:text-purple-400 [[data-ui-theme=minimal]_&]:text-muted-foreground truncate">
              Due Today
            </span>
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-purple-950 dark:text-purple-100 [[data-ui-theme=minimal]_&]:text-foreground">
              {dueReviewsCount}{" "}
              <span className="text-xs sm:text-base font-bold text-muted-foreground">Topics</span>
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-purple-700 dark:text-purple-400 [[data-ui-theme=minimal]_&]:text-primary mt-1 truncate">
              <Link href="/practice/review" className="underline font-bold">
                Review ({Object.keys(reviewQueue || {}).length} tracked)
              </Link>
            </div>
          </RetroCardContent>
        </RetroCard>
      </div>

      {/* Secondary Metric Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-4 bg-card border-2 border-border rounded-2xl retro-shadow-sm font-bold text-center">
        <div className="p-1">
          <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Mastered</div>
          <div className="text-xl sm:text-2xl font-black text-primary mt-0.5">{masteredCount}</div>
        </div>
        <div className="p-1">
          <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Quiz Accuracy</div>
          <div className="text-xl sm:text-2xl font-black mt-0.5">
            {totalQuizQuestions > 0 ? `${accuracyRate}%` : "—"}
          </div>
        </div>
        <div className="p-1">
          <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Bookmarks</div>
          <div className="text-xl sm:text-2xl font-black mt-0.5">{bookmarks.length}</div>
        </div>
        <div className="p-1">
          <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Study Time</div>
          <div className="text-xl sm:text-2xl font-black mt-0.5">{studyTimeDisplay}</div>
        </div>
      </div>

      {/* Mobile-First Segmented Navigation Tabs (Zero horizontal clipping on 360px phones) */}
      <div
        role="tablist"
        aria-label="Dashboard sections"
        className="grid grid-cols-2 sm:inline-flex gap-1.5 p-1.5 rounded-2xl bg-muted border border-border w-full sm:w-auto"
      >
        {[
          { id: "overview", label: "Overview" },
          { id: "bookmarks", label: `Bookmarks (${bookmarks.length})` },
          { id: "notes", label: `Notes (${Object.keys(notes).length})` },
          { id: "history", label: `History (${quizAttempts.length + mockSessions.length})` },
        ].map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id as "overview" | "bookmarks" | "notes" | "history")}
              className={`px-3 sm:px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer min-h-[40px] ${
                isActive
                  ? "bg-card text-foreground shadow-sm border border-border"
                  : "text-muted-foreground hover:text-foreground border border-transparent"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6 md:space-y-8">
          {/* 28-Day Study Heatmap */}
          <RetroCard>
            <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
              <RetroCardTitle className="text-base sm:text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary shrink-0" /> 28-Day Activity Consistency
              </RetroCardTitle>
            </RetroCardHeader>
            <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-3">
              <div className="grid grid-cols-7 sm:grid-cols-14 lg:grid-cols-28 gap-1.5">
                {days.map((day, idx) => {
                  let bg = "bg-muted/70"
                  if (day.completed >= 3) bg = "bg-emerald-600"
                  else if (day.completed >= 1) bg = "bg-emerald-400"
                  else if (day.seconds > 0) bg = "bg-emerald-200 dark:bg-emerald-900/60"

                  return (
                    <div
                      key={idx}
                      title={`${day.date}: ${day.completed} topics completed`}
                      className={`h-7 sm:h-6 rounded-md border border-border/40 transition-transform hover:scale-105 ${bg}`}
                    />
                  )
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-muted-foreground font-semibold pt-1">
                <span>28 days ago</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="w-3 h-3 bg-muted border border-border/40 rounded" />
                  <div className="w-3 h-3 bg-emerald-200 dark:bg-emerald-900/60 border border-border/40 rounded" />
                  <div className="w-3 h-3 bg-emerald-400 border border-border/40 rounded" />
                  <div className="w-3 h-3 bg-emerald-600 border border-border/40 rounded" />
                  <span>More</span>
                </div>
                <span>Today</span>
              </div>
            </RetroCardContent>
          </RetroCard>

          {/* Practice Modes Quick Launch */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Link href="/practice/quiz" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader className="p-5 sm:p-6 pb-3">
                  <RetroBadge variant="secondary" className="text-xs mb-2 w-fit">
                    Assessment
                  </RetroBadge>
                  <RetroCardTitle className="text-lg sm:text-xl">Quiz Mode</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent className="p-5 sm:p-6 pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                    Fast multiple-choice assessments and certification exams with progress charts.
                  </p>
                  <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline">
                    Start Quiz <ArrowRight size={14} />
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>

            <Link href="/practice/review" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader className="p-5 sm:p-6 pb-3">
                  <RetroBadge variant="default" className="text-xs mb-2 w-fit">
                    SM-2 Engine
                  </RetroBadge>
                  <RetroCardTitle className="text-lg sm:text-xl">Spaced Review</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent className="p-5 sm:p-6 pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                    Review fragile memories scheduled right before your forgetting curve drops.
                  </p>
                  <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline">
                    Review {dueReviewsCount} Due <ArrowRight size={14} />
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>

            <Link href="/practice/mock" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader className="p-5 sm:p-6 pb-3">
                  <RetroBadge variant="accent" className="text-xs mb-2 w-fit">
                    Simulated Screen
                  </RetroBadge>
                  <RetroCardTitle className="text-lg sm:text-xl">Mock Interview</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent className="p-5 sm:p-6 pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                    15-minute timed interview simulation with comprehensive AI rubric scoring.
                  </p>
                  <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline">
                    Launch Room <ArrowRight size={14} />
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>
          </div>

          {/* Badges Section */}
          <RetroCard>
            <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
              <RetroCardTitle className="text-base sm:text-lg flex items-center gap-2">
                <Award className="text-primary w-5 h-5 shrink-0" /> Career Badges &amp; Achievements
              </RetroCardTitle>
            </RetroCardHeader>
            <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { name: "First Step", desc: "Completed your first topic" },
                  { name: "Topic Explorer", desc: "Completed 10 topics" },
                  { name: "Knowledge Seeker", desc: "Completed 50 topics" },
                  { name: "Century Club", desc: "Completed 100 topics" },
                  { name: "3-Day Streak", desc: "Consistent learning for 3 days" },
                  { name: "7-Day Habit", desc: "A full week of interview prep" },
                  { name: "Monthly Master", desc: "30-day streak achieved" },
                ].map((b, i) => {
                  const unlocked = unlockedBadges.includes(b.name)
                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border-2 font-bold flex items-center gap-3 transition-all min-w-0 ${
                        unlocked
                          ? "bg-accent/60 border-primary/40 text-foreground retro-shadow-sm"
                          : "bg-muted/40 border-border/50 text-muted-foreground opacity-70"
                      }`}
                    >
                      <Award
                        className={`h-4 w-4 shrink-0 ${
                          unlocked ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-black truncate">{b.name}</div>
                        <div className="text-[11px] font-normal truncate">{b.desc}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </RetroCardContent>
          </RetroCard>
        </div>
      )}

      {/* Tab: Bookmarks */}
      {activeTab === "bookmarks" && (
        <RetroCard>
          <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
            <RetroCardTitle className="text-base sm:text-lg flex items-center gap-2">
              <Bookmark className="text-yellow-500 w-5 h-5 shrink-0" /> Saved Bookmarks
            </RetroCardTitle>
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            {bookmarks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {bookmarks.map((bm, i) => (
                  <Link
                    key={i}
                    href={`/learn/${bm.techId}/${bm.topicId}`}
                    className="p-4 bg-muted/40 hover:bg-accent/20 border-2 border-border rounded-xl transition-all retro-shadow-sm flex items-center justify-between gap-3 min-w-0"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] px-2 py-0.5 rounded border border-border bg-card font-bold text-muted-foreground">
                        {bm.techId.toUpperCase()}
                      </span>
                      <h4 className="font-bold text-sm sm:text-base mt-2 break-words">
                        {bm.title}
                      </h4>
                      <div className="text-xs text-muted-foreground mt-1 truncate">
                        Collection: {bm.collection}
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-muted-foreground shrink-0" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-sm text-muted-foreground font-medium max-w-md mx-auto">
                  No bookmarks saved yet. Tap &ldquo;Bookmark&rdquo; on any topic lesson to save it here for quick revision.
                </p>
                <Link href="/#explore">
                  <RetroButton size="sm">Explore Topics</RetroButton>
                </Link>
              </div>
            )}
          </RetroCardContent>
        </RetroCard>
      )}

      {/* Tab: Notes */}
      {activeTab === "notes" && (
        <RetroCard>
          <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
            <RetroCardTitle className="text-base sm:text-lg flex items-center gap-2">
              <FileEdit className="text-primary w-5 h-5 shrink-0" /> Personal Study Notes
            </RetroCardTitle>
          </RetroCardHeader>
          <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
            {Object.keys(notes).length > 0 ? (
              <div className="space-y-3">
                {Object.values(notes).map((note, i) => (
                  <div
                    key={i}
                    className="p-4 bg-card border-2 border-border rounded-xl retro-shadow-sm space-y-2 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                      <Link
                        href={`/learn/${note.techId}/${note.topicId}`}
                        className="font-bold text-sm sm:text-base text-primary hover:underline break-words min-w-0"
                      >
                        {note.topicId} ({note.techId})
                      </Link>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {new Date(note.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium whitespace-pre-wrap break-words text-muted-foreground leading-relaxed">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-sm text-muted-foreground font-medium max-w-md mx-auto">
                  No personal notes taken yet. Use &ldquo;Notes&rdquo; on any topic page to save mental models and edge cases.
                </p>
                <Link href="/#explore">
                  <RetroButton size="sm">Explore Topics</RetroButton>
                </Link>
              </div>
            )}
          </RetroCardContent>
        </RetroCard>
      )}

      {/* Tab: Practice History */}
      {activeTab === "history" && (
        <div className="space-y-6">
          {/* Quizzes */}
          <RetroCard>
            <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
              <RetroCardTitle className="text-base sm:text-lg">Quiz History</RetroCardTitle>
            </RetroCardHeader>
            <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
              {quizAttempts.length > 0 ? (
                <ul className="space-y-2.5">
                  {[...quizAttempts].reverse().map((q) => {
                    const pct = Math.round((q.score / q.totalQuestions) * 100)
                    return (
                      <li
                        key={q.id}
                        className="p-3 sm:p-3.5 bg-muted/50 rounded-xl border border-border flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs sm:text-sm font-bold min-w-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="break-words">
                              {q.quizTitle || `Quiz: ${q.techId || "All Technologies"}`}
                            </span>
                            {q.stoppedDueToTabChange && (
                              <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-destructive/15 text-destructive font-bold">
                                <ShieldAlert size={10} /> Stopped
                              </span>
                            )}
                          </div>
                          <span className="block text-[11px] font-medium text-muted-foreground mt-0.5">
                            {new Date(q.date).toLocaleString()}
                          </span>
                        </div>
                        <div className="shrink-0 sm:text-right">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold ${
                              pct >= 70
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {q.score}/{q.totalQuestions} ({pct}%)
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <p className="text-sm text-muted-foreground font-medium">
                    No quizzes completed yet. Launch Quiz Mode to test your skills!
                  </p>
                  <Link href="/practice/quiz">
                    <RetroButton size="sm">Start Quiz</RetroButton>
                  </Link>
                </div>
              )}
            </RetroCardContent>
          </RetroCard>

          {/* Mock Interviews */}
          <RetroCard>
            <RetroCardHeader className="p-4 sm:p-6 pb-3 sm:pb-4">
              <RetroCardTitle className="text-base sm:text-lg">Mock Interview Sessions</RetroCardTitle>
            </RetroCardHeader>
            <RetroCardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
              {mockSessions.length > 0 ? (
                <ul className="space-y-2.5">
                  {[...mockSessions].reverse().map((m) => (
                    <li
                      key={m.id}
                      className="p-3 sm:p-3.5 bg-muted/50 rounded-xl border border-border flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs sm:text-sm font-bold min-w-0"
                    >
                      <div className="min-w-0">
                        <span className="break-words">{m.topic}</span>
                        <span className="block text-[11px] font-medium text-muted-foreground mt-0.5">
                          {new Date(m.date).toLocaleString()}
                        </span>
                      </div>
                      <div className="shrink-0">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                          {m.score}% Score
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <p className="text-sm text-muted-foreground font-medium">
                    No mock interviews conducted yet. Try a 15-minute simulated screen!
                  </p>
                  <Link href="/practice/mock">
                    <RetroButton size="sm">Mock Room</RetroButton>
                  </Link>
                </div>
              )}
            </RetroCardContent>
          </RetroCard>
        </div>
      )}
    </div>
  )
}
