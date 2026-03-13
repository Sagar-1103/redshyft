import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import '@solana/wallet-adapter-react-ui/styles.css';
import SolanaWalletProvider from "@/components/solana-wallet-provider";
import Navbar from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Redshyft",
  description: "Next Generation Solana Token Launchpad",
  icons: {
    icon: "/favicon-32x32.png",
  },
  openGraph: {
    images: '/logo.png',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable}`}>

      <body
        className="antialiased bg-[#070711] text-zinc-50 min-h-screen selection:bg-red-500/30 overflow-x-hidden"
      >
        <SolanaWalletProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 flex flex-col">
              {children}
            </main>
          </div>
        </SolanaWalletProvider>
      </body>
    </html>
  );
}
