"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lazy background video. The hero image (hero.jpg) renders first and is the
 * LCP element; the video is only attached after the page has fully loaded,
 * and skipped for reduced-motion / data-saver users. If /hero.mp4 is missing
 * the image simply stays.
 */
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return;

    let idle: number | undefined;
    const start = () => {
      idle = window.setTimeout(() => setEnabled(true), 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (enabled) ref.current?.play().catch(() => {});
  }, [enabled]);

  if (!enabled) return null;

  return (
    <video
      ref={ref}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden
      onCanPlay={() => setReady(true)}
      onError={() => setEnabled(false)}
    />
  );
}
