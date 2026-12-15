"use client"

import { Download } from "lucide-react"
import { triggerInstallPrompt } from "@/lib/pwa"

export function InstallAppButton() {
  return (
    <button
      type="button"
      onClick={triggerInstallPrompt}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors cursor-pointer"
    >
      <Download className="w-3.5 h-3.5 text-primary" />
      <span>Install App</span>
    </button>
  )
}
