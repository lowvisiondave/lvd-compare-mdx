"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface PerformanceMonitorProps {
  children: ReactNode;
  route: "server" | "client";
}

export function PerformanceMonitor({ children, route }: PerformanceMonitorProps) {
  const startTimeRef = useRef<number>(performance.now());
  const mountedRef = useRef(false);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const measurePerformance = () => {
      const endTime = performance.now();
      const renderTime = endTime - startTimeRef.current;

      console.log(`[${route.toUpperCase()}] Render time: ${renderTime.toFixed(2)}ms`);

      if (typeof window !== "undefined") {
        (window as { __mdxPerf?: Record<string, number> }).__mdxPerf = {
          ...(window as { __mdxPerf?: Record<string, number> }).__mdxPerf,
          [route]: renderTime,
        };
      }
    };

    requestAnimationFrame(() => {
      setTimeout(measurePerformance, 0);
    });
  }, [route]);

  return <>{children}</>;
}
