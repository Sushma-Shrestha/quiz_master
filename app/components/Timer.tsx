"use client";

import { useEffect, useRef, useState } from "react";

interface TimerProps {
  seconds: number;
  onTimeUp: () => void;
}

export default function Timer({ seconds, onTimeUp }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, seconds));
  const firedRef = useRef(false);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (seconds <= 0) {
      if (!firedRef.current) {
        firedRef.current = true;
        onTimeUpRef.current();
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!firedRef.current) {
            firedRef.current = true;
            onTimeUpRef.current();
          }
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const percentage = seconds > 0 ? (timeLeft / seconds) * 100 : 0;
  const isWarning = timeLeft <= 5;

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          Time Remaining
        </span>
        <span
          className={`text-2xl font-bold ${isWarning ? "text-red-500 animate-pulse" : "text-blue-600"}`}
        >
          {timeLeft}s
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${
            isWarning ? "bg-red-500" : "bg-blue-600"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
