"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface PerformanceMetricsProps {
  className?: string;
  color?: "blue" | "purple";
}

export function PerformanceMetrics({ className = "", color = "blue" }: PerformanceMetricsProps) {
  const [metrics, setMetrics] = useState<{
    firstContentfulPaint?: number;
    timeToInteractive?: number;
  }>({});
  const pathname = usePathname();
  const previousPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.performance) {
      return;
    }

    // Record mount time for this navigation
    const mountTime = performance.now();
    const isClientSideNavigation = previousPathnameRef.current !== null && previousPathnameRef.current !== pathname;
    previousPathnameRef.current = pathname;

    // Check if this is initial page load or client-side navigation
    const navigation = window.performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming;

    // If navigation exists and mount time is close to loadEventEnd, it's likely initial load
    // Otherwise, it's a client-side navigation
    const isInitialLoad = navigation && mountTime < navigation.loadEventEnd + 500;
    const startTime = isInitialLoad && navigation ? navigation.fetchStart : mountTime;

    // Reset metrics for new navigation
    setMetrics({});

    // Measure First Contentful Paint
    if (isInitialLoad && navigation) {
      // For initial load, use standard paint timing
      const paintEntries = window.performance.getEntriesByType("paint");
      const fcp = paintEntries.find((entry) => entry.name === "first-contentful-paint");

      if (fcp) {
        setMetrics((prev) => ({
          ...prev,
          firstContentfulPaint: fcp.startTime - startTime,
        }));
      } else if ("PerformanceObserver" in window) {
        const observer = new PerformanceObserver((list) => {
          const fcpEntry = list.getEntries().find((entry) => entry.name === "first-contentful-paint");
          if (fcpEntry) {
            setMetrics((prev) => ({
              ...prev,
              firstContentfulPaint: fcpEntry.startTime - startTime,
            }));
            observer.disconnect();
          }
        });
        observer.observe({ entryTypes: ["paint"] });
      }
    } else {
      // For client-side navigation, measure paint relative to mount
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const paintTime = performance.now() - mountTime;
          setMetrics((prev) => ({
            ...prev,
            firstContentfulPaint: paintTime,
          }));
        });
      });
    }

    // Measure Time to Interactive - wait for next frame to ensure all content has rendered/hydrated
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const tti = performance.now() - startTime;
        setMetrics((prev) => ({
          ...prev,
          timeToInteractive: tti,
        }));
      });
    });
  }, [pathname]); // Re-run when pathname changes (client-side navigation)

  const textColor = color === "purple" ? "text-purple-200" : "text-blue-200";

  return (
    <div
      className={`space-y-0.5 text-xs font-mono ${textColor} ${className}`}
      style={{ minHeight: "2rem" }}
    >
      <div
        style={{
          opacity: metrics.firstContentfulPaint !== undefined ? 1 : 0,
          transition: "opacity 0.2s ease-in",
        }}
      >
        First paint: {metrics.firstContentfulPaint?.toFixed(0) ?? "—"}ms
      </div>

      <div
        style={{
          opacity: metrics.timeToInteractive !== undefined ? 1 : 0,
          transition: "opacity 0.2s ease-in",
        }}
      >
        Time to interactive: {metrics.timeToInteractive?.toFixed(0) ?? "—"}ms
      </div>
    </div>
  );
}
