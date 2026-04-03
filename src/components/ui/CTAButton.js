import React, { useMemo } from "react";

function sanitizeUrl(input) {
  const raw = String(input || "").trim();
  if (!raw) return null;

  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  let url;
  try {
    url = new URL(withProto);
  } catch {
    return null;
  }

  // aceita SOMENTE https
  if (url.protocol !== "https:") return null;

  // limpa parâmetros comuns de ads
  ["fbclid", "gclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) =>
    url.searchParams.delete(k)
  );

  return url.toString();
}

export default function CTAButton({
  href,
  children,
  onClicked,
  gtmEventName = "leads-facebook",
  delayMs = 300,
}) {
  const safeTarget = useMemo(() => sanitizeUrl(href), [href]);

  const fireGTMEvent = (finalHref) => {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: gtmEventName,
      source: "blackclub_landing",
      action: "cta_click",
      destination: "external_link",
      href: finalHref || "",
      ts: Date.now(),
    });
  };

  const go = (finalHref) => {
    if (typeof window === "undefined") return;
    if (!finalHref) return;
    window.location.assign(finalHref);
  };

  const onClick = (e) => {
    e.preventDefault();

    const finalHref = sanitizeUrl(href);
    if (!finalHref) return;

    fireGTMEvent(finalHref);
    if (onClicked) onClicked();

    setTimeout(() => go(finalHref), delayMs);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="ctaRound"
      aria-label="Acessar link"
      disabled={!safeTarget}
      style={!safeTarget ? { opacity: 0.6, cursor: "not-allowed" } : undefined}
    >
      <span className="ctaRoundGlow" aria-hidden="true" />
      <span className="ctaRoundInner">
        <span className="ctaRoundText">{children}</span>
      </span>
    </button>
  );
}
