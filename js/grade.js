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
    uFringe: { value: 0.0008 },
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
      vec3 sh = mix(vec3(0.95, 1.0, 1.04), vec3(0.98, 1.0, 1.02), uWarm); // teal-ish shadows
      vec3 hi = mix(vec3(0.98, 1.0, 1.04), vec3(1.07, 1.0, 0.9), uWarm); // warm highlights
      c *= mix(sh, hi, smoothstep(0.15, 0.85, l));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);                    // soft S-curve
      c *= 1.0 - uVig * smoothstep(0.08, 0.55, r2 * 1.6);           // vignette
      c += (hash(vUv * 1000.0 + fract(uTime * 7.1)) - 0.5) * uGrain; // grain
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
};

// Passe « cinéma » : rayons de soleil à travers les bâtiments et les palmiers (god rays),
// flou de vitesse radial au volant, et léger mirage de chaleur au-dessus de l'horizon dans le Sud.
export const CinemaShader = {
  name: 'CinemaShader',
  uniforms: {
    tDiffuse: { value: null },
    uSun: { value: null }, // vec2, set at runtime
    uSunVis: { value: 0 },
    uRays: { value: 0.9 },
    uBlur: { value: 0 },
    uHeat: { value: 0 },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uSunVis, uRays, uBlur, uHeat, uTime;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      if (uHeat > 0.001) { float band = smoothstep(0.30, 0.48, uv.y) * (1.0 - smoothstep(0.5, 0.62, uv.y));
        uv.x += sin(uv.y * 140.0 + uTime * 5.0) * 0.0011 * uHeat * band; uv.y += cos(uv.x * 90.0 + uTime * 4.0) * 0.0006 * uHeat * band; }
      vec3 c = texture2D(tDiffuse, uv).rgb;
      if (uSunVis > 0.01) {
        vec2 d = (uv - uSun) * (0.9 / 32.0); vec2 p = uv; float decay = 1.0; vec3 acc = vec3(0.0);
        for (int i = 0; i < 32; i++) { p -= d; vec3 s = texture2D(tDiffuse, clamp(p, 0.001, 0.999)).rgb; float l = max(0.0, dot(s, vec3(0.3, 0.59, 0.11)) - 0.72); acc += s * l * decay; decay *= 0.955; }
        float fall = 1.0 - smoothstep(0.0, 0.9, distance(uv, uSun));
        c += acc * (uRays * uSunVis * 0.11) * (0.35 + 0.65 * fall) * vec3(1.0, 0.86, 0.62);
      }
      if (uBlur > 0.001) {
        vec2 dir = uv - 0.5; vec3 acc = c;
        for (int i = 1; i <= 8; i++) acc += texture2D(tDiffuse, uv - dir * uBlur * float(i) / 8.0).rgb;
        c = mix(c, acc / 9.0, smoothstep(0.12, 0.55, length(dir)));
      }
      gl_FragColor = vec4(c, 1.0);
    }`,
};
