"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

/** A product page is /shop/<department>/<category>/<product>. */
const isProductPage = (path: string) => /^\/shop\/[^/]+\/[^/]+\/[^/]+\/?$/.test(path);

/** Where on the page the link sits, so reports can tell the header button from the floating one. */
function placement(el: Element) {
  const marked = el.closest("[data-track-location]");
  if (marked) return marked.getAttribute("data-track-location") ?? "page";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return "page";
}

/**
 * One click listener for the whole site. It classifies WhatsApp, phone, email
 * and quote links by their address, so new buttons are tracked without extra
 * code. An element can name its own event with data-track="<event>".
 */
export function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const el = target?.closest?.("a, [data-track]");
      if (!el) return;
      const path = window.location.pathname;
      const location = placement(el);
      const label = (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 80);
      const named = el.getAttribute("data-track") as TrackEvent | null;
      if (named) return track(named, { link_location: location, link_text: label });

      const href = el.getAttribute("href") ?? "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
        return track(isProductPage(path) ? "product_enquiry" : "whatsapp_click", { link_location: location, link_text: label });
      }
      if (href.startsWith("tel:")) return track("phone_click", { link_location: location });
      if (href.startsWith("mailto:")) return track("email_click", { link_location: location });
      if (/^\/quote(\?|$)/.test(href) && !path.startsWith("/quote")) {
        const service = new URLSearchParams(href.split("?")[1] ?? "").get("service") ?? undefined;
        return track("quote_start", { link_location: location, link_text: label, service });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
