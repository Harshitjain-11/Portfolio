import { useEffect, useReducer, useRef, useState } from "react";
import BitRobot from "./BitRobot.jsx";
import PortfolioChat from "./PortfolioChat.jsx";
import "./styles/bit.css";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function Mascot({ section, openProject }) {
  const [open, setOpen] = useState(false);
  const [replyCount, acknowledge] = useReducer(count => count + 1, 0);
  const [offset, setOffset] = useState(null);
  const container = useRef(null);
  const button = useRef(null);
  const dismiss = useRef(null);
  const drag = useRef(null);

  function close() {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const reset = () => setOffset(null);
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  useEffect(() => {
    if (!open) return;
    dismiss.current.focus({ preventScroll: true });
    const outside = event => {
      if (!container.current?.contains(event.target)) setOpen(false);
    };
    const escape = event => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0 || open) return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = { rect, x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event) {
    const start = drag.current;
    if (event.pointerId !== start?.id || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 6) return;
    start.moved = true;
    setOffset({
      left: clamp(start.rect.left + dx, 2, document.documentElement.clientWidth - start.rect.width - 2),
      top: clamp(start.rect.top + dy, 2, window.innerHeight - start.rect.height - 2),
    });
  }
  function toggle(event) {
    if (drag.current?.moved && event.detail !== 0) return;
    setOffset(null);
    setOpen(!open);
  }

  return (
    <div className="bit-guide" data-open={open || undefined} data-moved={offset ? "" : undefined}
      ref={container} style={offset ?? undefined}>
      <button type="button" className="bit-trigger" ref={button} aria-expanded={open}
        aria-haspopup="dialog" aria-label={open ? "Close portfolio assistant" : "Chat with Bit about Harshit"}
        onPointerDown={startDrag} onPointerMove={move} onClick={toggle}>
        <BitRobot section={section} open={open} moved={!!offset} replyCount={replyCount} />
      </button>
      <PortfolioChat open={open} dismiss={dismiss} close={close} onReply={acknowledge}
        navigate={() => setOpen(false)} showProject={project => { close(); openProject(project); }} />
    </div>
  );
}
