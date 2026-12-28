import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { geistMono } from "@/assets/fonts";
import { PackageManagerProvider } from "@/contexts/package-manager-context";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Sera UI - Standalone Component Viewer",
  description: "View Sera UI components in standalone mode",
};

export default function StandaloneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${geistMono.variable}`}>
      <body
        className={`${inter.className} antialiased min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <PackageManagerProvider>{children}</PackageManagerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
