import { useEffect, useRef } from "react";

export function useCrosshair<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const readout = el.querySelector<HTMLElement>(".coords-readout");
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        el.style.setProperty("--cx", `${x.toFixed(0)}px`);
        el.style.setProperty("--cy", `${y.toFixed(0)}px`);
        if (readout) {
          readout.textContent = `X ${x.toFixed(0).padStart(4, "0")} · Y ${y.toFixed(0).padStart(4, "0")}`;
        }
      });
    };

    el.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return ref;
}
