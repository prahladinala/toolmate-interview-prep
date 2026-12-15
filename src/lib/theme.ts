export type UiTheme = "retro" | "minimal"
export type ColorMode = "light" | "dark"

export interface ThemePreferences {
  uiTheme: UiTheme
  colorMode: ColorMode
}

export const THEME_STORAGE_KEY = "toolmate-theme-settings"

export const DEFAULT_THEME_PREFERENCES: ThemePreferences = {
  uiTheme: "minimal",
  colorMode: "light",
}

export function parseThemePreferences(raw: string | null): ThemePreferences {
  if (!raw) return DEFAULT_THEME_PREFERENCES
  try {
    const parsed = JSON.parse(raw)
    const uiTheme: UiTheme =
      parsed?.uiTheme === "minimal" || parsed?.uiTheme === "retro"
        ? parsed.uiTheme
        : DEFAULT_THEME_PREFERENCES.uiTheme
    const colorMode: ColorMode =
      parsed?.colorMode === "dark" || parsed?.colorMode === "light"
        ? parsed.colorMode
        : DEFAULT_THEME_PREFERENCES.colorMode
    return { uiTheme, colorMode }
  } catch {
    return DEFAULT_THEME_PREFERENCES
  }
}

export function applyThemeToDocument(prefs: ThemePreferences): void {
  if (typeof document === "undefined") return
  const root = document.documentElement
  root.setAttribute("data-ui-theme", prefs.uiTheme)
  if (prefs.colorMode === "dark") {
    root.classList.add("dark")
  } else {
    root.classList.remove("dark")
  }
}
