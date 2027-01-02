import { ArrowUpRight } from "lucide-react";

const steps = [
  {
    title: "Scope the user problem",
    guides: "M16 56H184M100 4V108M40 10V102M160 10V102",
    drawing: "M40 38V14H66M134 14H160V38M160 74V98H134M66 98H40V74 M100 25a31 31 0 1 1-.01 0 M100 38a18 18 0 1 1-.01 0",
    signal: "M95 51h10v10H95z",
  },
  {
    title: "Map the data and system",
    guides: "M24 6V106M100 6V106M176 6V106M8 20H192M8 92H192",
    drawing: "M34 56H65L90 20H105M65 56L90 92H105M125 20H135L160 56H166M125 92H135L160 56 M14 46h20v20H14zM105 10h20v20h-20zM105 82h20v20h-20zM166 46h20v20h-20z",
    signal: "M60 51h10v10H60zM155 51h10v10h-10z",
  },
  {
    title: "Build in reviewable slices",
    guides: "M100 0V112M28 16V96M172 16V96M8 56H192",
    drawing: "M28 34L100 8L172 34L100 60Z M28 34V43L100 69L172 43V34 M100 60V69 M44 49L28 55L100 81L172 55L156 49 M44 61L28 67L100 93L172 67L156 61 M28 67V76L100 102L172 76V67M100 93V102",
    signal: "M81 34L100 27L119 34L100 41Z",
  },
  {
    title: "Test, deploy, and hand over",
    guides: "M12 56H188M100 0V112M22 14H178M22 98H178",
    drawing: "M100 14a42 42 0 1 1-.01 0M100 23a33 33 0 1 1-.01 0 M23 42h23M8 56h50M23 70h23M148 42h25M142 56h50M148 70h25",
    signal: "M79 56L84 51L95 62L117 40L122 45L95 72Z",
  },
];

export default function DeliveryProcess() {
  return (
    <div className="process-pin" role="group" aria-label="Four-step delivery process">
      <div className="process-caption">
        <h3>How I work.</h3>
        <a className="btn-primary" href="#contact">Start a project <ArrowUpRight size={16} /></a>
      </div>
      <div className="process-track">
        <ol className="process-strip">
          {steps.map(({ title, guides, drawing, signal }, index) => (
            <li key={title} className="process-step">
              <span aria-hidden="true">0{index + 1}</span>
              <svg viewBox="0 0 200 112" fill="none" aria-hidden="true">
                <path d={guides} className="process-guides" strokeDasharray="2 4" />
                <path d={drawing} className="process-drawing" pathLength="1" />
                <path d={signal} className="process-signal" />
              </svg>
              <strong>{title}</strong>
            </li>
          ))}
        </ol>
        <div className="process-progress" aria-hidden="true" />
      </div>
    </div>
  );
}
