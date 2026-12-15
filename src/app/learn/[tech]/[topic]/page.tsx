import Link from "next/link";
import { getAllTechStacks, getTechStackMeta, getTopicContent } from "@/lib/content";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { RetroBadge } from "@/components/retro/retro-badge";
import { CompleteTopicButton } from "@/components/learn/CompleteTopicButton";
import { FlashCard } from "@/components/learn/FlashCard";
import { CodeProblems } from "@/components/learn/CodeProblems";
import { TopicToolbar } from "@/components/learn/TopicToolbar";
import { HelpCircle, BookOpen, Briefcase, Lightbulb, Code2, Network, Table, Terminal, ChevronLeft, FileText } from "lucide-react";

export const revalidate = 86400;

export async function generateStaticParams() {
  const stacks = await getAllTechStacks();
  // Pre-render the entry topic of each stack at build time; remaining topics cache via ISR
  return stacks.flatMap((stack) => {
    const firstTopic = stack.categories?.[0]?.topics?.[0];
    return firstTopic ? [{ tech: stack.id, topic: firstTopic.id }] : [];
  });
}

// Dynamic imports to code-split Sandpack, Monaco, and Mermaid
const CodePlayground = dynamic(
  () => import("@/components/learn/CodePlayground").then((mod) => mod.CodePlayground),
  {
    loading: () => (
      <div className="h-64 border-2 border-border rounded-xl bg-muted/40 animate-pulse flex items-center justify-center font-bold text-muted-foreground">
        Loading Code Playground...
      </div>
    ),
  }
);

const MermaidDiagram = dynamic(
  () => import("@/components/learn/MermaidDiagram").then((mod) => mod.MermaidDiagram),
  {
    loading: () => (
      <div className="h-48 border-2 border-border rounded-xl bg-muted/40 animate-pulse flex items-center justify-center font-bold text-muted-foreground">
        Rendering Architecture Diagram...
      </div>
    ),
  }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tech: string; topic: string }>;
}): Promise<Metadata> {
  const { tech, topic } = await params;
  const topicContent = await getTopicContent(tech, topic);

  if (!topicContent) {
    return {};
  }

  return {
    title: topicContent.title,
    description: topicContent.simpleExplanation.slice(0, 150),
    alternates: {
      canonical: `/learn/${tech}/${topic}`,
    },
    openGraph: {
      title: `${topicContent.title} | ToolMate Interview Prep`,
      description: topicContent.simpleExplanation.slice(0, 150),
      url: `https://interview.toolmate.co.in/learn/${tech}/${topic}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: topicContent.title,
      description: topicContent.simpleExplanation.slice(0, 150),
    }
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ tech: string; topic: string }>;
}) {
  const { tech, topic } = await params;
  const [techStack, topicContent] = await Promise.all([
    getTechStackMeta(tech),
    getTopicContent(tech, topic),
  ]);

  if (!techStack || !topicContent) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": topicContent.title,
    "description": topicContent.simpleExplanation.slice(0, 150),
    "author": {
      "@type": "Organization",
      "name": "ToolMate"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ToolMate",
      "logo": {
        "@type": "ImageObject",
        "url": "https://interview.toolmate.co.in/favicon.ico"
      }
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://interview.toolmate.co.in/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": techStack.title,
        "item": `https://interview.toolmate.co.in/learn/${tech}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": topicContent.title,
        "item": `https://interview.toolmate.co.in/learn/${tech}/${topic}`
      }
    ]
  };

  // Find previous & next topic IDs
  let prevTopic: { id: string; title: string } | undefined;
  let nextTopicId: string | undefined;
  const allTopics = techStack.categories.flatMap((cat) => cat.topics);
  const currentIndex = allTopics.findIndex((t) => t.id === topic);
  if (currentIndex > 0) {
    prevTopic = { id: allTopics[currentIndex - 1].id, title: allTopics[currentIndex - 1].title };
  }
  if (currentIndex !== -1 && currentIndex < allTopics.length - 1) {
    nextTopicId = allTopics[currentIndex + 1].id;
  }

  // Force Next.js Turbopack invalidation

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8 pb-20 min-w-0">
        {/* Header & Breadcrumb Navigation */}
      <header className="space-y-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Link href="/#explore" className="text-muted-foreground hover:text-foreground transition-colors">
              All Topics
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href={`/learn/${tech}`}>
              <RetroBadge variant="outline" className="text-muted-foreground bg-muted hover:text-foreground">
                {techStack.title}
              </RetroBadge>
            </Link>
            <span className="text-muted-foreground">/</span>
            <RetroBadge variant="secondary">{topicContent.difficulty}</RetroBadge>
          </div>

          <Link
            href={`/learn/${tech}/cheatsheet`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Quick Cheat Sheet</span>
          </Link>
        </nav>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black break-words">{topicContent.title}</h1>
      </header>

      {/* AI, Bookmarks & Notes Action Toolbar */}
      <TopicToolbar topic={topicContent} techId={tech} />

      {/* Definition & Explanation */}
      <section className="space-y-6">
        <div className="p-5 sm:p-6 bg-card border-2 border-border retro-shadow-sm rounded-2xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-3 flex items-center gap-2">
            <BookOpen className="text-primary w-5 h-5" /> Definition
          </h2>
          <p className="text-base sm:text-lg leading-relaxed">{topicContent.definition}</p>
        </div>

        <div className="p-5 sm:p-6 bg-accent/20 [[data-ui-theme=minimal]_&]:bg-accent/50 border-2 border-accent retro-shadow-sm rounded-2xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-3 flex items-center gap-2">
            <Lightbulb className="text-accent-foreground w-5 h-5" /> Explain Like I&apos;m New
          </h2>
          <p className="text-base sm:text-lg leading-relaxed font-medium [[data-ui-theme=minimal]_&]:font-normal text-muted-foreground [[data-ui-theme=minimal]_&]:text-foreground/85">
            {topicContent.simpleExplanation}
          </p>
        </div>
      </section>

      {/* Real World & Use Cases */}
      {(topicContent.realWorldExample || (topicContent.useCases && topicContent.useCases.length > 0)) && (
        <section className="grid md:grid-cols-2 gap-6">
          {topicContent.realWorldExample && (
            <div className="p-5 sm:p-6 bg-card border-2 border-border retro-shadow-sm rounded-2xl">
              <h2 className="text-lg sm:text-xl font-bold mb-3 flex items-center gap-2">
                <Briefcase className="text-primary w-5 h-5" /> Real World Example
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {topicContent.realWorldExample}
              </p>
            </div>
          )}
          {topicContent.useCases && topicContent.useCases.length > 0 && (
            <div className="p-5 sm:p-6 bg-card border-2 border-border retro-shadow-sm rounded-2xl">
              <h2 className="text-lg sm:text-xl font-bold mb-3">Common Use Cases</h2>
              <ul className="space-y-2 text-sm sm:text-base">
                {topicContent.useCases.map((useCase, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Visual Data / Tables */}
      {topicContent.tableData && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Table className="text-primary" /> {topicContent.tableData.title || "Parameter Breakdown"}
          </h2>
          <div className="overflow-x-auto rounded-xl border-2 border-border retro-shadow-sm bg-card">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted border-b-2 border-border">
                  {topicContent.tableData.headers.map((header, i) => (
                    <th key={i} className="p-4 font-black text-muted-foreground whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-border">
                {topicContent.tableData.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-muted/50 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className="p-4 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Visual Aids / Flowcharts */}
      {topicContent.diagramContent && topicContent.diagramType === "mermaid" && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Network className="text-secondary" /> Architecture & Flow
          </h2>
          <MermaidDiagram chart={topicContent.diagramContent} />
        </section>
      )}

      {/* Code Example (if any) */}
      {topicContent.codeExample && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Code2 className="text-primary" /> Interactive Example
          </h2>
          <CodePlayground initialCode={topicContent.codeExample} />
        </section>
      )}

      {/* Static Terminal Output */}
      {topicContent.terminalOutput && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="text-accent-foreground" /> Terminal Output
          </h2>
          <div className="border-2 border-border rounded-xl overflow-hidden retro-shadow-sm bg-card">
            <div className="bg-muted border-b-2 border-border p-3 flex items-center">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-destructive border border-border"></div>
                <div className="w-3 h-3 rounded-full bg-accent border border-border"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 border border-border"></div>
              </div>
              <div className="ml-4 text-xs text-muted-foreground font-mono">bash / terminal</div>
            </div>
            <div className="bg-black text-green-400 p-6 font-mono text-sm overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {topicContent.terminalOutput}
            </div>
          </div>
        </section>
      )}

      {/* Interview Questions */}
      {topicContent.questions && Object.keys(topicContent.questions).length > 0 && (
        <section className="space-y-6 pt-8 border-t-2 border-border">
          <h2 className="text-3xl font-black mb-6 flex items-center gap-2">
            <HelpCircle className="text-destructive" /> Interview Questions
          </h2>
          
          <div className="space-y-8">
            {Object.entries(topicContent.questions).map(([level, questions]) => {
              if (!questions || questions.length === 0) return null;
              return (
                <div key={level}>
                  <h3 className="text-lg font-bold capitalize mb-3 text-muted-foreground">{level}</h3>
                  <ul className="space-y-3">
                    {questions.map((q, i) => (
                      <li key={i} className="p-4 bg-muted border-2 border-border rounded-lg font-medium">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Quick Answers / Flash Cards / Code Problems Section */}
      {topicContent.answers && topicContent.answers.length > 0 && (
        <section className="space-y-6 pt-8 border-t-2 border-border">
          {topicContent.answers.some(item => item.answer.includes('```javascript') || item.answer.includes('```js')) ? (
            <CodeProblems problems={topicContent.answers} />
          ) : (
            <>
              <h2 className="text-3xl font-black mb-6">Flash Cards</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {topicContent.answers.map((item, i) => (
                  <FlashCard key={i} question={item.question} answer={item.answer} />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Action Footer */}
      <div className="pt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-border/60">
        {prevTopic ? (
          <Link
            href={`/learn/${tech}/${prevTopic.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors min-w-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">Previous: {prevTopic.title}</span>
          </Link>
        ) : (
          <span />
        )}
        <CompleteTopicButton 
          topicId={topic} 
          techId={tech} 
          nextTopicId={nextTopicId} 
        />
      </div>
      </div>
    </>
  );
}
