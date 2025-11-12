"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * Interactive Counter - demonstrates client-side interactivity
 */
export function Counter({ initialCount = 0 }: { initialCount?: number }) {
  const [count, setCount] = useState(initialCount);

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle>Interactive Counter</CardTitle>
        <CardDescription>Demonstrates client-side interactivity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setCount((prev) => prev - 1)}
            aria-label="Decrease count"
          >
            -
          </Button>
          <span className="text-4xl font-bold tabular-nums">{count}</span>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setCount((prev) => prev + 1)}
            aria-label="Increase count"
          >
            +
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Note: Interactivity requires client-side JavaScript
        </p>
      </CardContent>
    </Card>
  );
}
