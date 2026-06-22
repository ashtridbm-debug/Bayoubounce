"use client";

import dynamic from "next/dynamic";

const DottedSurface = dynamic(
  () => import("./DottedSurface").then((m) => m.DottedSurface),
  { ssr: false }
);

export default function DottedSurfaceClient({
  className,
}: {
  className?: string;
}) {
  return <DottedSurface className={className} />;
}
