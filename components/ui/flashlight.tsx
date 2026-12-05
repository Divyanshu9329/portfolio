"use client";

import { useEffect, useRef } from "react";

export function Flashlight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = lightRef.current;
    if (!light) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    let frame = 0;
    const move = (event: PointerEvent) => {
      const theme = document.documentElement.dataset.theme;
      if (event.pointerType !== "mouse" || !motion.matches || !(theme === "dark" || (!theme && systemDark.matches))) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        light.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        light.style.opacity = "1";
      });
    };

    const hide = () => {
      cancelAnimationFrame(frame);
      light.style.removeProperty("opacity");
    };

    window.addEventListener("pointermove", move, { passive: true, capture: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move, true);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <div className="cursor-flashlight" aria-hidden="true">
      <div ref={lightRef} className="cursor-flashlight-beam" />
    </div>
  );
}
