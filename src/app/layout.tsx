import type { Metadata } from "next";
import { Jua } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import Footer from "@/components/footer/Footer";
import HeroTextChanger from "@/components/heroTextChanger/HeroTextChanger";


// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const jua = Jua({
  variable: "--font-jua",
  weight: '400',
});

export const metadata: Metadata = {
  title: "Weekly Table Foods",
  description: "Simple Meal Planning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jua.className} antialiased`}>
        <Navbar />
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
