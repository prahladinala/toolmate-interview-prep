import { DashboardClient } from "@/components/dashboard/DashboardClient"

export default function DashboardPage() {
  const headerText = (
    <div className="min-w-0">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
        Your Progress
      </h1>
      <p className="text-muted-foreground font-medium [[data-ui-theme=minimal]_&]:font-normal text-sm sm:text-base mt-1">
        Activity metrics, mastery tracking, and spaced retention schedule.
      </p>
    </div>
  )

  return <DashboardClient headerText={headerText} />
}
