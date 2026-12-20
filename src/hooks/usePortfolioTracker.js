import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../lib/api.js";

const VISITOR_KEY = "ali_portfolio_visitor_id";

function getOrCreateVisitorId() {
  try {
    const existing = localStorage.getItem(VISITOR_KEY);
    if (existing && existing.length >= 8) return existing;
    const created =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    return `v_${Date.now()}`;
  }
}

export function usePortfolioTracker(disabled = false) {
  const [trackingState, setTrackingState] = useState({
    visitorId: "",
    sessionId: null,
    companySlug: null,
    companyName: null,
  });

  const sessionRef = useRef(null);
  const visitorRef = useRef("");
  const slugRef = useRef(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (disabled || initializedRef.current) return;
    initializedRef.current = true;

    const visitorId = getOrCreateVisitorId();
    visitorRef.current = visitorId;

    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref") || params.get("company") || "";
    const utmSource = params.get("utm_source") || "";
    const utmMedium = params.get("utm_medium") || "";
    const utmCampaign = params.get("utm_campaign") || "";

    if (ref) slugRef.current = ref.toLowerCase();

    api
      .trackVisit({
        visitorId,
        ref,
        utmSource,
        utmMedium,
        utmCampaign,
        referrer: document.referrer || "",
        landingPath: window.location.pathname + window.location.hash,
        pageTitle: document.title,
        language: navigator.language || "",
        screenResolution: `${window.screen.width}x${window.screen.height}`,
      })
      .then((res) => {
        sessionRef.current = res.sessionId;
        setTrackingState({
          visitorId: res.visitorId || visitorId,
          sessionId: res.sessionId,
          companySlug: ref ? ref.toLowerCase() : null,
          companyName: res.companyName || null,
        });
      })
      .catch(() => {
        // Silently ignore if backend is offline during static preview
        setTrackingState((prev) => ({ ...prev, visitorId }));
      });

    // Heartbeat every 20s while tab is visible
    const interval = setInterval(() => {
      if (document.visibilityState === "visible" && sessionRef.current) {
        api
          .trackHeartbeat({
            sessionId: sessionRef.current,
            durationDelta: 20,
          })
          .catch(() => {});
      }
    }, 20000);

    return () => clearInterval(interval);
  }, [disabled]);

  const trackEvent = useCallback((type, target = "", metadata = {}) => {
    if (disabled) return;
    api
      .trackEvent({
        type,
        visitorId: visitorRef.current || "anonymous",
        sessionId: sessionRef.current,
        companySlug: slugRef.current,
        target,
        metadata,
      })
      .catch(() => {});
  }, [disabled]);

  return {
    ...trackingState,
    trackEvent,
  };
}
