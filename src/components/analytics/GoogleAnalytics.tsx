"use client";

import { useEffect } from "react";
import Script from "next/script";
import { trackPhoneCall, trackWhatsApp } from "@/lib/analytics/events";

const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function GoogleAnalytics() {
  if (!GA_TRACKING_ID) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}

export function GoogleTagManager() {
  const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5RTT6SDJ";

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a");
      if (!link) return;

      // تجاهل الأزرار اللي عندها تتبع صريح عشان ميتكررش الحدث مرتين
      if (link.dataset.tracked === "true") return;

      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href.startsWith("tel:")) {
        trackPhoneCall("auto_link_click");
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackWhatsApp("auto_link_click");
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  if (!GTM_ID) return null;

  return (
    <Script
      id="google-tag-manager"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `,
      }}
    />
  );
}

export { trackPhoneCall, trackWhatsApp, trackFormSubmit } from "@/lib/analytics/events";
