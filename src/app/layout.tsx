import type { Metadata } from "next";
import { Jua } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import Footer from "@/components/footer/Footer";
import { Analytics } from "@vercel/analytics/react"

import CookieBanner from "@/components/cookieBanner/CookieBanner";
import ConsentScripts from "@/components/consentScripts/ConsentScripts";

const jua = Jua({
  variable: "--font-jua",
  weight: '400',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: "Weekly Meal Planner - Simple & Healthy Meal Planning",
  description: "Plan your meals effortlessly with our Weekly Table Foods. Create a simple, nutritious meal plan for breakfast, lunch, and dinner.",
  keywords: "meal planning, weekly meal prep, healthy meals, easy meal planner, diet planning",
  openGraph: {
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Organize your weekly meals with our intuitive meal planner. Plan nutritious meals for the entire week effortlessly.",
    url: "https://weeklytablefoods.com/",
    siteName: "Weekly Table Foods",
    images: [
      {
        url: "https://weeklytablefoods.com/images/foto-thumb-small.jpg",
        width: 1200,
        height: 800,
        alt: "Weekly Meal Planner Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Simplify your weekly meal planning with a structured meal planner for breakfast, lunch, and dinner.",
    images: ["https://weeklytablefoods.com/images/foto-thumb-small.jpg"],
  },
  alternates: {
    canonical: "https://weeklytablefoods.com/",
  },
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode; }>) {

  return (
    <html lang="en">
      <body className={`${jua.className} antialiased max-w-8xl`}>
        <Navbar />
        {children}
        <Toaster />
        <CookieBanner />

        <ConsentScripts /> {/* ✅ Agora os scripts só rodam no cliente */}
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
