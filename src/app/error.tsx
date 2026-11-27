"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { AlertIcon } from "@/components/ui/icons";
import { StateMessage } from "@/components/ui/state-message";

/** Fallback for unexpected errors anywhere below the root layout (e.g. product detail). */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StateMessage
      tone="error"
      icon={<AlertIcon className="size-6" />}
      title="Something went wrong"
      description="We couldn't load this page. The product service may be temporarily unavailable."
      action={
        <>
          <Button onClick={() => retry()}>Try again</Button>
          <ButtonLink variant="secondary" href="/">
            Back to products
          </ButtonLink>
        </>
      }
    />
  );
}
