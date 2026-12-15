import { describe, it, expect } from "vitest"
import {
  INSTALL_COOLDOWN_MS,
  detectIosSafari,
  shouldShowInstallPrompt,
} from "@/lib/pwa"

describe("PWA Install Prompt Helpers", () => {
  it("shows prompt when never dismissed or invalid timestamp stored", () => {
    expect(shouldShowInstallPrompt(null, 1_000_000)).toBe(true)
    expect(shouldShowInstallPrompt("", 1_000_000)).toBe(true)
    expect(shouldShowInstallPrompt("invalid", 1_000_000)).toBe(true)
  })

  it("hides prompt within the 7-day cooldown and shows again once expired", () => {
    const now = 1_700_000_000_000
    const twoDaysAgo = String(now - 2 * 24 * 60 * 60 * 1000)
    const eightDaysAgo = String(now - (INSTALL_COOLDOWN_MS + 1000))

    expect(shouldShowInstallPrompt(twoDaysAgo, now)).toBe(false)
    expect(shouldShowInstallPrompt(eightDaysAgo, now)).toBe(true)
  })

  it("detects iOS Safari accurately without misidentifying Chrome or Firefox on iOS", () => {
    const iosSafariUa =
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    const iosChromeUa =
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0.0.0 Mobile/15E148 Safari/604.1"
    const androidChromeUa =
      "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"

    expect(detectIosSafari(iosSafariUa)).toBe(true)
    expect(detectIosSafari(iosChromeUa)).toBe(false)
    expect(detectIosSafari(androidChromeUa)).toBe(false)
  })
})
