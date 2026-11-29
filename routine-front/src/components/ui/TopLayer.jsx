import { useEffect, useRef } from "react";

/**
 * Keeps its children above open windows. A modal <dialog> sits in the
 * browser's top layer, over any z-index, so the custom cursor and the toasts
 * ended up behind it. This wrapper is a transparent full-screen popover (also
 * in the top layer) that moves back to the front whenever a dialog opens.
 * Clicks pass through it (children that need them set pointer-events-auto).
 * Browsers without popovers just render it in place (html.no-top-layer).
 */
export function TopLayer({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof el.showPopover !== "function") {
      document.documentElement.classList.add("no-top-layer");
      return undefined;
    }
    const raise = () => {
      if (el.matches(":popover-open")) el.hidePopover();
      el.showPopover();
    };
    raise();
    // Newest in the top layer is drawn last: come back on top after each dialog opens.
    const observer = new MutationObserver((records) => {
      if (records.some((r) => r.target instanceof HTMLDialogElement && r.target.open)) raise();
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      observer.disconnect();
      if (el.matches(":popover-open")) el.hidePopover();
    };
  }, []);

  return (
    <div ref={ref} popover="manual" className="top-layer">
      {children}
    </div>
  );
}
