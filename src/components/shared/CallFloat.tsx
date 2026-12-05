"use client";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useMounted } from "@/hooks/useMounted";
import { trackPhoneCall } from "@/lib/analytics/events";

export function CallFloat() {
  const mounted = useMounted();
  if (!mounted) return null;

  return (
    <a
      href={`tel:${siteConfig.phone}`}
      data-tracked="true"
      onClick={() => trackPhoneCall("floating_main")}
      aria-label="اتصل بنا الآن"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-white shadow-2xl transition-transform hover:scale-110 active:scale-95 border border-white/10"
    >
      <Phone className="h-6 w-6" strokeWidth={2.5} />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary opacity-25 pointer-events-none" />
    </a>
  );
}
