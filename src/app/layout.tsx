import type { Metadata } from "next";
import { Jua } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import Footer from "@/components/footer/Footer";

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
  title: "Weekly Meal Planner - Simple & Healthy Meal Planning",
  description: "Plan your meals effortlessly with our Weekly Table Foods. Create a simple, nutritious meal plan for breakfast, lunch, and dinner.",
  keywords: "meal planning, weekly meal prep, healthy meals, easy meal planner, diet planning",
  openGraph: {
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Organize your weekly meals with our intuitive meal planner. Plan nutritious meals for the entire week effortlessly.",
    url: "https://yourwebsite.com/weekly-meal-planner",
    siteName: "Weekly Table Foods",
    images: [
      {
        url: "https://yourwebsite.com/images/meal-planner-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Weekly Meal Planner Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Simplify your weekly meal planning with a structured meal planner for breakfast, lunch, and dinner.",
    images: ["https://yourwebsite.com/images/meal-planner-preview.jpg"],
  },
  alternates: {
    canonical: "https://yourwebsite.com/weekly-meal-planner",
  },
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
