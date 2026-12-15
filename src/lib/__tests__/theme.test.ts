import { describe, it, expect } from "vitest"
import {
  DEFAULT_THEME_PREFERENCES,
  parseThemePreferences,
} from "@/lib/theme"

describe("Theme Preferences Parsing", () => {
  it("falls back to default minimal light theme when storage is empty or invalid", () => {
    expect(DEFAULT_THEME_PREFERENCES).toEqual({ uiTheme: "minimal", colorMode: "light" })
    expect(parseThemePreferences(null)).toEqual(DEFAULT_THEME_PREFERENCES)
    expect(parseThemePreferences("")).toEqual(DEFAULT_THEME_PREFERENCES)
    expect(parseThemePreferences("{invalid json")).toEqual(DEFAULT_THEME_PREFERENCES)
  })

  it("parses valid minimal light and minimal dark preferences", () => {
    expect(
      parseThemePreferences(JSON.stringify({ uiTheme: "minimal", colorMode: "light" }))
    ).toEqual({ uiTheme: "minimal", colorMode: "light" })

    expect(
      parseThemePreferences(JSON.stringify({ uiTheme: "minimal", colorMode: "dark" }))
    ).toEqual({ uiTheme: "minimal", colorMode: "dark" })
  })

  it("sanitizes unknown uiTheme or colorMode values", () => {
    expect(
      parseThemePreferences(JSON.stringify({ uiTheme: "neon", colorMode: "dark" }))
    ).toEqual({ uiTheme: "minimal", colorMode: "dark" })

    expect(
      parseThemePreferences(JSON.stringify({ uiTheme: "retro", colorMode: "sepia" }))
    ).toEqual({ uiTheme: "retro", colorMode: "light" })
  })
})
