"use client";

import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";
import { useUiTheme } from "@/components/theme/UiThemeProvider";

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const { colorMode } = useUiTheme();

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: colorMode === "dark" ? "dark" : "neutral",
      securityLevel: "loose",
      fontFamily: "var(--app-font-sans, sans-serif)",
    });

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(
          `mermaid-${Math.random().toString(36).substring(7)}`,
          chart
        );
        setSvgContent(svg);
      } catch (error) {
        console.error("Failed to render mermaid diagram", error);
        setSvgContent(
          "<div class='p-4 text-destructive border border-destructive rounded-lg'>Failed to render diagram</div>"
        );
      }
    };

    if (chart) {
      renderDiagram();
    }
  }, [chart, colorMode]);

  return (
    <div
      ref={containerRef}
      className="p-4 sm:p-6 bg-card rounded-2xl overflow-x-auto flex justify-center items-center border-2 border-border retro-shadow-sm min-h-[200px]"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
}
