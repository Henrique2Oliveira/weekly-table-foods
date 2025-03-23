"use client";
import { useCookieConsent } from "@/lib/utils/useCookieConsent";
import Script from "next/script";

export default function ConsentScripts() {
  const { consentGiven } = useCookieConsent();

  if (!consentGiven) return null; // Se não aceitou os cookies, não carrega os scripts

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=UA-XXXXXXX-X"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'UA-XXXXXXX-X');
        `}
      </Script>
    </>
  );
}
