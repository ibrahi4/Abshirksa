"use client";

export type TrackingSource =
  | "header_desktop"
  | "header_mobile"
  | "footer"
  | "floating_widget"
  | "floating_quick_msg"
  | "floating_main"
  | "floating_mobile"
  | "floating_open"
  | "contact_page"
  | "hero_section"
  | "area_page"
  | "service_page"
  | "mobile_sticky"
  | "quote_dialog"
  | "auto_link_click"
  | "unknown";

const pushDataLayer = (payload: Record<string, any>) => {
  if (typeof window === "undefined") return;
  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push(payload);
};

export const trackPhoneCall = (source: TrackingSource | string = "unknown") => {
  pushDataLayer({
    event: "phone_call",
    event_category: "engagement",
    event_label: source,
    value: 1,
  });
};

export const trackWhatsApp = (source: TrackingSource | string = "unknown") => {
  pushDataLayer({
    event: "whatsapp_click",
    event_category: "engagement",
    event_label: source,
    value: 1,
  });
};

export const trackFormSubmit = (
  formName: string,
  formData?: { service?: string; area?: string }
) => {
  pushDataLayer({
    event: "form_submit",
    event_category: "conversion",
    event_label: formName,
    service: formData?.service || "",
    area: formData?.area || "",
    value: 1,
  });
};

export const trackQuoteRequest = (source: TrackingSource | string = "unknown") => {
  pushDataLayer({
    event: "quote_request",
    event_category: "conversion",
    event_label: source,
    value: 1,
  });
};

export const trackAreaView = (areaName: string, areaSlug: string) => {
  pushDataLayer({
    event: "area_page_view",
    event_category: "page_engagement",
    event_label: areaName,
    area_slug: areaSlug,
  });
};

export const trackServiceView = (serviceName: string, serviceSlug: string) => {
  pushDataLayer({
    event: "service_page_view",
    event_category: "page_engagement",
    event_label: serviceName,
    service_slug: serviceSlug,
  });
};
