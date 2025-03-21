import type { Metadata } from "next";
import { Playpen_Sans } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import Footer from "@/components/footer/Footer";
import { Analytics } from "@vercel/analytics/react"

import CookieBanner from "@/components/cookieBanner/CookieBanner";
import ConsentScripts from "@/components/consentScripts/ConsentScripts";
import Hotjar from "@/components/hotjarComp/Hotjar";

// const playpen_Sans = Playpen_Sans({
//   variable: "--font-playpen",
//   weight: '600',
//   subsets: ["latin"],
// });

// const jua = Raleway({
//   variable: "--font-jua",
//   weight: '400',
//   subsets: ["latin"],
// });

const jua = Playpen_Sans({
  variable: "--font-jua",
  weight: '600',
  subsets: ["latin"],
});

// const inter = Inter({
//   variable: "--font-inter", // Define a variável CSS
//   subsets: ["latin", "latin-ext"], // Suporte a caracteres especiais (acentos)
//   display: "swap", // Evita que a fonte padrão do sistema apareça antes do carregamento
// });


export const metadata: Metadata = {
  title: "Weekly Meal Planner - Plan Your Meals with Ease",
  description: "Organize your weekly meals with our intuitive meal planner. Plan nutritious meals for the entire week effortlessly.",
  openGraph: {
    type: "website",
    url: "https://weekly-table-foods.vercel.app/",
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Organize your weekly meals with our intuitive meal planner. Plan nutritious meals for the entire week effortlessly.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/66076d7b-8a56-4089-bb35-40efb142f143.jpg?token=q-BbG3TSVFsZlwfzj0C_3Jkwdp4mef9VzNkMuwdOV7A&height=800&width=1200&expires=33278483756",
        width: 1200,
        height: 800,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weekly Meal Planner - Plan Your Meals with Ease",
    description: "Organize your weekly meals with our intuitive meal planner. Plan nutritious meals for the entire week effortlessly.",
    images: [
      "https://opengraph.b-cdn.net/production/images/66076d7b-8a56-4089-bb35-40efb142f143.jpg?token=q-BbG3TSVFsZlwfzj0C_3Jkwdp4mef9VzNkMuwdOV7A&height=800&width=1200&expires=33278483756",
    ],
  },
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode; }>) {

  return (
    <html lang="en" className="notranslate" translate="no">
      <body className={`${jua.className} antialiased max-w-8xl`}>
        <Navbar />
        {children}
        <Toaster />
        <CookieBanner />
        <Hotjar />
        <ConsentScripts /> {/* ✅ Agora os scripts só rodam no cliente */}
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
