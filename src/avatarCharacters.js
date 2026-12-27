export const AVATAR_CHARACTERS = [
  {
    id: "bit",
    label: "Bit",
    character: {
      name: "Bit",
      body: {
        primary: { type: "cube", width: 220, height: 205, depth: 195, roundness: 0.78 },
        nodes: [
          {
            color: "#e9e6df",
            followsHead: true,
            surface: { type: "cylinder", width: 16, height: 42, depth: 16, roundness: 0.5, morphRoundness: 0 },
            position: [0, -112, -4],
            rotation: [0, 0, 0],
          },
          {
            color: "#ff4f2e",
            followsHead: true,
            surface: { type: "cube", width: 34, height: 34, depth: 34, roundness: 0.55 },
            position: [0, -138, -4],
            rotation: [0, 12, 0],
          },
        ],
      },
      colors: { body: "#ff4f2e", eyes: "#0c0e10" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 2, opacity: 0.22 } },
      face: { eyes: { width: 1.08, height: 1.24, gap: 0.92, shiftY: -0.02 }, perspective: 3.4 },
    },
  },
  {
    id: "strobi",
    label: "Strobi",
    character: {
      name: "Strobi",
      body: {
        primary: { type: "sphere", width: 240, height: 240, depth: 240, roundness: 1 },
        nodes: [],
      },
      colors: { body: "#4f74f0", eyes: "#0c0e10" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.16 } },
      face: { eyes: { width: 1.05, height: 1.2, gap: 0.95, shiftY: 0 }, perspective: 3.4 },
    },
  },
  {
    id: "nova",
    label: "Nova",
    character: {
      name: "Nova",
      body: {
        primary: { type: "capsule", width: 205, height: 265, depth: 205, roundness: 1 },
        nodes: [],
      },
      colors: { body: "#4eb5c0", eyes: "#0c0e10" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.16 } },
      face: { eyes: { width: 1.0, height: 1.22, gap: 0.9, shiftY: -0.04 }, perspective: 3.3 },
    },
  },
  {
    id: "freddy",
    label: "Freddy",
    character: {
      name: "Freddy",
      body: {
        primary: { type: "cube", width: 215, height: 185, depth: 190, roundness: 0.65 },
        nodes: [
          {
            color: "#e27f54",
            followsHead: true,
            surface: { type: "sphere", width: 78, height: 78, depth: 72, roundness: 1 },
            position: [-84, -84, -14],
            rotation: [0, 0, 0],
          },
          {
            color: "#e27f54",
            followsHead: true,
            surface: { type: "sphere", width: 78, height: 78, depth: 72, roundness: 1 },
            position: [84, -84, -14],
            rotation: [0, 0, 0],
          },
          {
            color: "#e27f54",
            followsHead: true,
            surface: { type: "cube", width: 46, height: 26, depth: 40, roundness: 0.4 },
            position: [0, -96, -8],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: { body: "#e27f54", eyes: "#ffffff" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.18 } },
      face: { eyes: { width: 1.0, height: 1.2, gap: 0.9, shiftY: 0.02 }, perspective: 3.2 },
    },
  },
  {
    id: "cloudee",
    label: "Cloudee",
    character: {
      name: "Cloudee",
      body: {
        primary: { type: "sphere", width: 205, height: 175, depth: 190, roundness: 1 },
        nodes: [
          {
            color: "#c9ccd1",
            followsHead: true,
            surface: { type: "sphere", width: 112, height: 112, depth: 100, roundness: 1 },
            position: [-74, 18, -16],
            rotation: [0, 0, 0],
          },
          {
            color: "#c9ccd1",
            followsHead: true,
            surface: { type: "sphere", width: 116, height: 116, depth: 100, roundness: 1 },
            position: [74, 16, -16],
            rotation: [0, 0, 0],
          },
          {
            color: "#c9ccd1",
            followsHead: true,
            surface: { type: "sphere", width: 120, height: 120, depth: 105, roundness: 1 },
            position: [32, -52, -18],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: { body: "#c9ccd1", eyes: "#1b1d21" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.15 } },
      face: { eyes: { width: 1.02, height: 1.2, gap: 0.88, shiftY: 0.04 }, perspective: 3.2 },
    },
  },
  {
    id: "kirby",
    label: "Kirby",
    character: {
      name: "Kirby",
      body: {
        primary: { type: "sphere", width: 225, height: 220, depth: 220, roundness: 1 },
        nodes: [
          {
            color: "#f7b5d1",
            followsHead: true,
            surface: { type: "sphere", width: 72, height: 68, depth: 68, roundness: 1 },
            position: [-102, 24, -12],
            rotation: [0, 0, 0],
          },
          {
            color: "#f7b5d1",
            followsHead: true,
            surface: { type: "sphere", width: 72, height: 68, depth: 68, roundness: 1 },
            position: [102, 24, -12],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: { body: "#f7b5d1", eyes: "#2c3442" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.14 } },
      face: { eyes: { width: 1.0, height: 1.25, gap: 0.86, shiftY: -0.02 }, perspective: 3.4 },
    },
  },
  {
    id: "sunee",
    label: "Sunee",
    character: {
      name: "Sunee",
      body: {
        primary: { type: "sphere", width: 190, height: 190, depth: 190, roundness: 1 },
        nodes: [
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [0, -122, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [86, -86, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [122, 0, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [86, 86, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [0, 122, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [-86, 86, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [-122, 0, -16], rotation: [0, 0, 0] },
          { color: "#e6964c", followsHead: true, surface: { type: "sphere", width: 48, height: 48, depth: 48, roundness: 1 }, position: [-86, -86, -16], rotation: [0, 0, 0] },
        ],
      },
      colors: { body: "#e6964c", eyes: "#1b1612" },
      style: { outline: { enabled: true, color: "#0c0e10", width: 1.5, opacity: 0.14 } },
      face: { eyes: { width: 1.0, height: 1.22, gap: 0.9, shiftY: 0 }, perspective: 3.4 },
    },
  },
];
