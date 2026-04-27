// src/app/layout.tsx — STEVEN MBIAMY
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
  title: "Steve Ulrich | Backend Developer & AI Specialist | Python · Java · ML",
  description: "Portfolio of Steve Ulrich, backend developer and AI specialist. Microservices architecture, machine learning, NLP, CNN. Building robust, scalable systems in Yaoundé.",
  keywords: [
    "Backend Developer",
    "AI Specialist",
    "Machine Learning",
    "Python",
    "Java",
    "Spring Boot",
    "Microservices",
    "NLP",
    "Deep Learning",
    "ENSPY",
    "Cameroon",
    "Yaoundé",
  ],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Steve Ulrich | Backend Developer & AI Specialist",
    description: "Robust backend systems and advanced AI solutions. Python, Java, Microservices, Machine Learning.",
    siteName: "Steve Ulrich Portfolio",
    locale: "en_US",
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
