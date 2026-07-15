import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'StadiumAI 2026 — Making Every Match Smarter',
    template: '%s | StadiumAI 2026',
  },
  description:
    'The official AI-powered Smart Stadium & Tournament Operations Platform for FIFA World Cup 2026. Intelligent navigation, crowd management, accessibility, and real-time match assistance.',
  keywords: [
    'FIFA World Cup 2026', 'stadium AI', 'smart stadium', 'crowd management',
    'fan experience', 'accessibility', 'real-time analytics', 'gemini AI',
  ],
  authors: [{ name: 'StadiumAI Team' }],
  creator: 'StadiumAI 2026',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: 'StadiumAI 2026',
    description: 'Making Every Match Smarter — FIFA World Cup 2026',
    siteName: 'StadiumAI 2026',
  },
  twitter: { card: 'summary_large_image', title: 'StadiumAI 2026', description: 'Making Every Match Smarter.' },
  manifest: '/manifest.json',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1a' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <AuthProvider>
          {/* Skip to main content for keyboard accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Skip to main content
          </a>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
