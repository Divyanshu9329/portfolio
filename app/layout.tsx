import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { themeInitializer } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: profile.introduction,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The saved preference must apply before the body can paint. */}
        <script id="portfolio-theme-init" dangerouslySetInnerHTML={{ __html: themeInitializer }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
