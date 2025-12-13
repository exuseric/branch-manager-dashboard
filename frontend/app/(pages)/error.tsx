"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function PageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 min-h-[400px]">
      <div className="flex flex-col items-center gap-4 rounded-lg border border-destructive/20 bg-destructive/5 p-8 max-w-md text-center">
        <AlertTriangle className="h-10 w-10 text-destructive" />
        <h2 className="text-xl font-semibold text-foreground">Failed to load dashboard</h2>
        <p className="text-sm text-muted-foreground">
          {error.message || "Unable to load the dashboard data. Please try again."}
        </p>
        <Button onClick={reset} variant="default" className="mt-2">
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </div>
    </div>
  );
}
