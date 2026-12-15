import Link from "next/link"
import { RetroBadge } from "@/components/retro/retro-badge"
import { RetroButton } from "@/components/retro/retro-button"
import { QuizHubClient } from "@/components/practice/QuizHubClient"
import { Sparkles, ArrowRight, Clock, Award } from "lucide-react"

export default function QuizPracticePage() {
  const hubShowcase = (
    <>
      {/* Header */}
      <div className="space-y-2.5 text-center md:text-left">
        <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2">
          <RetroBadge variant="accent" className="text-xs px-3 py-1 font-black">
            Interactive Examination Center
          </RetroBadge>
          <RetroBadge variant="outline" className="text-xs px-2.5 py-0.5 font-bold">
            Proctoring &amp; Analytics Enabled
          </RetroBadge>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
          Assessments &amp; Quizzes
        </h1>
        <p className="text-muted-foreground font-medium [[data-ui-theme=minimal]_&]:font-normal text-base md:text-lg max-w-2xl leading-relaxed">
          Sharpen your technical edge with timed quizzes, anti-cheat proctoring, authentic
          industry certification questions, and historical performance tracking.
        </p>
      </div>

      {/* FLAGSHIP FEATURED CARD: Jutro Certification Exam */}
      <div className="relative overflow-hidden rounded-2xl border-4 border-black dark:border-white/20 bg-gradient-to-br from-amber-500/15 via-yellow-500/10 to-orange-500/15 [[data-ui-theme=minimal]_&]:from-purple-500/10 [[data-ui-theme=minimal]_&]:via-card [[data-ui-theme=minimal]_&]:to-purple-500/5 [[data-ui-theme=minimal]_&]:border-border p-6 md:p-8 retro-shadow-lg">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <RetroBadge variant="secondary" className="font-black text-xs uppercase bg-black text-white dark:bg-white dark:text-black [[data-ui-theme=minimal]_&]:bg-secondary [[data-ui-theme=minimal]_&]:text-secondary-foreground">
                Guidewire Certified
              </RetroBadge>
              <span className="text-xs font-mono font-bold text-muted-foreground flex items-center gap-1">
                <Clock size={12} /> 117 Questions • 70% Pass Mark
              </span>
            </div>
            <span className="bg-amber-400 text-black font-black text-xs px-3 py-1 rounded-full border-2 border-black [[data-ui-theme=minimal]_&]:bg-accent [[data-ui-theme=minimal]_&]:text-accent-foreground [[data-ui-theme=minimal]_&]:border-primary/30 inline-flex items-center gap-1.5 shadow-sm">
              <Sparkles size={13} className="fill-current" /> OFFICIAL EXAM BANK
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-foreground">
            Guidewire Jutro Developer Complete Certification Exam
          </h2>

          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
            Complete, authentic 117-question certification quiz engine covering Jutro Floorplans,
            Design Tokens, Metadata &amp; Micro-frontends. Includes <strong>strict tab-change detection</strong>,
            audio effects, question palette grid, and historical improvement delta graphs.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-bold">
            <div className="bg-background/80 border-2 border-border rounded-lg p-2.5 text-center">
              <div className="font-mono text-base font-black text-primary">117</div>
              <div className="text-[11px] text-muted-foreground">Exam Questions</div>
            </div>
            <div className="bg-background/80 border-2 border-border rounded-lg p-2.5 text-center">
              <div className="font-mono text-base font-black text-green-600">70%</div>
              <div className="text-[11px] text-muted-foreground">Passing Threshold</div>
            </div>
            <div className="bg-background/80 border-2 border-border rounded-lg p-2.5 text-center">
              <div className="font-mono text-base font-black text-amber-600">Strict</div>
              <div className="text-[11px] text-muted-foreground">Tab Proctoring</div>
            </div>
            <div className="bg-background/80 border-2 border-border rounded-lg p-2.5 text-center">
              <div className="font-mono text-base font-black text-indigo-600">Delta</div>
              <div className="text-[11px] text-muted-foreground">Improvement Chart</div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link href="/practice/quiz/jutro" className="w-full sm:w-auto">
              <RetroButton size="lg" className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-black border-2 border-black [[data-ui-theme=minimal]_&]:bg-primary [[data-ui-theme=minimal]_&]:hover:bg-primary/90 [[data-ui-theme=minimal]_&]:text-primary-foreground [[data-ui-theme=minimal]_&]:border-primary font-black flex items-center justify-center gap-2">
                <Award size={18} /> Start Jutro Exam <ArrowRight size={16} />
              </RetroButton>
            </Link>
          </div>
        </div>
      </div>

      {/* MORE PROFESSIONAL CERTIFICATION PACKS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black flex items-center gap-2">
            <Award size={20} className="text-primary" /> Professional Certification Packs
          </h3>
          <span className="text-xs font-bold text-muted-foreground">
            Proctored • Delta Analytics
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* AWS */}
          <div className="p-5 rounded-2xl border-2 border-border bg-card hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4 retro-shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <RetroBadge variant="secondary" className="text-[11px] font-black">
                  Cloud Architecture
                </RetroBadge>
                <span className="text-[11px] font-mono font-bold text-muted-foreground">
                  72% Pass Mark
                </span>
              </div>
              <h4 className="text-lg font-black text-foreground">
                AWS Solutions Architect &amp; Cloud Practitioner
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                EC2, S3 IA/Glacier, RDS Multi-AZ, DynamoDB Global Tables, VPC NAT Gateways, and Well-Architected Framework.
              </p>
            </div>
            <Link href="/practice/quiz/aws">
              <RetroButton size="sm" className="w-full font-bold flex items-center justify-center gap-1.5">
                Start Exam <ArrowRight size={14} />
              </RetroButton>
            </Link>
          </div>

          {/* Meta */}
          <div className="p-5 rounded-2xl border-2 border-border bg-card hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4 retro-shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <RetroBadge variant="accent" className="text-[11px] font-black">
                  Meta Certification
                </RetroBadge>
                <span className="text-[11px] font-mono font-bold text-muted-foreground">
                  75% Pass Mark
                </span>
              </div>
              <h4 className="text-lg font-black text-foreground">
                Meta Certified Front-End Developer
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                React 19 Concurrency, WCAG 2.1 accessibility live regions, INP performance, closures, and XSS/CSRF defenses.
              </p>
            </div>
            <Link href="/practice/quiz/meta-frontend">
              <RetroButton size="sm" className="w-full font-bold flex items-center justify-center gap-1.5">
                Start Exam <ArrowRight size={14} />
              </RetroButton>
            </Link>
          </div>

          {/* System Design */}
          <div className="p-5 rounded-2xl border-2 border-border bg-card hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4 retro-shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <RetroBadge variant="secondary" className="text-[11px] font-black">
                  Scalability &amp; Infra
                </RetroBadge>
                <span className="text-[11px] font-mono font-bold text-muted-foreground">
                  70% Pass Mark
                </span>
              </div>
              <h4 className="text-lg font-black text-foreground">
                System Design &amp; Microservices Architect
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                CAP theorem, Consistent Hashing, Cache Stampede mitigations, Saga transactions, and reverse proxies.
              </p>
            </div>
            <Link href="/practice/quiz/system-design">
              <RetroButton size="sm" className="w-full font-bold flex items-center justify-center gap-1.5">
                Start Exam <ArrowRight size={14} />
              </RetroButton>
            </Link>
          </div>

          {/* Web Performance */}
          <div className="p-5 rounded-2xl border-2 border-border bg-card hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4 retro-shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <RetroBadge variant="outline" className="text-[11px] font-black">
                  Core Web Vitals
                </RetroBadge>
                <span className="text-[11px] font-mono font-bold text-muted-foreground">
                  70% Pass Mark
                </span>
              </div>
              <h4 className="text-lg font-black text-foreground">
                Web Performance &amp; Core Web Vitals Specialist
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                LCP, INP, CLS layout stability, preload vs prefetch, critical rendering paths, and AVIF compression.
              </p>
            </div>
            <Link href="/practice/quiz/web-performance">
              <RetroButton size="sm" className="w-full font-bold flex items-center justify-center gap-1.5">
                Start Exam <ArrowRight size={14} />
              </RetroButton>
            </Link>
          </div>
        </div>
      </div>
    </>
  )

  return <QuizHubClient hubShowcase={hubShowcase} />
}
