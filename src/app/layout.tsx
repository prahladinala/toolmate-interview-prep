import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UiThemeProvider } from "@/components/theme/UiThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://interview.toolmate.co.in/"),
  title: {
    template: "%s | ToolMate Interview Prep",
    default: "Interview Preparation by ToolMate",
  },
  description: "Master Technical Interviews with Confidence. Learn Javascript, TypeScript, React, Next.js, and System Design.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Interview Preparation by ToolMate",
    description: "Master Technical Interviews with Confidence. Learn Javascript, TypeScript, React, Next.js, and System Design.",
    url: "https://interview.toolmate.co.in/",
    siteName: "ToolMate Interview Prep",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Interview Preparation by ToolMate",
    description: "Master Technical Interviews with Confidence.",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "ToolMate Interview Prep",
  "url": "https://interview.toolmate.co.in/",
  "description": "Master Technical Interviews with Confidence.",
  "publisher": {
    "@type": "Organization",
    "name": "ToolMate"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-ui-theme="minimal"
      suppressHydrationWarning
      className={`${geistSans.variable} ${inter.variable} ${geistMono.variable} h-full antialiased selection:bg-primary selection:text-primary-foreground`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <UiThemeProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </UiThemeProvider>
      </body>
    </html>
  );
}
