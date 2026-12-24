/**
 * The drawn video: blue hour from a train window. A lake with hills behind it, and beside the track a line of poles
 * carrying one wire per caption line.
 *
 * Everything is placed in units of the frame's height, from its bottom centre, so a frame of any shape shows the same
 * scene, only wider or narrower.
 */
export const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

export const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 size;         // the canvas, in pixels
uniform float time;        // seconds travelled
uniform float wires;       // caption lines; between two whole numbers while a wire is being strung
uniform vec2 look;         // where the pointer is, -1 to 1
uniform sampler2D random;  // 256 x 256 random bytes: noise built on sin() differs from one graphics chip to the next
out vec4 pixel;

const float HORIZON = 0.45;

const vec3 AMBER = vec3(1.000, 0.740, 0.500);
const vec3 CREAM = vec3(0.985, 0.870, 0.770);
const vec3 HAZE  = vec3(0.560, 0.690, 0.955);
const vec3 BLUE  = vec3(0.137, 0.275, 0.867); // Interline's #2346dd
const vec3 DEEP  = vec3(0.050, 0.110, 0.440);
const vec3 NIGHT = vec3(0.014, 0.024, 0.105);
const vec3 LAMP  = vec3(1.000, 0.700, 0.330);

float hash(int a, int b) { return texelFetch(random, ivec2(a, b) & 255, 0).r; }

float noise(float x, int seed) {
  float cell = floor(x), f = x - cell;
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash(int(cell), seed), hash(int(cell) + 1, seed), f);
}
float noise(vec2 p, int seed) {
  float row = floor(p.y), f = p.y - row;
  f = f * f * (3.0 - 2.0 * f);
  int y = seed + int(row) * 37;
  return mix(noise(p.x, y), noise(p.x, y + 37), f);
}
float hills(float x, int seed, int detail) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < detail; i++) {
    sum += part * noise(x, seed + i);
    x = x * 2.03 + 11.7;
    part *= 0.5;
  }
  return sum;
}
float peaks(float x, int seed) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 6; i++) {
    sum += part * (1.0 - abs(2.0 * noise(x, seed + i) - 1.0));
    x = x * 2.11 + 5.3;
    part *= 0.47;
  }
  return sum;
}

vec3 sky(float x, float h) {
  vec3 c = mix(AMBER, CREAM, smoothstep(0.02, 0.15, h));
  c = mix(c, HAZE, smoothstep(0.09, 0.27, h));
  c = mix(c, BLUE, smoothstep(0.18, 0.52, h));
  c = mix(c, DEEP, smoothstep(0.40, 0.86, h));
  float cloud = 0.62 * noise(vec2(x * 1.1 + time * 0.004, h * 17.0), 3) + 0.38 * noise(vec2(x * 4.3 + time * 0.007, h * 47.0), 91);
  cloud = smoothstep(0.52, 0.86, cloud) * smoothstep(0.02, 0.10, h) * smoothstep(0.50, 0.20, h);
  return mix(c, mix(AMBER, HAZE, smoothstep(0.08, 0.34, h)), 0.55 * cloud);
}

// One range of hills over what is behind it: mist at its foot, its own colour from height clear up.
void range(inout vec3 c, float h, float top, float clear, vec3 rock, vec3 mist, float soft) {
  vec3 body = mix(mist, rock, smoothstep(-0.02, clear, h));
  c = mix(c, body, smoothstep(-soft, soft, top - h));
}

// The lamp in one stretch of the far shore: how bright, and where along and above it.
vec3 lamp(float cell) {
  int i = int(cell);
  float lit = step(hash(i, 80), 0.9 * smoothstep(0.46, 0.74, noise(cell * 0.085, 81)));
  float high = hash(i, 83);
  return vec3(lit * (0.45 + 0.55 * hash(i, 84)), cell + 0.2 + 0.6 * hash(i, 82), 0.004 + 0.020 * high * high);
}
const float LAMPS = 30.0; // stretches per frame height

// What lies across the lake at height h above the far shore.
vec3 beyond(float x, float h, float soft) {
  vec3 c = sky(x, h);
  if (h < 0.34) {
    float far = x + time * 0.0045 + look.x * 0.004;
    float top = 0.030 + 0.300 * peaks(far * 1.4, 10) * (0.42 + 0.75 * noise(far * 0.55, 17));
    range(c, h, top, 0.165, vec3(0.330, 0.450, 0.830), vec3(0.830, 0.760, 0.800), soft);
  }
  if (h < 0.20) {
    float mid = x + time * 0.011 + look.x * 0.009;
    range(c, h, 0.012 + 0.170 * hills(mid * 1.35, 30, 5) + 0.003 * noise(mid * 60.0, 36), 0.095, vec3(0.150, 0.245, 0.640), vec3(0.500, 0.560, 0.830), soft);
  }
  if (h < 0.13) {
    float near = x + time * 0.026 + look.x * 0.018;
    float trees = 0.0080 * noise(near * 105.0, 70) + 0.0065 * noise(near * 43.0, 71);
    range(c, h, 0.003 + 0.100 * smoothstep(0.24, 0.92, hills(near * 0.92, 50, 5)) + trees, 0.050, vec3(0.040, 0.070, 0.275), vec3(0.135, 0.195, 0.510), soft);
    for (int i = -1; i <= 1; i++) {
      vec3 at = lamp(floor(near * LAMPS) + float(i));
      vec2 to = vec2(at.y / LAMPS - near, at.z - h);
      float d = length(to);
      c += LAMP * at.x * (1.5 * exp(-d * d * 300000.0) + 0.34 * exp(-d * 210.0) + 0.07 * exp(-d * 55.0));
    }
  }
  return c;
}

vec3 lake(float x, float d) {
  // Ripples lie flat on the water, so they pack together towards the far shore.
  float away = 0.075 / (d + 0.005);
  vec2 water = vec2(x * away * 4.0 + time * 0.30, away * 15.0);
  float ripple = 0.0, part = 0.5;
  for (int i = 0; i < 5; i++) {
    float drift = time * (0.30 + 0.22 * float(i)) * (i % 2 == 0 ? 1.0 : -1.0);
    ripple += part * (noise(vec2(water.x, water.y + drift), 100 + i * 29) - 0.5);
    water = water * vec2(1.9, 2.35) + vec2(7.3, 3.1);
    part *= 0.62;
  }
  float tilt = ripple * (0.014 + 0.30 * d);
  vec3 c = beyond(x + ripple * 0.016, abs(d * 0.90 + tilt), 0.0015 + 0.010 * d);
  c = mix(c, DEEP, 0.14 + 0.60 * smoothstep(0.03, 0.46, d));
  c = mix(c, NIGHT, 0.45 * smoothstep(0.02, 0.42, ripple) * smoothstep(0.0, 0.12, d));
  c += HAZE * 0.10 * smoothstep(0.10, 0.45, -ripple) * smoothstep(0.46, 0.06, d);

  // The lamps again, drawn out towards us on the water.
  float near = x + time * 0.026 + look.x * 0.018;
  for (int i = -1; i <= 1; i++) {
    vec3 at = lamp(floor(near * LAMPS) + float(i));
    float across = at.y / LAMPS - near + ripple * (0.004 + 0.05 * d);
    c += LAMP * at.x * 0.95 * exp(-across * across * 110000.0) * exp(-d * 24.0) * max(0.0, 0.5 + 1.9 * ripple);
  }
  return c;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x - 0.5 * size.x, gl_FragCoord.y) / size.y;
  p.y += look.y * 0.006;
  float line = 1.0 / size.y;
  vec3 c = p.y > HORIZON ? beyond(p.x, p.y - HORIZON, line) : lake(p.x, HORIZON - p.y);

  // The bank beside the track goes by fast enough to blur.
  if (p.y < 0.29) {
    float bank = 0.0;
    for (int i = 0; i < 4; i++) {
      float x = p.x + (time + float(i) * 0.0055) * 0.62 + look.x * 0.05;
      float top = 0.018 + 0.075 * hills(x * 0.85, 120, 3) + 0.034 * hills(x * 6.0, 130, 3) + 0.012 * noise(x * 71.0, 136);
      top += 0.15 * smoothstep(0.60, 0.95, noise(x * 0.62, 140)) * (0.30 + 0.80 * hills(x * 5.0, 141, 3));
      bank += smoothstep(-2.0 * line, 2.0 * line, top - p.y) / 4.0;
    }
    c = mix(c, NIGHT, bank);
  }

  // Poles and wires.
  const float SPAN = 1.75;
  const float BLUR = 0.0030;
  float along = p.x + time * 0.55 + look.x * 0.045;
  float at = fract(along / SPAN);
  float sag = 4.0 * at * (1.0 - at);
  float drop = 0.095 + 0.035 * hash(int(floor(along / SPAN)), 200);
  float across = abs((at - 0.5 - 0.5 * sign(at - 0.5)) * SPAN); // to the nearest pole
  float dark = smoothstep(0.0062 + BLUR, 0.0062 - BLUR, across + 0.0030 * (p.y - 0.5)) * smoothstep(line, -line, p.y - 0.965);
  for (int i = 0; i < 5; i++) {
    float strung = clamp(wires - float(i), 0.0, 1.0);
    if (strung == 0.0) break;
    float arm = 0.922 - 0.050 * float(i);
    float y = arm - drop * sag * (1.0 + 0.06 * float(i)) - (1.0 - strung) * 0.12 * sag;
    float slope = drop * 4.0 * (1.0 - 2.0 * at) / SPAN;
    float wire = smoothstep(0.0017 + line, 0.0011, abs(p.y - y) / sqrt(1.0 + slope * slope));
    float peg = smoothstep(0.024 + BLUR, 0.024 - BLUR, across) * smoothstep(0.0026 + line, 0.0026 - line, abs(p.y - arm + 0.006));
    float cup = smoothstep(0.0042 + BLUR, 0.0042 - BLUR, abs(across - 0.021)) * smoothstep(0.0062 + line, 0.0062 - line, abs(p.y - arm));
    c = mix(c, mix(1.15 * LAMP, NIGHT, strung * strung * strung), 0.92 * wire * smoothstep(0.0, 0.25, strung));
    dark = max(dark, strung * max(peg, cup));
  }
  c = mix(c, NIGHT, dark);

  // Darker corners, then a little grain, which also keeps the sky from banding.
  vec2 edge = gl_FragCoord.xy / size - 0.5;
  c *= 1.0 - 0.34 * smoothstep(0.30, 0.86, length(edge * vec2(0.92, 1.05)));
  c += (hash(int(gl_FragCoord.x) + int(time * 24.0) * 71, int(gl_FragCoord.y) + int(time * 24.0) * 113) - 0.5) * 0.020;
  pixel = vec4(c, 1.0);
}`;
