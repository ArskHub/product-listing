"use client";

import { catchError, type ErrorInfo } from "next/error";
import { AlertIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";

function ResultsErrorFallback(_props: object, { retry }: ErrorInfo) {
  return (
    <StateMessage
      tone="error"
      icon={<AlertIcon className="size-6" />}
      title="We couldn't load products"
      description="The product service didn't respond. Check your connection and try again, or pick a different filter."
      action={<Button onClick={() => retry()}>Try again</Button>}
    />
  );
}

/**
 * Error boundary around the results only, so search, categories and
 * navigation stay usable when the products request fails.
 */
export const ResultsErrorBoundary = catchError(ResultsErrorFallback);
