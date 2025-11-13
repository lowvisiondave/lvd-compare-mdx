"use client";

import { useEffect, useState } from "react";

interface PerformanceMetricsProps {
  className?: string;
  color?: "blue" | "purple";
}

export function PerformanceMetrics({ className = "", color = "blue" }: PerformanceMetricsProps) {
  const [metrics, setMetrics] = useState<{
    firstContentfulPaint?: number;
    timeToInteractive?: number;
  }>({});

  useEffect(() => {
    if (typeof window === "undefined" || !window.performance) {
      return;
    }

    const navigation = window.performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming;

    if (!navigation) {
      return;
    }

    // Measure First Contentful Paint
    const paintEntries = window.performance.getEntriesByType("paint");
    const fcp = paintEntries.find((entry) => entry.name === "first-contentful-paint");

    if (fcp) {
      setMetrics((prev) => ({
        ...prev,
        firstContentfulPaint: fcp.startTime - navigation.fetchStart,
      }));
    } else if ("PerformanceObserver" in window) {
      const observer = new PerformanceObserver((list) => {
        const fcpEntry = list.getEntries().find((entry) => entry.name === "first-contentful-paint");
        if (fcpEntry) {
          setMetrics((prev) => ({
            ...prev,
            firstContentfulPaint: fcpEntry.startTime - navigation.fetchStart,
          }));
          observer.disconnect();
        }
      });
      observer.observe({ entryTypes: ["paint"] });
    }

    // Measure Time to Interactive - wait for next frame to ensure all content has rendered/hydrated
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const tti = performance.now() - navigation.fetchStart;
        setMetrics((prev) => ({
          ...prev,
          timeToInteractive: tti,
        }));
      });
    });
  }, []);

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
