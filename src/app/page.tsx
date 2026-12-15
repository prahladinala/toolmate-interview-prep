import Link from "next/link";
import { getAllTechStacks } from "@/lib/content";
import { RetroButton } from "@/components/retro/retro-button";
import { RetroCard, RetroCardContent, RetroCardHeader, RetroCardTitle } from "@/components/retro/retro-card";
import { RetroBadge } from "@/components/retro/retro-badge";
import { HomeDashboardStrip } from "@/components/home/HomeDashboardStrip";
import { TechStackExplorer } from "@/components/home/TechStackExplorer";
import {
  CheckCircle2,
  Sparkles,
  Award,
  Code2,
  BrainCircuit,
  FileText,
  Clock,
  Network,
} from "lucide-react";

export default async function Home() {
  const techStacks = await getAllTechStacks();

  return (
    <div className="flex flex-col flex-1 min-w-0 overflow-x-clip">
      <main className="flex-1 min-w-0">
        {/* Hero Section (Mobile App Quick-Launch Feel on <768px, Crisp SaaS Layout on Desktop) */}
        <section className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-18">
          <div className="minimal-only absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] md:w-[780px] h-[380px] md:h-[520px] bg-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative z-10 grid gap-6 md:gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0 flex flex-col justify-center space-y-5 md:space-y-7 text-center lg:text-left">
              <div className="space-y-3 md:space-y-4">
                <RetroBadge
                  variant="accent"
                  className="text-xs sm:text-sm px-3.5 py-1 retro-tilt rotate-[-2deg] inline-flex items-center gap-2 [[data-ui-theme=minimal]_&]:bg-card [[data-ui-theme=minimal]_&]:text-foreground [[data-ui-theme=minimal]_&]:border-border"
                >
                  <span className="minimal-only w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="retro-only">🚀 Launch your career</span>
                  <span className="minimal-only">100% Free • Local Privacy • Zero Login</span>
                </RetroBadge>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
                  Master Technical{" "}
                  <span className="text-primary underline decoration-8 decoration-accent underline-offset-8 [[data-ui-theme=minimal]_&]:no-underline">
                    Interviews
                  </span>
                  <span className="minimal-only hidden sm:block text-foreground/90 font-semibold text-2xl md:text-3xl lg:text-4xl mt-2 tracking-tight">
                    with structured depth &amp; live practice.
                  </span>
                </h1>
                <p className="max-w-[580px] text-sm sm:text-base md:text-lg font-medium text-muted-foreground mx-auto lg:mx-0 [[data-ui-theme=minimal]_&]:font-normal leading-relaxed">
                  JavaScript, TypeScript, React, Next.js &amp; System Design with live code sandboxes, SM-2 spaced repetition, and proctored certification exams.
                </p>
              </div>
              <div className="flex flex-row gap-2.5 sm:gap-3 justify-center lg:justify-start">
                <Link href="#explore" className="flex-1 sm:flex-initial">
                  <RetroButton size="lg" className="w-full sm:w-auto px-5 sm:px-7">
                    Explore Topics
                  </RetroButton>
                </Link>
                <Link href="/practice/quiz" className="flex-1 sm:flex-initial">
                  <RetroButton
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto px-5 sm:px-7 [[data-ui-theme=minimal]_&]:bg-transparent"
                  >
                    Take a Quiz
                  </RetroButton>
                </Link>
              </div>
            </div>

            {/* Mobile App Quick-Access Tile Grid (Shown ONLY on <768px for genuine app feel) */}
            <div className="md:hidden grid grid-cols-2 gap-2.5">
              <Link
                href="/practice/quiz"
                className="p-3.5 rounded-2xl border border-border bg-card active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-accent text-primary shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Cert Quizzes</div>
                  <div className="text-[10px] text-muted-foreground truncate">Jutro, AWS, Meta</div>
                </div>
              </Link>

              <a
                href="https://resume.toolmate.co.in"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-primary/30 bg-accent/40 active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-primary text-primary-foreground shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Resume Builder</div>
                  <div className="text-[10px] text-muted-foreground truncate">Free ATS Maker</div>
                </div>
              </a>

              <Link
                href="/practice/playground"
                className="p-3.5 rounded-2xl border border-border bg-card active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-accent text-primary shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Code Runner</div>
                  <div className="text-[10px] text-muted-foreground truncate">JS/TS Sandbox</div>
                </div>
              </Link>

              <Link
                href="/practice/review"
                className="p-3.5 rounded-2xl border border-border bg-card active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-accent text-primary shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Spaced Review</div>
                  <div className="text-[10px] text-muted-foreground truncate">SM-2 Flashcards</div>
                </div>
              </Link>

              <Link
                href="/practice/mock"
                className="p-3.5 rounded-2xl border border-border bg-card active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-accent text-primary shrink-0">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Mock Room</div>
                  <div className="text-[10px] text-muted-foreground truncate">15-Min AI Screen</div>
                </div>
              </Link>

              <Link
                href="/practice/whiteboard"
                className="p-3.5 rounded-2xl border border-border bg-card active:scale-[0.98] transition-all flex items-center gap-3 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-accent text-primary shrink-0">
                  <Network className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">Whiteboard</div>
                  <div className="text-[10px] text-muted-foreground truncate">System Design</div>
                </div>
              </Link>
            </div>

            {/* Desktop/Tablet Hero Visual Card */}
            <div className="hidden md:block lg:col-span-5 min-w-0 mx-auto w-full max-w-[440px]">
              {/* Retro Classic Visual */}
              <div className="retro-only w-full aspect-square relative">
                <div className="absolute inset-0 bg-secondary border-4 border-border retro-shadow rounded-2xl rotate-3" />
                <div className="absolute inset-0 bg-card border-4 border-border retro-shadow rounded-2xl -rotate-3 flex flex-col items-center justify-center p-8 text-center">
                  <div className="text-7xl mb-5">🧑‍💻</div>
                  <div className="text-2xl font-bold mb-2">Daily Streak!</div>
                  <div className="text-primary font-black text-4xl">+100 XP</div>
                </div>
              </div>

              {/* Clean Minimal SaaS Workspace Preview */}
              <div className="minimal-only relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#a855f7]/15 via-transparent to-emerald-500/10 rounded-3xl blur-2xl pointer-events-none" />
                <div className="relative rounded-2xl border border-border bg-card p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-border pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-foreground tracking-tight">
                        Interview Prep Workspace
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-accent text-accent-foreground">
                      Ready
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        icon: Award,
                        title: "Certification Exam Engine",
                        sub: "117Q Jutro, AWS, Meta & System Design",
                        href: "/practice/quiz",
                      },
                      {
                        icon: Code2,
                        title: "In-Browser Test Runner",
                        sub: "Run JS/TS solutions with instant assertions",
                        href: "/practice/playground",
                      },
                      {
                        icon: BrainCircuit,
                        title: "On-Device Chrome AI Coach",
                        sub: "Private local explanations & grading",
                        href: "/practice/mock",
                      },
                      {
                        icon: Sparkles,
                        title: "SM-2 Spaced Repetition",
                        sub: "Smart recall queue synced to your browser",
                        href: "/practice/review",
                      },
                    ].map((row) => {
                      const Icon = row.icon
                      return (
                        <Link
                          key={row.title}
                          href={row.href}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border/70 bg-muted/40 hover:bg-muted/80 hover:border-primary/40 transition-all group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 rounded-lg bg-card border border-border shrink-0">
                              <Icon className="w-4 h-4 text-primary" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-foreground truncate">
                                {row.title}
                              </div>
                              <div className="text-[11px] text-muted-foreground truncate">
                                {row.sub}
                              </div>
                            </div>
                          </div>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="border-y-4 border-border bg-accent py-6 sm:py-8 md:py-10 [[data-ui-theme=minimal]_&]:bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
              {[
                { label: "Curated Topics", value: "1,600+" },
                { label: "Tech Stacks", value: "17" },
                { label: "On-Device AI", value: "Gemini" },
                { label: "Spaced Retention", value: "SM-2" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col space-y-0.5 sm:space-y-1">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground">{stat.value}</span>
                  <span className="font-semibold text-xs sm:text-sm md:text-base text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Returning User Resume Strip */}
        <HomeDashboardStrip />

        {/* Practice Modes Showcase (Desktop & Tablet — mobile already has Quick-Access App Grid above) */}
        <section className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">Focused Practice Modes</h2>
              <p className="text-sm md:text-base text-muted-foreground mt-1">
                Go beyond passive reading — test recall under real interview constraints.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/practice/quiz" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-2 [[data-ui-theme=minimal]_&]:group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader>
                  <RetroBadge variant="secondary" className="text-xs mb-2 w-fit">
                    Interactive &amp; Proctored
                  </RetroBadge>
                  <RetroCardTitle className="text-xl md:text-2xl font-black">Certification Quizzes</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent>
                  <p className="text-sm text-muted-foreground font-medium [[data-ui-theme=minimal]_&]:font-normal mb-4 leading-relaxed">
                    Practice Jutro (117Q), AWS, Meta Frontend, System Design &amp; topic quizzes with progress graphs.
                  </p>
                  <span className="text-primary font-bold text-sm flex items-center gap-1 group-hover:underline">
                    Open Quiz Hub →
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>

            <Link href="/practice/review" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-2 [[data-ui-theme=minimal]_&]:group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader>
                  <RetroBadge variant="default" className="text-xs mb-2 w-fit">
                    Memory Retention
                  </RetroBadge>
                  <RetroCardTitle className="text-xl md:text-2xl font-black">Spaced Review (SM-2)</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent>
                  <p className="text-sm text-muted-foreground font-medium [[data-ui-theme=minimal]_&]:font-normal mb-4 leading-relaxed">
                    Review concepts right before you forget them using fast keyboard shortcuts and SuperMemo scheduling.
                  </p>
                  <span className="text-primary font-bold text-sm flex items-center gap-1 group-hover:underline">
                    Open Review Queue →
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>

            <Link href="/practice/mock" className="block group">
              <RetroCard className="h-full group-hover:-translate-y-2 [[data-ui-theme=minimal]_&]:group-hover:-translate-y-1 transition-transform">
                <RetroCardHeader>
                  <RetroBadge variant="accent" className="text-xs mb-2 w-fit">
                    Timed Screen
                  </RetroBadge>
                  <RetroCardTitle className="text-xl md:text-2xl font-black">Mock Interview Room</RetroCardTitle>
                </RetroCardHeader>
                <RetroCardContent>
                  <p className="text-sm text-muted-foreground font-medium [[data-ui-theme=minimal]_&]:font-normal mb-4 leading-relaxed">
                    15-minute simulated technical interview with AI-powered candidate evaluation and scoring.
                  </p>
                  <span className="text-primary font-bold text-sm flex items-center gap-1 group-hover:underline">
                    Start Mock Screen →
                  </span>
                </RetroCardContent>
              </RetroCard>
            </Link>
          </div>

          {/* Secondary Tools Quick Bar */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/practice/playground" className="block group">
              <div className="p-5 rounded-2xl border-2 border-border bg-card hover:border-primary/50 retro-shadow-sm flex items-center justify-between gap-4 transition-all">
                <div>
                  <div className="text-sm font-bold text-foreground">Interactive Code Playground</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Run live JavaScript solutions &amp; automated test assertions</div>
                </div>
                <span className="text-primary font-bold text-sm shrink-0 group-hover:underline">Launch →</span>
              </div>
            </Link>
            <Link href="/practice/whiteboard" className="block group">
              <div className="p-5 rounded-2xl border-2 border-border bg-card hover:border-primary/50 retro-shadow-sm flex items-center justify-between gap-4 transition-all">
                <div>
                  <div className="text-sm font-bold text-foreground">System Design Whiteboard</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Sketch distributed systems with caches, queues &amp; databases</div>
                </div>
                <span className="text-primary font-bold text-sm shrink-0 group-hover:underline">Open Canvas →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Tech Stack Grid */}
        <section id="explore" className="border-t border-border/60 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 space-y-6 md:space-y-8">
            <div className="space-y-1.5 text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Choose Your Path</h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
                Structured curriculums from core mechanics to senior architecture.
              </p>
            </div>

            <TechStackExplorer techStacks={techStacks} />
          </div>
        </section>
      </main>
    </div>
  );
}
