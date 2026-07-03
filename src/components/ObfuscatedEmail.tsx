"use client";

import { useEffect, useState } from "react";

type Props = {
  className?: string;
  ariaLabelPrefix?: string;
  children?: React.ReactNode;
};

// Base64 to defeat basic HTML scanners. Rendered as a real mailto link only
// after client-side hydration.
const B64_USER = "cmVudGFscw==";
const B64_DOMAIN = "YmF5b3Vib3VuY2UuY29t";

function decode(b64: string): string {
  if (typeof window === "undefined") return "";
  return window.atob(b64);
}

export function ObfuscatedEmail({
  className,
  ariaLabelPrefix,
  children,
}: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <span className={className} aria-hidden>
        {children ?? "email us"}
      </span>
    );
  }

  const user = decode(B64_USER);
  const domain = decode(B64_DOMAIN);
  const address = `${user}@${domain}`;

  return (
    <a
      href={`mailto:${address}`}
      className={className}
      aria-label={
        ariaLabelPrefix
          ? `${ariaLabelPrefix} ${address}`
          : `Email ${address}`
      }
    >
      {children ?? address}
    </a>
  );
}
