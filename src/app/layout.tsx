import type { Metadata } from "next";
import { Playpen_Sans } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import Footer from "@/components/footer/Footer";
import { Analytics } from "@vercel/analytics/react"

import CookieBanner from "@/components/cookieBanner/CookieBanner";
import ConsentScripts from "@/components/consentScripts/ConsentScripts";
import Script from "next/script";
import Head from 'next/head';

// const jua = Jua({
//   variable: "--font-jua",
//   weight: '400',
//   subsets: ["latin"],
// });

// const jua = Raleway({
//   variable: "--font-jua",
//   weight: '400',
//   subsets: ["latin"],
// });

const playpen_sans = Playpen_Sans({
  variable: "--font-playpen-sans",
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
    url: "https://www.weeklytablefoods.com/",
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
      <Head>
        <meta name="p:domain_verify" content="44458c78f9096e6ce36dba4ef461e283" />
      </Head>
      <body className={`${playpen_sans.className} antialiased max-w-8xl`}>
        <Navbar />
        {children}
        <Toaster />
        <CookieBanner />
        <ConsentScripts />
        <Analytics />
        {/* Hotjar Script */}
        <Script
          id="hotjar-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(h,o,t,j,a,r){
                  h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                  h._hjSettings={hjid:5346635,hjsv:6};
                  a=o.getElementsByTagName('head')[0];
                  r=o.createElement('script');r.async=1;
                  r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                  a.appendChild(r);
              })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
            `,
          }}
        />
        <Footer />
      </body>
    </html>
  );
}
