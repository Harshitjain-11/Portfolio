export default function SystemDiagram({ project }) {
  return <div className="system-diagram" role="img" aria-label={`${project.name} architecture: ${project.architecture.join(" to ")}`}>
    <span className="diagram-label">SYSTEM FLOW / {project.number}</span>
    <div className="diagram-flow" aria-hidden="true">
      {project.architecture.map((node, index) => <div className="diagram-node" key={node}>
        <span className="diagram-index">0{index + 1}</span><strong>{node}</strong>
      </div>)}
    </div>
  </div>;
}
