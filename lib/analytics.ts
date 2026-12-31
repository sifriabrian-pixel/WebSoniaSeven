export const GTM_ID = "GTM-W7RMX7QG";
export const GA4_ID = "G-M2WJXQYTDH";
export const META_PIXEL_ID = "1718155859984079";
export const META_PIXEL_ID_2 = "1870978080886784";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackPageView(url: string) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "page_view", { page_path: url });
  window.fbq?.("track", "PageView");
}

export function trackViewContent(params: {
  id: string;
  title: string;
  value?: number;
  currency?: string;
}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "view_item", {
    items: [{ item_id: params.id, item_name: params.title }],
  });
  window.fbq?.("track", "ViewContent", {
    content_ids: [params.id],
    content_name: params.title,
    content_type: "product",
    value: params.value,
    currency: params.currency,
  });
}

export function trackContact(
  source: string,
  property?: { id: string; title: string; value?: number; currency?: string }
) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "contact", {
    method: source,
    ...(property
      ? {
          property_id: property.id,
          property_name: property.title,
          value: property.value,
          currency: property.currency,
        }
      : {}),
  });
  window.fbq?.(
    "track",
    "Contact",
    property
      ? {
          content_ids: [property.id],
          content_name: property.title,
          content_type: "product",
          value: property.value,
          currency: property.currency,
        }
      : undefined
  );
}

export function trackLead(source: string) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "generate_lead", { method: source });
  window.fbq?.("track", "Lead");
}
