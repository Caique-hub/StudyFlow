"use client";

import { useEffect, useMemo, useState } from "react";

export default function Timer({ initialMinutes = 25, onComplete }) {
  const initialSeconds = useMemo(() => Math.max(1, Number(initialMinutes) || 25) * 60, [initialMinutes]);

  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIsRunning(false);
    setFinished(false);
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) return;

    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (secondsLeft !== 0) return;

    setIsRunning(false);
    setFinished(true);

    if (typeof onComplete === "function") {
      onComplete();
    }
  }, [secondsLeft, onComplete]);

  function start() {
    if (secondsLeft > 0) setIsRunning(true);
  }

  function pause() {
    setIsRunning(false);
  }

  function reset() {
    setIsRunning(false);
    setFinished(false);
    setSecondsLeft(initialSeconds);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="border rounded p-4 space-y-3">
      <div className="text-4xl font-mono text-center">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </div>

      {finished ? (
        <p className="text-center text-sm opacity-80">Session complete ✅</p>
      ) : (
        <p className="text-center text-sm opacity-80">
          {isRunning ? "Focus time…" : "Ready when you are."}
        </p>
      )}

      <div className="flex justify-center gap-3">
        {!isRunning ? (
          <button className="border rounded px-3 py-2 hover:bg-gray-50" onClick={start}>
            Start
          </button>
        ) : (
          <button className="border rounded px-3 py-2 hover:bg-gray-50" onClick={pause}>
            Pause
          </button>
        )}

        <button className="border rounded px-3 py-2 hover:bg-gray-50" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
