"use client"

import { Printer } from "lucide-react"
import { RetroButton } from "@/components/retro/retro-button"

export function PrintButton() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print()
    }
  }

  return (
    <RetroButton
      onClick={handlePrint}
      size="sm"
      className="flex items-center gap-1.5 bg-primary text-primary-foreground font-black retro-shadow-sm"
    >
      <Printer size={15} /> Save PDF
    </RetroButton>
  )
}
