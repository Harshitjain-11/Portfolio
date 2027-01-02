// One indexed mesh for the shell, optics and joints. Duplicate the rim
// vertices on either side of each flat face to keep the bevels tangent.
function roundedMesh() {
  const vertices = [], indices = [];
  const steps = [-1, -.67, -.33, 0, 0, .33, .67, 1];
  for (let axis = 0; axis < 3; axis++) {
    for (const side of [-1, 1]) {
      for (let y = 0; y < steps.length; y++) {
        for (let x = 0; x < steps.length; x++) {
          const corner = [side, x < 4 ? -1 : 1, y < 4 ? -1 : 1];
          const normal = [side, steps[x], steps[y]];
          const length = Math.hypot(...normal);
          const n = vertices.length / 6;
          for (let i = 0; i < 3; i++) vertices.push(corner[(i + axis) % 3]);
          for (let i = 0; i < 3; i++) vertices.push(normal[(i + axis) % 3] / length);
          if (!x || !y) continue;
          const prev = n - steps.length;
          indices.push(prev - 1, prev, n, prev - 1, n, n - 1);
        }
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

const vertexSource = `
  attribute vec3 corner, normal;
  uniform vec3 halfSize, offset, origin;
  uniform float radius;
  uniform mat3 joint, rotation;
  varying vec3 N;
  void main() {
    vec3 r = min(halfSize, vec3(radius));
    vec3 p = (halfSize - r) * corner + normal * r;
    N = rotation * joint * (normal / r);
    p = origin + rotation * (offset + joint * p);
    gl_Position = vec4(p.x / 48., (p.y - 52.) / 52., -p.z / 110., 1.);
  }
`;
const fragmentSource = `
  precision mediump float;
  uniform vec4 finish;
  varying vec3 N;
  void main() {
    vec3 n = normalize(N);
    vec3 v = reflect(vec3(0., 0., -1.), n);
    float diffuse = max(0., dot(n, normalize(vec3(-.52, .74, .52))));
    float key = smoothstep(.48, .96, v.y - v.x * .32);
    float edge = pow(1. - abs(n.z), 3.);
    float strip = smoothstep(.83, 1., dot(v, normalize(vec3(.84,.22,.48))));
    float bounce = smoothstep(.55, 1., -v.y);
    vec3 light = vec3(.34, .38, .43) * (key + .9 * strip + .7 * edge)
      + vec3(.22, .18, .15) * bounce;
    vec3 color = finish.rgb * (.52 + .72 * diffuse) + light * finish.a;
    gl_FragColor = vec4(finish.a < 0. ? finish.rgb : color, 1.);
  }
`;

export function createBitRenderer(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  const vertices = gl.createBuffer(), elements = gl.createBuffer();
  const dispose = () => {
    gl.deleteBuffer(vertices);
    gl.deleteBuffer(elements);
    gl.deleteProgram(program);
  };
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const mesh = roundedMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  for (const [name, offset] of [["corner", 0], ["normal", 12]]) {
    const attribute = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 24, offset);
  }
  const uniforms = {};
  for (const name of ["origin", "rotation", "offset", "halfSize", "radius", "joint", "finish"]) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }

  // Columns of the local yaw / pitch / roll basis.
  function rotate(location, yaw, pitch, roll) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const a = Math.cos(pitch), b = Math.sin(pitch);
    const u = Math.cos(roll), v = Math.sin(roll);
    gl.uniformMatrix3fv(location, false, [
      c*u+s*b*v, a*v, -s*u+c*b*v,
      -c*v+s*b*u, a*u, s*v+c*b*u,
      s*a, -b, c*a,
    ]);
  }
  function begin() {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }
  function group(y, yaw, pitch = 0, roll = 0) {
    gl.uniform3f(uniforms.origin, 0, y, 0);
    rotate(uniforms.rotation, yaw, pitch, roll);
  }
  function part(finish, x, y, z, width, height, depth, radius, roll = 0, pitch = 0) {
    gl.uniform3f(uniforms.offset, x, y, z);
    gl.uniform3f(uniforms.halfSize, width / 2, height / 2, depth / 2);
    gl.uniform1f(uniforms.radius, radius);
    gl.uniform4fv(uniforms.finish, finish);
    rotate(uniforms.joint, 0, pitch, roll);
    gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
  }
  return { begin, group, part, dispose };
}
