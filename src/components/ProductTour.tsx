"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { preload } from "react-dom";
import { tourMarkup } from "./tour/markup";
import { mountTour } from "./tour/mount";

const markup = { __html: tourMarkup };

export default function ProductTour() {
  const host = useRef<HTMLDivElement>(null);
  const router = useRouter();
  preload("/tour/blank.webp", { as: "image", fetchPriority: "high" });

  useLayoutEffect(() => (host.current ? mountTour(host.current) : undefined), []);

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element).closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    router.push(link.pathname);
  };

  return (
    <div
      ref={host}
      className="shot-wrap w2 c4"
      onClick={onClick}
      data-nosnippet
      dangerouslySetInnerHTML={markup}
      suppressHydrationWarning
    />
  );
}
