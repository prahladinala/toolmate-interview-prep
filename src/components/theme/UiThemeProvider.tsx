"use client"

import React, { createContext, useContext, useEffect, useLayoutEffect, useState, useCallback } from "react"
import {
  UiTheme,
  ColorMode,
  ThemePreferences,
  THEME_STORAGE_KEY,
  DEFAULT_THEME_PREFERENCES,
  parseThemePreferences,
  applyThemeToDocument,
} from "@/lib/theme"

interface UiThemeContextValue extends ThemePreferences {
  mounted: boolean
  setUiTheme: (theme: UiTheme) => void
  setColorMode: (mode: ColorMode) => void
  setThemePreferences: (prefs: ThemePreferences) => void
  toggleColorMode: () => void
}

const UiThemeContext = createContext<UiThemeContextValue>({
  ...DEFAULT_THEME_PREFERENCES,
  mounted: false,
  setUiTheme: () => {},
  setColorMode: () => {},
  setThemePreferences: () => {},
  toggleColorMode: () => {},
})

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

export function UiThemeProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<ThemePreferences>(DEFAULT_THEME_PREFERENCES)
  const [mounted, setMounted] = useState(false)

  useIsomorphicLayoutEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(THEME_STORAGE_KEY)
        : null
    const initial = parseThemePreferences(stored)
    setPrefs(initial)
    applyThemeToDocument(initial)
    setMounted(true)
  }, [])

  const updatePrefs = useCallback((next: ThemePreferences) => {
    setPrefs(next)
    applyThemeToDocument(next)
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota / private mode errors
      }
    }
  }, [])

  const setUiTheme = useCallback(
    (uiTheme: UiTheme) => {
      updatePrefs({ ...prefs, uiTheme })
    },
    [prefs, updatePrefs]
  )

  const setColorMode = useCallback(
    (colorMode: ColorMode) => {
      updatePrefs({ ...prefs, colorMode })
    },
    [prefs, updatePrefs]
  )

  const toggleColorMode = useCallback(() => {
    updatePrefs({
      ...prefs,
      colorMode: prefs.colorMode === "dark" ? "light" : "dark",
    })
  }, [prefs, updatePrefs])

  return (
    <UiThemeContext.Provider
      value={{
        ...prefs,
        mounted,
        setUiTheme,
        setColorMode,
        setThemePreferences: updatePrefs,
        toggleColorMode,
      }}
    >
      {children}
    </UiThemeContext.Provider>
  )
}

export function useUiTheme() {
  return useContext(UiThemeContext)
}
