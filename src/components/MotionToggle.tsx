"use client";
import { Pause, Play } from "lucide-react";
import { setRootFlag, useRootFlag } from "@/lib/useRootFlag";

/** Pauses the hero packets and diagram flows. Hidden when the system already asks for reduced motion. */
export function MotionToggle() {
  const paused = useRootFlag("motion", "off");
  return (
    <button type="button" className="icon-btn motion-reduce:hidden" onClick={() => setRootFlag("motion", paused ? "on" : "off")} aria-label={paused ? "Play animations" : "Pause animations"}>
      {paused ? <Play size={19} aria-hidden="true" /> : <Pause size={19} aria-hidden="true" />}
    </button>
  );
}
