import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SectionTransitionProvider } from "@/components/SectionTransitionProvider";
import { HalftoneNightBg } from "@/components/HalftoneNightBg";

export const metadata: Metadata = {
  title: "GES '27 | Global Entrepreneurship Summit · IIT Kharagpur",
  description:
    "20th Edition of the Global Entrepreneurship Summit (GES '27) hosted by Entrepreneurship Cell, IIT Kharagpur. 12th – 14th February 2027. Let's build an enterprising India.",
  openGraph: {
    title: "GES '27 | Global Entrepreneurship Summit · IIT Kharagpur",
    description:
      "12th – 14th February 2027 at IIT Kharagpur. 25,000+ footfall, 80+ speakers, 10+ competitions, Empresario & Million At Stake.",
    type: "website",
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('ges-theme');
      var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Share+Tech+Mono&family=Sora:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)] antialiased">
        <ThemeProvider>
          <HalftoneNightBg />
          <SectionTransitionProvider>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </SectionTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
