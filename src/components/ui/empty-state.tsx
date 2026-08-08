"use client";

import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel = "Get Started",
  actionHref = "/products",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
        <Icon className="h-10 w-10 text-muted-foreground" />
      </div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-muted-foreground max-w-sm">{description}</p>
      <ButtonLink href={actionHref}>{actionLabel}</ButtonLink>
    </div>
  );
}
