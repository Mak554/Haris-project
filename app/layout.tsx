import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatAssistant from "./components/ChatAssistant";
import HarisChatModal from "./components/HarisChatModal";
import { LanguageProvider } from "./context/LanguageContext";
import { DelegationProvider } from "./context/DelegationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Absher Portal - Kingdom of Saudi Arabia",
  description: "Official e-services portal for individuals and businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <LanguageProvider>
          <DelegationProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <ChatAssistant />
            <HarisChatModal />
          </DelegationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
