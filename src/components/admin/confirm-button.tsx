"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConfirmButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "onClick" | "children"> {
  onConfirm: () => void;
  confirmLabel?: string;
  resetMs?: number;
  children: React.ReactNode;
}

export function ConfirmButton({
  onConfirm,
  confirmLabel = "Confirm?",
  resetMs = 2500,
  className,
  children,
  ...props
}: ConfirmButtonProps) {
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const handleClick = () => {
    if (!armed) {
      setArmed(true);
      timer.current = setTimeout(() => setArmed(false), resetMs);
      return;
    }
    clear();
    setArmed(false);
    onConfirm();
  };

  return (
    <Button
      type="button"
      variant="destructive"
      onClick={handleClick}
      {...props}
      className={cn(armed && "animate-pulse", className)}
    >
      {armed ? confirmLabel : children}
    </Button>
  );
}