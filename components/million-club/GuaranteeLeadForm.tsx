"use client";

import { useEffect, useRef } from "react";

/** Stephanie's Guarantee application embed. Keep these attributes unchanged. */
export default function GuaranteeLeadForm() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node || node.querySelector("script[data-lead-form-id='1946257']")) return;

    const script = document.createElement("script");
    script.setAttribute("data-api-key", "c1f5507bd4993dcdbff279522ec5dc614b1abac40a6053e5");
    script.setAttribute("data-lead-form-id", "1946257");
    script.setAttribute("data-base-hostname", "sproutstudio.com");
    script.src = "//sproutstudio.com/sprout_dynamic_lead_form.js";
    node.appendChild(script);
  }, []);

  return <div ref={host} className="w-full" />;
}
