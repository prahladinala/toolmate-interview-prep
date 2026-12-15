"use client"

import React, { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { TechStack } from "@/types/content"
import { useUserStore } from "@/store/useUserStore"
import {
  RetroCard,
  RetroCardContent,
  RetroCardHeader,
  RetroCardTitle,
  RetroCardDescription,
} from "@/components/retro/retro-card"
import { Search, CheckCircle2 } from "lucide-react"

type TrackGroup = "all" | "frontend" | "backend" | "architecture"

const STACK_GROUP_MAP: Record<string, Exclude<TrackGroup, "all">> = {
  javascript: "frontend",
  typescript: "frontend",
  react: "frontend",
  nextjs: "frontend",
  redux: "frontend",
  "html-css": "frontend",
  tailwindcss: "frontend",
  nodejs: "backend",
  expressjs: "backend",
  "api-fundamentals": "backend",
  "cloud-fundamentals": "backend",
  docker: "backend",
  "linux-for-developers": "backend",
  "git-github": "backend",
  "dsa-javascript": "architecture",
  "frontend-system-design": "architecture",
  "ai-terminology": "architecture",
}

const STACK_EMOJI_MAP: Record<string, string> = {
  javascript: "💛",
  react: "⚛️",
  nextjs: "▲",
  typescript: "📘",
  nodejs: "🟢",
  expressjs: "🚂",
  docker: "🐳",
  "cloud-fundamentals": "☁️",
  "dsa-javascript": "🧮",
  "frontend-system-design": "🏗️",
  "html-css": "🎨",
  tailwindcss: "🌬️",
  redux: "🟣",
  "git-github": "🔀",
  "linux-for-developers": "🐧",
  "api-fundamentals": "🔌",
  "ai-terminology": "🤖",
}

export function TechStackExplorer({ techStacks }: { techStacks: TechStack[] }) {
  const { completedTopics } = useUserStore()
  const [group, setGroup] = useState<TrackGroup>("all")
  const [filterText, setFilterText] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredStacks = useMemo(() => {
    return techStacks.filter((stack) => {
      if (group !== "all") {
        const stackGroup = STACK_GROUP_MAP[stack.id] || "frontend"
        if (stackGroup !== group) return false
      }
      if (filterText.trim()) {
        const q = filterText.toLowerCase().trim()
        return (
          stack.title.toLowerCase().includes(q) ||
          stack.description.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [techStacks, group, filterText])

  const tabs: Array<{ id: TrackGroup; label: string }> = [
    { id: "all", label: `All Paths (${techStacks.length})` },
    { id: "frontend", label: "Frontend & UI" },
    { id: "backend", label: "Backend & Cloud" },
    { id: "architecture", label: "DSA, Architecture & AI" },
  ]

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter learning tracks"
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none max-w-full"
        >
          {tabs.map((tab) => {
            const active = group === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter stacks..."
            aria-label="Filter technology stacks"
            className="w-full pl-9 pr-3 py-2 text-sm bg-card border-2 border-border rounded-full outline-none focus:border-primary font-medium"
          />
        </div>
      </div>

      {/* Filtered Stack Grid */}
      {filteredStacks.length === 0 ? (
        <div className="p-12 text-center border-2 border-border rounded-2xl bg-card space-y-3">
          <p className="font-bold text-lg">No technology tracks matched "{filterText}"</p>
          <button
            type="button"
            onClick={() => {
              setGroup("all")
              setFilterText("")
            }}
            className="text-sm font-bold text-primary hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStacks.map((stack) => {
            const allTopics = stack.categories.flatMap((cat) => cat.topics)
            const firstTopicId = allTopics[0]?.id
            const linkHref = firstTopicId
              ? `/learn/${stack.id}/${firstTopicId}`
              : `/learn/${stack.id}`
            const completedInStack = mounted
              ? allTopics.filter((t) => completedTopics.includes(t.id)).length
              : 0

            return (
              <Link key={stack.id} href={linkHref} className="block group">
                <RetroCard className="h-full transition-transform group-hover:-translate-y-2 group-hover:-translate-x-2 group-active:translate-y-0 group-active:translate-x-0 [[data-ui-theme=minimal]_&]:group-hover:-translate-y-1 [[data-ui-theme=minimal]_&]:group-hover:translate-x-0 flex flex-col justify-between">
                  <RetroCardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl border-2 border-border bg-primary/15 flex items-center justify-center text-xl">
                        {STACK_EMOJI_MAP[stack.id] || "💻"}
                      </div>
                      {completedInStack > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          {completedInStack}/{allTopics.length}
                        </span>
                      )}
                    </div>
                    <RetroCardTitle>{stack.title}</RetroCardTitle>
                    <RetroCardDescription>{stack.description}</RetroCardDescription>
                  </RetroCardHeader>
                  <RetroCardContent>
                    <div className="flex items-center justify-between text-sm font-bold pt-2 border-t border-border/40">
                      <span className="text-muted-foreground">{allTopics.length} Topics</span>
                      <span className="text-primary group-hover:underline">Explore →</span>
                    </div>
                  </RetroCardContent>
                </RetroCard>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
