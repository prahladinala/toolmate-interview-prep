import { RetroBadge } from "@/components/retro/retro-badge"
import { MockInterviewClient } from "@/components/practice/MockInterviewClient"

export default function MockInterviewRoomPage() {
  const introHeader = (
    <div className="space-y-2 text-center md:text-left">
      <RetroBadge variant="accent" className="text-xs px-3 py-1">
        Simulated Technical Screen
      </RetroBadge>
      <h1 className="text-4xl md:text-5xl font-black">Mock Interview Room</h1>
      <p className="text-muted-foreground font-medium text-lg">
        Practice under timed conditions. Answer 5 questions in 15 minutes and receive comprehensive AI rubric evaluations.
      </p>
    </div>
  )

  return <MockInterviewClient introHeader={introHeader} />
}
