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
  title: "Accredian Enterprise | Corporate Learning & Development Solutions",
  description: "Cultivate high-performance teams through expert corporate training programs. Accredian Enterprise offers customized digital education, tech leadership elevation, and domain-specific skill development.",
  keywords: ["Corporate Training", "Accredian Enterprise", "Enterprise Learning", "Up-skilling", "Machine Learning Training", "Leadership Development"],
  authors: [{ name: "Accredian Enterprise" }],
  openGraph: {
    title: "Accredian Enterprise | Corporate Learning & Development Solutions",
    description: "Empower your workforce with custom training curricula from industry leaders. Explore the Accredian Edge today.",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
    locale: "en_US",
    type: "website",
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
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
