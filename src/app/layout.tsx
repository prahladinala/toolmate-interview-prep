import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { UiThemeProvider } from "@/components/theme/UiThemeProvider";
import { InstallAppPrompt } from "@/components/pwa/InstallAppPrompt";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://interview.toolmate.co.in/"),
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ToolMate Prep",
  },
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
          <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">{children}</div>
          <Footer />
          <MobileBottomNav />
          <InstallAppPrompt />
        </UiThemeProvider>
      </body>
    </html>
  );
}
