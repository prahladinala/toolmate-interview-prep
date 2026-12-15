import dynamic from "next/dynamic"
import { RetroBadge } from "@/components/retro/retro-badge"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const CodePlayground = dynamic(
  () => import("@/components/playground/CodePlayground").then((m) => m.CodePlayground),
  {
    loading: () => (
      <div className="h-[520px] w-full rounded-xl border-2 border-border bg-muted/30 animate-pulse" />
    ),
  }
)

export default function PlaygroundPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
      {/* Top Breadcrumb & Title */}
      <div className="space-y-2">
        <Link
          href="/dashboard"
          className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 w-fit"
        >
          <ArrowLeft size={13} /> Back to Dashboard
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-2 mb-1">
              <RetroBadge variant="accent" className="text-xs">
                In-Browser Sandbox
              </RetroBadge>
              <RetroBadge variant="outline" className="text-xs">
                Zero Setup • Instant Execution
              </RetroBadge>
            </div>
            <h1 className="text-3xl md:text-4xl font-black">Interactive Code Playground</h1>
          </div>
        </div>
      </div>

      {/* Main Interactive Playground Component */}
      <CodePlayground />
    </div>
  )
}
