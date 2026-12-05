"use client";

import type { PointerEvent, ReactNode } from "react";

const tiltPreference = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function tiltPortrait(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia(tiltPreference).matches) return;

  const stage = event.currentTarget;
  const { left, top, width, height } = stage.getBoundingClientRect();
  const x = (event.clientX - left) / width - 0.5;
  const y = (event.clientY - top) / height - 0.5;
  stage.style.setProperty("--portrait-x", `${-y * 10}deg`);
  stage.style.setProperty("--portrait-y", `${x * 12}deg`);
}

function resetTilt(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--portrait-x");
  event.currentTarget.style.removeProperty("--portrait-y");
}

export function PortraitTilt({ children }: { children: ReactNode }) {
  return (
    <div
      className="portrait-stage"
      onPointerMove={tiltPortrait}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div className="portrait-plane">{children}</div>
    </div>
  );
}
