import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import BackgroundEffects from "@/components/common/BackgroundEffects";
import SocialSidebar from "@/components/common/SocialSidebar";
import { PortfolioProvider } from "@/context/PortfolioContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asifur Rahman | Software Engineer",
  description: "Portfolio of Asifur Rahman, a software engineer specializing in Spring Boot, Ext JS, and FinTech architectures.",
  keywords: "Asifur Rahman, Portfolio, Software Engineer, Spring Boot, Ext JS, SQL Server, FinTech, AML, CFT, ATMRecon, nRemit",
  authors: [{ name: "Asifur Rahman" }],
  openGraph: {
    title: "Asifur Rahman | Software Engineer",
    description: "Portfolio of Asifur Rahman, specializing in secure, enterprise-grade software engineering.",
    type: "website",
    url: "https://portfolio-rahman-shishir.vercel.app/",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`} data-theme="dark">
      <body className="font-sans antialiased min-h-screen flex flex-col justify-between relative bg-[#020817] text-slate-200">
        <PortfolioProvider>
          <BackgroundEffects />
          <SocialSidebar />
          <Navbar />
          <main className="flex-grow relative z-10">{children}</main>
          <Footer />
        </PortfolioProvider>
      </body>
    </html>
  );
}
