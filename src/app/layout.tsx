import { geistMono } from '@/assets/fonts';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { CriticalCSS } from '@/components/performance/critical-css';
import { PerformanceMonitor } from '@/components/performance/PerformanceMonitor';
import { ResourcePreloader } from '@/components/performance/resource-preloader';
import { WebVitals } from '@/components/performance/web-vitals';
import { MetaTags } from '@/components/seo/MetaTags';
import { SharedSocialTags } from '@/components/seo/SharedSocialTags';
import { StructuredData } from '@/components/seo/StructuredData';
import { PackageManagerProvider } from '@/contexts/package-manager-context';
import { metadata } from '@/lib/metadata';
import { ThemeProvider } from 'next-themes';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export { metadata };
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <MetaTags />
        <CriticalCSS />
        <ResourcePreloader fonts={[]} images={['/logo.svg', '/og-image.png']} />
      </head>

      <body
        className={`${inter.className} antialiased min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <PackageManagerProvider>
            {children}
            <PerformanceMonitor />
            <WebVitals />
          </PackageManagerProvider>
        </ThemeProvider>

        {/* Load analytics and structured data after initial render */}
        <GoogleAnalytics />
        <StructuredData />
        <SharedSocialTags />
      </body>
    </html>
  );
}
