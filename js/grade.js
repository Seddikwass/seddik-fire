// Cinema look, applied last: colour grade (warm light, teal shadows), soft contrast,
// vignette, a touch of lens fringe at the edges and light film grain.
export const GradeShader = {
  name: 'GradeShader',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVig: { value: 0.32 },
    uGrain: { value: 0.035 },
    uWarm: { value: 0.5 },   // 0 night (cool) .. 1 golden hour (warm)
    uSat: { value: 1.08 },
    uFringe: { value: 0.0016 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain, uWarm, uSat, uFringe;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 off = d * uFringe * r2 * 8.0;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat);                                   // saturation
      vec3 sh = mix(vec3(0.92, 1.0, 1.06), vec3(0.96, 1.0, 1.04), uWarm); // teal-ish shadows
      vec3 hi = mix(vec3(0.98, 1.0, 1.04), vec3(1.07, 1.0, 0.9), uWarm); // warm highlights
      c *= mix(sh, hi, smoothstep(0.15, 0.85, l));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);                    // soft S-curve
      c *= 1.0 - uVig * smoothstep(0.08, 0.55, r2 * 1.6);           // vignette
      c += (hash(vUv * 1000.0 + fract(uTime * 7.1)) - 0.5) * uGrain; // grain
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
};
