"use client"

import React, { useEffect, useState, useCallback } from "react"
import {
  INSTALL_DISMISSED_KEY,
  OPEN_INSTALL_PROMPT_EVENT,
  PROMPT_READY_EVENT,
  BeforeInstallPromptEvent,
  initGlobalPwaCapture,
  getCapturedInstallPrompt,
  clearCapturedInstallPrompt,
  detectIosSafari,
} from "@/lib/pwa"
import { RetroButton } from "@/components/retro/retro-button"
import { Download, Share, PlusSquare, X, CheckCircle2, Smartphone } from "lucide-react"

const PWA_INSTALLED_KEY = "toolmate-pwa-installed"

// Start capturing beforeinstallprompt immediately on client module evaluation
if (typeof window !== "undefined") {
  initGlobalPwaCapture()
}

export function InstallAppPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isIos, setIsIos] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)
  const [isInstalling, setIsInstalling] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    initGlobalPwaCapture()

    const standaloneMatch =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true

    const alreadyInstalled = window.localStorage.getItem(PWA_INSTALLED_KEY) === "true"

    if (standaloneMatch) {
      setIsStandalone(true)
      try {
        window.localStorage.setItem(PWA_INSTALLED_KEY, "true")
      } catch {
        // Ignore storage errors
      }
      return
    }

    const ios = detectIosSafari(window.navigator.userAgent)
    setIsIos(ios)

    const existingPrompt = getCapturedInstallPrompt()
    if (existingPrompt) {
      setDeferredPrompt(existingPrompt)
    }

    const dismissedThisSession =
      window.sessionStorage.getItem(INSTALL_DISMISSED_KEY) === "true"

    // Show centered popup while using on web without installation
    let autoShowTimer: ReturnType<typeof setTimeout> | null = null
    if (!dismissedThisSession && !alreadyInstalled) {
      autoShowTimer = setTimeout(() => {
        setDeferredPrompt(getCapturedInstallPrompt())
        setIsVisible(true)
      }, 3500)
    }

    const handlePromptReady = () => {
      const prompt = getCapturedInstallPrompt()
      setDeferredPrompt(prompt)
      const dismissed =
        window.sessionStorage.getItem(INSTALL_DISMISSED_KEY) === "true"
      if (prompt && !dismissed) {
        setIsVisible(true)
      }
    }

    const handleManualTrigger = () => {
      setDeferredPrompt(getCapturedInstallPrompt())
      setStatusMessage(null)
      setIsVisible(true)
    }

    const handleAppInstalled = () => {
      setIsVisible(false)
      setDeferredPrompt(null)
      setIsStandalone(true)
      try {
        window.localStorage.setItem(PWA_INSTALLED_KEY, "true")
      } catch {
        // Ignore storage errors
      }
    }

    window.addEventListener(PROMPT_READY_EVENT, handlePromptReady)
    window.addEventListener(OPEN_INSTALL_PROMPT_EVENT, handleManualTrigger)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      if (autoShowTimer) clearTimeout(autoShowTimer)
      window.removeEventListener(PROMPT_READY_EVENT, handlePromptReady)
      window.removeEventListener(OPEN_INSTALL_PROMPT_EVENT, handleManualTrigger)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  const handleDismiss = useCallback(() => {
    setIsVisible(false)
    setStatusMessage(null)
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(INSTALL_DISMISSED_KEY, "true")
      } catch {
        // Ignore storage errors
      }
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    if (!isVisible) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismiss()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isVisible, handleDismiss])

  const handleInstallClick = useCallback(async () => {
    const prompt = deferredPrompt || getCapturedInstallPrompt()
    if (!prompt) {
      setStatusMessage(
        "Browser native prompt isn't ready yet — tap your browser's address bar install icon or ⋮ menu → Install."
      )
      return
    }

    setIsInstalling(true)
    setStatusMessage(null)
    try {
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome === "accepted") {
        clearCapturedInstallPrompt()
        setDeferredPrompt(null)
        setIsVisible(false)
      }
    } catch {
      setStatusMessage("Unable to open OS install dialog. Try your browser's install icon.")
    } finally {
      setIsInstalling(false)
    }
  }, [deferredPrompt])

  if (isStandalone || !isVisible) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-title"
      onClick={handleDismiss}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border-2 border-border bg-card text-card-foreground p-6 retro-shadow shadow-2xl animate-in zoom-in-95 duration-200 relative space-y-5"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close install popup"
          className="absolute top-4 right-4 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Centered App Header */}
        <div className="flex flex-col items-center text-center space-y-3 pt-1">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 text-white flex flex-col items-center justify-center shadow-md font-bold leading-none">
            <span className="text-xl tracking-tight">TM</span>
            <span className="text-[9px] tracking-widest opacity-90 mt-1">PREP</span>
          </div>

          <div className="space-y-1">
            <h2 id="install-app-title" className="text-xl font-black text-foreground">
              Install ToolMate Prep
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Use it like a native mobile &amp; desktop app without browser clutter.
            </p>
          </div>
        </div>

        {/* Key Benefits */}
        <ul className="space-y-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-2xl p-3.5">
          <li className="flex items-center gap-2 font-medium text-foreground/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>One-tap launch from your Home Screen</span>
          </li>
          <li className="flex items-center gap-2 font-medium text-foreground/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Distraction-free fullscreen quiz &amp; study mode</span>
          </li>
          <li className="flex items-center gap-2 font-medium text-foreground/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Instant load with saved local progress</span>
          </li>
        </ul>

        {/* Actions */}
        {isIos && !deferredPrompt ? (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-accent/50 border border-primary/25 text-xs text-foreground space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <Share className="w-4 h-4 text-primary shrink-0" />
                <span>1. Tap Safari&apos;s Share icon</span>
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <PlusSquare className="w-4 h-4 text-primary shrink-0" />
                <span>2. Select &ldquo;Add to Home Screen&rdquo;</span>
              </div>
            </div>
            <RetroButton
              size="lg"
              variant="outline"
              onClick={handleDismiss}
              className="w-full"
            >
              Continue on Web
            </RetroButton>
          </div>
        ) : (
          <div className="space-y-2.5">
            <RetroButton
              size="lg"
              onClick={handleInstallClick}
              disabled={isInstalling}
              className="w-full flex items-center justify-center gap-2"
            >
              {isInstalling ? (
                <>
                  <Smartphone className="w-4 h-4" />
                  Installing...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Install App
                </>
              )}
            </RetroButton>

            <button
              type="button"
              onClick={handleDismiss}
              className="w-full py-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Continue on Web
            </button>

            {statusMessage && (
              <p className="text-[11px] text-center text-muted-foreground leading-snug pt-1">
                {statusMessage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
