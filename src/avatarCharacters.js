// Machine & Paper themed procedural avatar chassis presets
// Validated against @bible-strong/avatar-core character schema.

export function getThemedCharacters(theme = "dark") {
  const isLight = theme === "light";
  const accent = isLight ? "#be331b" : "#ff4f2e";
  const ink = isLight ? "#14120e" : "#0c0e10";
  const paper = isLight ? "#f6f3ea" : "#e9e6df";
  const graphite = isLight ? "#2a2722" : "#1d2227";

  return [
    {
      id: "bit",
      label: "Bit",
      character: {
        name: "Bit",
        body: {
          primary: { type: "cube", width: 214, height: 198, depth: 190, roundness: 0.72 },
          nodes: [
            {
              color: paper,
              followsHead: true,
              surface: { type: "cylinder", width: 14, height: 38, depth: 14, roundness: 0.5, morphRoundness: 0 },
              position: [0, -108, -4],
              rotation: [0, 0, 0],
            },
            {
              color: accent,
              followsHead: true,
              surface: { type: "cube", width: 30, height: 30, depth: 30, roundness: 0.45 },
              position: [0, -132, -4],
              rotation: [0, 12, 0],
            },
          ],
        },
        colors: { body: accent, eyes: ink },
        style: { outline: { enabled: true, color: ink, width: 2, opacity: isLight ? 0.25 : 0.35 } },
        face: { eyes: { width: 1.04, height: 1.22, gap: 0.9, shiftY: -0.02 }, perspective: 3.4 },
      },
    },
    {
      id: "orb",
      label: "Orb",
      character: {
        name: "Orb",
        body: {
          primary: { type: "sphere", width: 228, height: 228, depth: 228, roundness: 1 },
          nodes: [],
        },
        colors: { body: accent, eyes: ink },
        style: { outline: { enabled: true, color: ink, width: 2, opacity: isLight ? 0.22 : 0.32 } },
        face: { eyes: { width: 1.02, height: 1.2, gap: 0.92, shiftY: 0 }, perspective: 3.4 },
      },
    },
    {
      id: "node",
      label: "Node",
      character: {
        name: "Node",
        body: {
          primary: { type: "capsule", width: 196, height: 250, depth: 196, roundness: 1 },
          nodes: [],
        },
        colors: { body: paper, eyes: ink },
        style: { outline: { enabled: true, color: ink, width: 2.2, opacity: 0.32 } },
        face: { eyes: { width: 1.0, height: 1.22, gap: 0.88, shiftY: -0.04 }, perspective: 3.3 },
      },
    },
    {
      id: "stealth",
      label: "Stealth",
      character: {
        name: "Stealth",
        body: {
          primary: { type: "cube", width: 214, height: 196, depth: 190, roundness: 0.62 },
          nodes: [
            {
              color: accent,
              followsHead: true,
              surface: { type: "sphere", width: 34, height: 34, depth: 34, roundness: 1 },
              position: [0, -112, -4],
              rotation: [0, 0, 0],
            },
          ],
        },
        colors: { body: graphite, eyes: isLight ? "#f6f3ea" : "#ff4f2e" },
        style: { outline: { enabled: true, color: isLight ? ink : "#3a4248", width: 2, opacity: 0.45 } },
        face: { eyes: { width: 1.06, height: 1.2, gap: 0.9, shiftY: 0 }, perspective: 3.4 },
      },
    },
  ];
}
