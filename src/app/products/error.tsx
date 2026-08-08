"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/button-link";

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-20 text-center space-y-6">
      <div className="text-6xl font-bold text-destructive/20">!</div>
      <h1 className="text-2xl font-bold">Product Error</h1>
      <p className="text-muted-foreground max-w-md mx-auto">
        We couldn&apos;t load this product. Please try again.
      </p>
      <div className="flex gap-4 justify-center">
        <ButtonLink href="/products" onClick={() => reset()}>
          Back to Products
        </ButtonLink>
      </div>
    </div>
  );
}
