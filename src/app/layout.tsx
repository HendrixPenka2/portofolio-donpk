// src/app/layout.tsx — FOTSEU STEVE ULRICH
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import "@/styles/global.css";
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';
import { Sora, Source_Code_Pro } from 'next/font/google';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Steve Ulrich Fotseu | Backend & AI Developer | Python · Spring Boot · Django · NLP",
  description: "Portfolio de Steve Ulrich Fotseu, Développeur Backend et Spécialiste IA. Python, Spring Boot, Django, NLP, Systèmes Multi-Agents, CNN, Sécurité Informatique.",
  keywords: [
    "Backend Developer",
    "AI Developer",
    "Steve Ulrich",
    "Python",
    "Spring Boot",
    "Django",
    "NLP",
    "Machine Learning",
    "ENSPY",
    "Cameroon",
    "Neural Networks",
    "REST API",
  ],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Steve Ulrich Fotseu | Backend & AI Developer",
    description: "Systèmes backend robustes et solutions IA intelligentes — Python, Spring Boot, NLP, CNN.",
    siteName: "Portfolio Steve Ulrich Fotseu",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${sourceCodePro.variable}`} suppressHydrationWarning>
      <body className="bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <TopBar />
            <Header />
            <main className="pt-20 px-6 sm:px-8 lg:px-12 container mx-auto max-w-6xl">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
