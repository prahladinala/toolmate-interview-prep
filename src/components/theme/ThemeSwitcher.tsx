"use client"

import React, { useState, useRef, useEffect } from "react"
import { useUiTheme } from "./UiThemeProvider"
import { UiTheme, ColorMode } from "@/lib/theme"
import { Palette, Check, Sun, Moon, Sparkles } from "lucide-react"

interface StyleOption {
  id: UiTheme
  label: string
  desc: string
  dotBg: string
  dotBorder: string
  dotAccent: string
}

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "minimal",
    label: "Clean Minimal",
    desc: "Crisp & airy (ToolMate Resume style)",
    dotBg: "#ffffff",
    dotBorder: "#cbd5e1",
    dotAccent: "#a855f7",
  },
  {
    id: "retro",
    label: "Retro Classic",
    desc: "Warm cream & bold borders",
    dotBg: "#fdf8ee",
    dotBorder: "#111111",
    dotAccent: "#ff6b6b",
  },
]

export function ThemeSwitcher() {
  const { uiTheme, colorMode, mounted, setThemePreferences } = useUiTheme()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", handleOutside)
    window.addEventListener("keydown", handleEsc)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      window.removeEventListener("keydown", handleEsc)
    }
  }, [open])

  if (!mounted) {
    return (
      <div className="h-9 w-9 sm:w-24 rounded-xl border border-border bg-card animate-pulse" />
    )
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Unified Single Theme Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Appearance and theme settings"
        title="Appearance & theme settings"
        className="h-9 px-2.5 sm:px-3 flex items-center gap-1.5 rounded-xl border-2 border-border bg-card hover:bg-muted text-foreground retro-shadow-sm text-xs font-bold transition-all cursor-pointer [[data-ui-theme=minimal]_&]:rounded-full"
      >
        <Palette className="h-4 w-4 text-primary shrink-0" />
        <span className="hidden md:inline whitespace-nowrap">
          {uiTheme === "minimal" ? "Minimal" : "Retro"}
        </span>
        <span className="text-muted-foreground hidden md:inline">•</span>
        {colorMode === "dark" ? (
          <Moon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500 shrink-0" />
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Appearance settings"
          className="absolute right-0 top-12 z-50 w-72 rounded-2xl border-2 border-border bg-popover text-popover-foreground p-3 retro-shadow shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-3"
        >
          {/* Color Mode Segmented Control */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-1">
              Color Mode
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-muted border border-border/60">
              {(["light", "dark"] as ColorMode[]).map((mode) => {
                const active = colorMode === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() =>
                      setThemePreferences({ uiTheme, colorMode: mode })
                    }
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-card text-foreground shadow-sm border border-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {mode === "light" ? (
                      <Sun className="h-3.5 w-3.5 text-amber-500" />
                    ) : (
                      <Moon className="h-3.5 w-3.5 text-primary" />
                    )}
                    <span className="capitalize">{mode}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interface Style Cards */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-primary" /> Interface Style
            </div>
            <div className="space-y-1.5">
              {STYLE_OPTIONS.map((opt) => {
                const active = uiTheme === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setThemePreferences({ uiTheme: opt.id, colorMode })
                      setOpen(false)
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                      active
                        ? "bg-accent/70 text-accent-foreground border-primary/40"
                        : "hover:bg-muted text-foreground border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg border shrink-0 flex items-center justify-center"
                        style={{
                          backgroundColor: opt.dotBg,
                          borderColor: opt.dotBorder,
                        }}
                      >
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: opt.dotAccent }}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-tight truncate">
                          {opt.label}
                        </div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {opt.desc}
                        </div>
                      </div>
                    </div>
                    {active && <Check className="h-4 w-4 text-primary shrink-0" />}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
