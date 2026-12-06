import { useEffect, useRef } from "react";

const NAME = "HARSHIT JAIN";
const GLYPHS = "░▒▓█#@%+*:.";

export default function IntroSequence({ onComplete }) {
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const finish = () => onCompleteRef.current?.();
    const timer = window.setTimeout(finish, 2100);
    const onKeyDown = (event) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className="intro-film" aria-label="Harshit Jain">
      <p className="intro-ascii" aria-hidden="true">{NAME.split("").map((letter, index) => (
        <span className="intro-cell" key={`${letter}-${index}`} style={{ "--cell-index": index }}>
          <span className="intro-scramble">{GLYPHS[(index * 7 + 3) % GLYPHS.length]}</span>
          <span className="intro-letter">{letter === " " ? "\u00a0" : letter}</span>
        </span>
      ))}</p>
      <span className="intro-accessible-name">Harshit Jain</span>
      <button className="film-skip" type="button" onClick={() => onCompleteRef.current?.()}>SKIP</button>
    </div>
  );
}
