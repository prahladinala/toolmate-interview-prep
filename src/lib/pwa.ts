export const INSTALL_DISMISSED_KEY = "toolmate-pwa-dismissed-at"
export const INSTALL_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000 // 7 days
export const OPEN_INSTALL_PROMPT_EVENT = "toolmate:open-install-prompt"
export const PROMPT_READY_EVENT = "toolmate:pwa-prompt-ready"

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

let capturedInstallPrompt: BeforeInstallPromptEvent | null = null
let pwaListenersInitialized = false

export function initGlobalPwaCapture(): void {
  if (typeof window === "undefined" || pwaListenersInitialized) return
  pwaListenersInitialized = true

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {})
  }

  window.addEventListener("beforeinstallprompt", (e: Event) => {
    e.preventDefault()
    capturedInstallPrompt = e as BeforeInstallPromptEvent
    window.dispatchEvent(new CustomEvent(PROMPT_READY_EVENT))
  })

  window.addEventListener("appinstalled", () => {
    capturedInstallPrompt = null
    window.dispatchEvent(new CustomEvent(PROMPT_READY_EVENT))
  })
}

export function getCapturedInstallPrompt(): BeforeInstallPromptEvent | null {
  return capturedInstallPrompt
}

export function clearCapturedInstallPrompt(): void {
  capturedInstallPrompt = null
}

export function shouldShowInstallPrompt(
  dismissedAtRaw: string | null,
  nowMs: number = Date.now()
): boolean {
  if (!dismissedAtRaw) return true
  const timestamp = Number(dismissedAtRaw)
  if (!Number.isFinite(timestamp) || timestamp <= 0) return true
  return nowMs - timestamp >= INSTALL_COOLDOWN_MS
}

export function detectIosSafari(userAgent: string): boolean {
  if (!userAgent) return false
  const isIos = /iPad|iPhone|iPod/i.test(userAgent)
  const isSafari =
    /Safari/i.test(userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(userAgent)
  return isIos && isSafari
}

export async function triggerOneClickInstall(): Promise<
  "prompted" | "accepted" | "dismissed" | "unavailable"
> {
  if (capturedInstallPrompt) {
    try {
      await capturedInstallPrompt.prompt()
      const choice = await capturedInstallPrompt.userChoice
      if (choice.outcome === "accepted") {
        capturedInstallPrompt = null
        return "accepted"
      }
      return "dismissed"
    } catch {
      return "unavailable"
    }
  }
  return "unavailable"
}

export function triggerInstallPrompt(): void {
  if (typeof window === "undefined") return
  if (capturedInstallPrompt) {
    void triggerOneClickInstall()
    return
  }
  window.dispatchEvent(new CustomEvent(OPEN_INSTALL_PROMPT_EVENT))
}
