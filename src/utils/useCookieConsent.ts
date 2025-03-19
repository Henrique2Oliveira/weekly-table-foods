"use client";
import { useEffect, useState } from "react";

export function useCookieConsent() {
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("userConsent");
    if (consent === "true") {
      setConsentGiven(true);
    }
  }, []);

  return { consentGiven };
}
