"use client"; 
import CookieConsent from "react-cookie-consent";

export default function CookieBanner() {
  return (
    <CookieConsent
      location="bottom"
      buttonText="Accept"
      declineButtonText="Decline"
      enableDeclineButton
      cookieName="userConsent"
      style={{ background: "#2B373B", color: "#fff" }}
      buttonStyle={{
        background: "#4CAF50",
        color: "#fff",
        fontSize: "14px",
      }}
      declineButtonStyle={{
        background: "#d9534f",
        color: "#fff",
        fontSize: "14px",
      }}
      expires={365}
    >
      This website uses cookies to enhance your experience.{" "}
      <a href="/privacy-policy" style={{ color: "#FFD700" }}>
        Learn more
      </a>.
    </CookieConsent>
  );
}
