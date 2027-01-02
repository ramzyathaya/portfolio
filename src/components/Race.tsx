"use client";
import { useEffect, useState } from "react";

type Lane = { label: string; seconds: number; failed?: boolean };

/** Two recovery times at true scale. The button replays them in real time. */
export function Race({ lanes }: { lanes: Lane[] }) {
  const total = Math.max(...lanes.map((l) => l.seconds));
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(total);

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const seconds = Math.max(0, (now - start) / 1000);
      setElapsed(Math.min(seconds, total));
      if (seconds < total) frame = requestAnimationFrame(tick);
      else setRunning(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, total]);

  const toggle = () => {
    setElapsed(running ? total : 0);
    setRunning(!running);
  };

  return (
    <div className="race">
      <dl>
        {lanes.map(({ label, seconds, failed }) => {
          const shown = Math.min(elapsed, seconds);
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="track"><i className={failed ? "bad" : "good"} style={{ width: `${(shown / total) * 100}%` }} /></dd>
              <dd className="time">{shown.toFixed(2)} s</dd>
            </div>
          );
        })}
      </dl>
      <button type="button" onClick={toggle}>{running ? "Stop and show the result" : `Replay in real time, ${Math.round(total)} s`}</button>
    </div>
  );
}
