import { useEffect } from "react";

/**
 * One delegated pointer listener that feeds the cursor position to the
 * nearest `.spotlight` element as --mx / --my (used by its ::before glow).
 */
export default function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return undefined;

    const onMove = (event) => {
      const card = event.target instanceof Element ? event.target.closest(".spotlight") : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}
