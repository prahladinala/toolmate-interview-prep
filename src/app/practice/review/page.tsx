import { RetroBadge } from "@/components/retro/retro-badge"
import { SpacedReviewClient } from "@/components/practice/SpacedReviewClient"

export default function SpacedReviewPage() {
  const header = (
    <div className="space-y-2 text-center md:text-left">
      <RetroBadge variant="secondary" className="text-xs px-3 py-1">
        SuperMemo SM-2 Engine
      </RetroBadge>
      <h1 className="text-4xl md:text-5xl font-black">Spaced Repetition Review</h1>
      <p className="text-muted-foreground font-medium text-lg">
        Reinforce technical concepts right before you forget them for maximum interview retention.
      </p>
    </div>
  )

  return <SpacedReviewClient header={header} />
}
