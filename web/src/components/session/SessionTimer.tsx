"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatTimer, formatPrice } from "@/lib/format";
import { CURRENCY_SYMBOL } from "@/lib/constants";

interface SessionTimerProps {
  pricePerMinute: number;
  expertName: string;
  onSessionEnd?: (totalSeconds: number, totalCost: number) => void;
}

export function SessionTimer({
  pricePerMinute,
  expertName,
  onSessionEnd,
}: SessionTimerProps) {
  const [status, setStatus] = useState<"idle" | "running" | "paused" | "ended">("idle");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentCost = (elapsedSeconds / 60) * pricePerMinute;

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    intervalRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  }, [stopTimer]);

  const handleStart = () => {
    setStatus("running");
    startTimer();
  };

  const handlePause = () => {
    setStatus("paused");
    stopTimer();
  };

  const handleResume = () => {
    setStatus("running");
    startTimer();
  };

  const handleEnd = () => {
    stopTimer();
    setStatus("ended");
    onSessionEnd?.(elapsedSeconds, currentCost);
  };

  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  return (
    <Card className="text-center">
      <p className="text-sm text-muted mb-2">שיחה עם {expertName}</p>

      {/* Timer Display */}
      <div className="text-5xl font-mono font-bold my-6 tabular-nums">
        {formatTimer(elapsedSeconds)}
      </div>

      {/* Cost Display */}
      <div className="mb-6">
        <p className="text-sm text-muted">עלות נוכחית</p>
        <p className="text-2xl font-bold text-primary">
          {formatPrice(currentCost)}
        </p>
        <p className="text-xs text-muted mt-1">
          {CURRENCY_SYMBOL}{pricePerMinute} לדקה
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-3 justify-center">
        {status === "idle" && (
          <Button size="lg" onClick={handleStart}>
            התחל שיחה
          </Button>
        )}
        {status === "running" && (
          <>
            <Button variant="outline" size="lg" onClick={handlePause}>
              השהה
            </Button>
            <Button variant="danger" size="lg" onClick={handleEnd}>
              סיים שיחה
            </Button>
          </>
        )}
        {status === "paused" && (
          <>
            <Button size="lg" onClick={handleResume}>
              המשך
            </Button>
            <Button variant="danger" size="lg" onClick={handleEnd}>
              סיים שיחה
            </Button>
          </>
        )}
        {status === "ended" && (
          <div className="text-center">
            <p className="text-success font-semibold mb-2">השיחה הסתיימה</p>
            <p className="text-sm text-muted">
              סה&quot;כ: {formatTimer(elapsedSeconds)} | עלות: {formatPrice(currentCost)}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
