"use client";

import { useEffect } from "react";
import { initLpb } from "./lpb-app";
import "./lpb.css";

type LpbLandingProps = {
  html: string;
};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export function LpbLanding({ html }: LpbLandingProps) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ lp_variant: "B", lp_plan: "NETVT01_T" });
    return initLpb();
  }, []);

  return (
    <div className="lpb">
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
