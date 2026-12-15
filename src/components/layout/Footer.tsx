import Link from "next/link"
import { InstallAppButton } from "@/components/pwa/InstallAppButton"

export function Footer() {
  return (
    <footer className="no-print hidden md:block border-t border-border bg-card/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-2">
            <div className="text-base font-bold tracking-tight flex items-center gap-1.5">
              ToolMate <span className="text-primary">Interview Prep</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
              Interactive interview preparation, spaced repetition (SM-2), proctored certification exams, live coding sandbox, and on-device AI evaluation — 100% private in your browser.
            </p>
            <InstallAppButton />
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="font-bold text-foreground">Practice &amp; Exams</div>
            <ul className="space-y-1.5 text-muted-foreground">
              <li>
                <Link href="/practice/quiz" className="hover:text-foreground transition-colors">
                  Quiz Hub
                </Link>
              </li>
              <li>
                <Link href="/practice/quiz/jutro" className="hover:text-foreground transition-colors">
                  Guidewire Jutro Exam (117Q)
                </Link>
              </li>
              <li>
                <Link href="/practice/mock" className="hover:text-foreground transition-colors">
                  Mock Interview Room
                </Link>
              </li>
              <li>
                <Link href="/practice/review" className="hover:text-foreground transition-colors">
                  Spaced Repetition Review
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="font-bold text-foreground">Workspace Tools</div>
            <ul className="space-y-1.5 text-muted-foreground">
              <li>
                <Link href="/#explore" className="hover:text-foreground transition-colors">
                  Curriculum (17 Stacks)
                </Link>
              </li>
              <li>
                <Link href="/practice/playground" className="hover:text-foreground transition-colors">
                  Code Playground
                </Link>
              </li>
              <li>
                <Link href="/practice/whiteboard" className="hover:text-foreground transition-colors">
                  Design Whiteboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Analytics &amp; Backup
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ToolMate Interview Prep. Local-first &amp; free.</p>
          <a
            href="https://resume.toolmate.co.in"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary font-medium transition-colors"
          >
            Try ToolMate ATS Resume Builder →
          </a>
        </div>
      </div>
    </footer>
  )
}
