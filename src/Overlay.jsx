import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

// The native top layer manages focus, Escape and background inertness.
export default function Overlay({ label, className, onClose, children, onKeyDown }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    const body = document.body;
    const overflow = body.style.overflow;
    const root = document.documentElement;
    const rootOverflow = root.style.overflow;
    window.dispatchEvent(new Event("portfolio-scroll-lock"));
    body.style.overflow = root.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      body.style.overflow = overflow;
      root.style.overflow = rootOverflow;
      window.dispatchEvent(new Event("portfolio-scroll-unlock"));
    };
  }, []);

  return createPortal(
    <dialog ref={ref} className={`portfolio-dialog ${className}`} aria-label={label} data-lenis-prevent=""
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={onKeyDown}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      {children}
    </dialog>, document.body
  );
}
