/**
 * AdSense Component — Cosmos Explorer
 * Google AdSense integration with pub-2822623923882488
 * Styled to match the cosmic dark theme
 */
import { useEffect, useRef } from "react";

interface AdSenseProps {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  style?: React.CSSProperties;
  fullWidthResponsive?: boolean;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export function AdSense({
  slot,
  format = "auto",
  className = "",
  style,
  fullWidthResponsive = true,
}: AdSenseProps) {
  const adRef = useRef<HTMLModElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      // AdSense not loaded yet, will load when script is ready
    }
  }, []);

  return (
    <div className={`adsense-container ${className}`} style={style}>
      <div className="adsense-label">Publicidad</div>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", ...style }}
        data-ad-client="ca-pub-2822623923882488"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}

export default AdSense;
