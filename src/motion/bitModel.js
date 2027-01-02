// RGB + reflection strength. Negative strength marks a self-lit surface.
const titanium = [.87, .86, .82, .91];
const nickel = [.48, .49, .5, 1.16];
const graphite = [.155, .17, .19, .83];
const gasket = [.036, .039, .044, .29];
const lens = [.014, .024, .036, .56];
const porcelain = [1, .995, .96, -1];
const signal = [1, .27, .105, -1];
const anodized = [.89, .22, .09, .63];

// The same parts move between a compact position, surveying the work,
// and a wider, angled instrument configuration in the technical sections.
export const poses = {
  top:         { deploy: .08, optics: 0 },
  projects:    { deploy: .82, optics: 1 },
  services:    { deploy: .45, optics: .15 },
  stack:       { deploy: 1,   optics: -1 },
  about:       { deploy: .15, optics: 0 },
  credentials: { deploy: .66, optics: 1 },
  contact:     { deploy: .34, optics: 0 },
};

// Connect two joint centres with a rounded strut. The model's local -Y
// axis points along each limb before shoulder and elbow articulation.
function strut(part, paint, a, b, width) {
  const [x, y, z] = a;
  const dx = b[0] - x, dy = b[1] - y, dz = b[2] - z;
  const length = Math.hypot(dx, dy, dz);
  part(paint, x + dx / 2, y + dy / 2, z + dz / 2, width, length + 2, width,
    width * .45, Math.asin(dx / length), Math.atan2(-dz, -dy));
}

function waveArm(part, shell, wave, wrist) {
  const elbow = [26 + 4 * wave, 0, 8 + 12 * wave];
  const angle = wave * (2.93 + wrist);
  const hand = [elbow[0] + Math.sin(angle) * 12, -Math.cos(angle) * 14, 11 + 17 * wave];
  strut(part, graphite, [19, 6, 0], elbow, 8);
  part(anodized, ...elbow, 10, 10, 10, 5);
  strut(part, shell, elbow, hand, 8);
  const tilt = wrist * wave;
  part(graphite, ...hand, 10, 10, 6, 3, tilt);
  for (const finger of [-1, 0, 1]) {
    part(shell, hand[0] + finger * 3 - 5 * Math.sin(tilt), hand[1] + 5 * Math.cos(tilt),
      hand[2] + 1, 2.6, finger === 0 ? 8 : 6, 4, 1, tilt - finger * .1);
  }
}

function runningLeg(part, shell, side, run, stride) {
  const hip = [side * 8, -6, 0];
  const knee = [side * 9, -6 - run * 9, 4 * run + stride * 7];
  const heel = [side * 10, -6 - run * 19 + Math.max(0, -stride) * 7, stride * 16];
  strut(part, graphite, hip, knee, 8);
  strut(part, shell, knee, heel, 7);
  part(graphite, heel[0], heel[1], heel[2] + 3, 11, 6, 15, 3, 0, -.4 * stride);
}

export function drawBit(renderer, state) {
  const { begin, group, part } = renderer;
  const { yaw, pitch, deploy, optics, lift, turn, dark, wave, wrist, run, stride } = state;
  const shell = dark ? titanium : nickel;
  const trim = dark ? nickel : titanium;
  begin();

  // The collar and torso trail the head. The articulated outriggers slide
  // out of their recessed mounts before rotating upward.
  group(34 + lift, yaw * (.36 + run) + turn, pitch * .14 + run * .12);
  part(gasket, 0, 13, 0, 19, 19, 18, 8);
  part(anodized, 0, 14, 0, 21, 3, 21, 10);
  part(graphite, 0, 1, 0, 39, 24, 27, 10);
  part(gasket, 0, -11, 0, 23, 6, 20, 9);
  part(signal, 0, -14, 0, 14, 1.6, 13, 6);
  part(shell, 0, -1, 6, 34, 22, 23, 9);
  part(gasket, 0, 1, 16, 14, 10, 4, 4);
  part(signal, 0, 1, 18.2, 8, 2.4, 1, .5);

  for (const side of [-1, 1]) {
    if (run > .01) runningLeg(part, shell, side, run, stride * side);
    if (side === 1 && wave > .02) {
      waveArm(part, shell, wave, wrist);
      continue;
    }
    const spread = deploy * (1 - run);
    const x = (23 + spread * 7) * side;
    const y = 1 + spread * 6;
    const angle = side * (.18 + spread * .61);
    const swing = -side * stride;
    part(gasket, side * 21, 4, 0, 17, 8, 11, 3);
    part(graphite, x, y, swing * 8, 13, 25, 18, 6, angle, -swing);
    part(shell, x, y + 1, 2 + swing * 8, 12, 22, 17, 6, angle, -swing);
    part(anodized, x + side, y - 1 + 9 * Math.sin(swing), 10.1 * Math.cos(swing) + swing * 8,
      3, 12, 1.7, 1.4, angle, -swing);
  }

  // The visor briefly resolves into a signal trace with each answer.
  const { pulse, phase } = state;
  group(70 + lift, yaw + turn, pitch + .14 * pulse, -turn * .12 + wave * .08 - stride * .04);
  part(graphite, 0, 0, -3, 59, 42, 40, 16);
  part(shell, 0, 1, 1, 60, 42, 40, 16);
  part(trim, 0, 1, 7, 58, 38, 33, 14);
  part(gasket, 0, 0, 10, 56, 34, 30, 13);
  part(lens, 0, 0, 13, 53, 30, 27, 13);
  part(graphite, 0, 21.8, 0, 14, 1.6, 14, 3);
  part(signal, 0, 22.7, 2, 6, .8, 3, 1);

  for (const side of [-1, 1]) {
    part(gasket, side * 30, 0, -1, 7, 24, 24, 12);
    part(anodized, side * 33, 0, -1, 4, 21, 21, 10);
    part(trim, side * 35, 0, -1, 4, 16, 16, 8);
    part(graphite, side * 37, 0, -1, 2, 9, 9, 4);
    // Two optical blades close into a scanner or hinge into chevrons.
    const scan = Math.max(0, optics) * (1 - pulse);
    const bend = Math.max(0, -optics) * (1 - pulse);
    const x = side * (10 - scan * 1.8 + pulse * 4) + yaw * 3.4;
    const y = -pitch * 4;
    for (const half of [-1, 1]) {
      part(scan > .65 ? signal : porcelain, x, y + half * (3.1 - scan * 2.45 - pulse * 2), 26.9,
        5 + scan * 8, 7.4 - scan * 4.8 - pulse * 3, 1.8, 2, half * side * bend * .8);
    }
  }
  if (pulse > .05) {
    for (const bar of [-1, 0, 1]) {
      const level = 10 + 5 * Math.cos(phase + bar * 2);
      part(signal, bar * 6 + yaw * 3.4, -pitch * 4, 26.9, 4 * pulse, level * pulse, 1.8, 2);
    }
  }
}
