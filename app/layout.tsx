import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quiz Master - Test Your Knowledge",
  description: "A dynamic quiz app with multiple topics. Challenge yourself with math and history questions!",
  keywords: 'quiz, education, learning, math, history, test, knowledge',
  authors: [{ name: 'Your Team Name', url: 'https://github.com/yourteam' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  themeColor: '#3B82F6',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Quiz Master - Test Your Knowledge',
    description: 'Challenge yourself with fun and educational quizzes!',
    type: 'website',
    locale: 'en_US',
    siteName: 'Quiz Master',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quiz Master',
    description: 'Test your knowledge with fun quizzes!',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
