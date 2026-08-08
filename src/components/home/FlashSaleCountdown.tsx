"use client";

import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetTime: number): TimeLeft {
  const difference = targetTime - Date.now();
  if (difference <= 0) return { hours: 0, minutes: 0, seconds: 0 };
  return {
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white shadow-lg flex items-center justify-center">
        <span className="text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-white/70 mt-2">
        {label}
      </span>
    </div>
  );
}

export function FlashSaleCountdown() {
  const [targetTime] = useState(() => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    return end.getTime();
  });

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => setTimeLeft(calculateTimeLeft(targetTime));
    const initialTimer = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(timer);
    };
  }, [targetTime]);

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="flex items-center gap-1.5 text-red-500">
        <Zap className="h-4 w-4 fill-red-500" />
        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
          Ends in
        </span>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <TimeBlock value={timeLeft.hours} label="Hrs" />
        <span className="text-xl font-bold text-white/50 self-start mt-4">:</span>
        <TimeBlock value={timeLeft.minutes} label="Min" />
        <span className="text-xl font-bold text-white/50 self-start mt-4">:</span>
        <TimeBlock value={timeLeft.seconds} label="Sec" />
      </div>
    </div>
  );
}
