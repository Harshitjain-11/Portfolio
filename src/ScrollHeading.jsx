import { Fragment } from "react";

// Real words stay in reading order and wrap naturally at every breakpoint.
export default function ScrollHeading({ id, children }) {
  return <h2 id={id} className="scroll-heading">
    {children.split(" ").map((word, index) => <Fragment key={index}>
      {index > 0 && " "}
      <span className="word-mask"><span className="word-face">{word}</span></span>
    </Fragment>)}
  </h2>;
}
