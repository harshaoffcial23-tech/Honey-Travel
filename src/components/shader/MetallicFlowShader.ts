export const metallicVertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const metallicFragmentShader = `
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_scrollSpeed;
varying vec2 vUv;

float metallicNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float n = i.x + i.y * 57.0;
  return mix(
    fract(sin(n) * 43758.5453),
    fract(sin(n + 1.0) * 43758.5453),
    u.x
  );
}

float metallicFBM(vec2 p) {
  float sum = 0.0;
  float amp = 1.0;
  float freq = 1.0;
  for (int i = 0; i < 5; i++) {
    sum += amp * metallicNoise(p * freq);
    freq *= 2.0;
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec2 uv = vUv;
  uv.x += u_scrollSpeed * 0.02;
  float t = u_time * 0.15;
  float flow1 = metallicFBM(uv * 3.0 + vec2(t * 0.5, t * 0.3));
  float flow2 = metallicFBM(uv * 2.0 - vec2(t * 0.3, t * 0.5));
  float flow = flow1 * 0.6 + flow2 * 0.4;
  vec3 color1 = vec3(0.02, 0.02, 0.02);
  vec3 color2 = vec3(0.08, 0.08, 0.08);
  vec3 color3 = vec3(0.15, 0.15, 0.15);
  vec3 finalColor = mix(color1, color2, flow);
  finalColor = mix(finalColor, color3, flow2 * 0.3);
  finalColor += vec3(0.3, 0.3, 0.3) * smoothstep(0.4, 0.8, flow) * 0.15;
  gl_FragColor = vec4(finalColor, 1.0);
  #include <colorspace_fragment>
}
`;

export const particleVertexShader = `
uniform float u_time;
uniform vec2 u_mouse;
attribute float seed;
varying float vAlpha;

void main() {
  vec3 pos = position;
  float t = u_time * 0.1;
  pos.y += t + seed * 2.0;
  pos.y = mod(pos.y + 5.0, 10.0) - 5.0;
  pos.x += sin(t * 0.5 + seed * 6.28) * 0.3;
  pos.z += cos(t * 0.3 + seed * 6.28) * 0.3;

  // Mouse repulsion
  float mouseDistance = distance(pos.xz, u_mouse * 10.0);
  if (mouseDistance < 2.0) {
    vec2 repelDir = normalize(pos.xz - u_mouse * 10.0);
    float repelStrength = (2.0 - mouseDistance) * 0.3;
    pos.xz += repelDir * repelStrength;
  }

  vAlpha = 0.15 * (0.5 + 0.5 * sin(seed * 6.28 + t));
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = (2.0 + seed * 4.0) * (10.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const particleFragmentShader = `
varying float vAlpha;
void main() {
  float dist = length(gl_PointCoord - vec2(0.5));
  if (dist > 0.5) discard;
  float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
  gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
}
`;
