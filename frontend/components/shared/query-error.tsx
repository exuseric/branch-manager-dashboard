"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface QueryErrorProps {
  error: Error;
  reset: () => void;
  title?: string;
}

export function QueryError({ error, reset, title = "Failed to load data" }: QueryErrorProps) {
  const isNetworkError = error.message.includes("fetch") || error.message.includes("network");
  const errorMessage = isNetworkError
    ? "Unable to connect to the server. Please check your connection."
    : error.message || "An error occurred while fetching data.";

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6 rounded-lg border border-destructive/20 bg-destructive/5">
      <AlertTriangle className="h-8 w-8 text-destructive" />
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{errorMessage}</p>
      </div>
      <Button onClick={reset} variant="default" size="sm">
        <RefreshCw className="mr-2 h-4 w-4" />
        Retry
      </Button>
    </div>
  );
}
