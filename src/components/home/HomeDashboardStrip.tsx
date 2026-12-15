"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useUserStore } from "@/store/useUserStore"
import { isItemDue } from "@/lib/spacedRepetition"
import { Flame, Clock, CheckCircle2, ArrowRight, Trophy } from "lucide-react"

export function HomeDashboardStrip() {
  const { completedTopics, streak, xp, reviewQueue, quizAttempts } = useUserStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const todayStr = new Date().toISOString().split("T")[0]
  const dueReviewsCount = Object.values(reviewQueue || {}).filter((item) =>
    isItemDue(item.dueDate, todayStr)
  ).length

  const hasActivity =
    completedTopics.length > 0 ||
    dueReviewsCount > 0 ||
    quizAttempts.length > 0 ||
    xp > 0

  if (!hasActivity) return null

  return (
    <section
      aria-label="Resume your preparation"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8"
    >
      <div className="rounded-2xl border-2 border-border bg-card p-4 sm:px-6 retro-shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 md:gap-5 text-sm">
          <span className="font-black text-foreground flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-primary" />
            Welcome back
          </span>

          <span className="text-muted-foreground font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span>
              <strong className="text-foreground">{completedTopics.length}</strong> topics completed
            </span>
          </span>

          {streak > 0 && (
            <span className="text-muted-foreground font-semibold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>
                <strong className="text-foreground">{streak}</strong> day streak
              </span>
            </span>
          )}

          {dueReviewsCount > 0 && (
            <span className="text-primary font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{dueReviewsCount} reviews due today</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dueReviewsCount > 0 && (
            <Link
              href="/practice/review"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors"
            >
              Start Review ({dueReviewsCount}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-muted/60 hover:bg-muted text-foreground text-xs font-bold transition-colors"
          >
            Open Analytics →
          </Link>
        </div>
      </div>
    </section>
  )
}
