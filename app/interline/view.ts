import { FRAGMENT, VERTEX } from './scene.glsl';

/** The moment on the still picture that stands in for the scene until it's drawn, in seconds of travel. */
const START = 40;
/** How far we've come. Every view shares it, so the journey carries on from one page to the next. */
let travelled = START;

/** The most pixels to draw per frame. A larger stage shows them enlarged, as it would a video's. */
const MAX_PIXELS = 1_600_000;
/** Frames slower than this, in milliseconds, for a second or so mean drawing fewer pixels. */
const SLOW = 26;
/** What lets the page ask whether a program is ready without waiting for it. */
const BACKGROUND = 'KHR_parallel_shader_compile';

export interface View {
  /** `wires`: caption lines. `moving`: whether the train is. */
  set(wires: number, moving: boolean): void;
  close(): void;
}

/**
 * Draws the scene on a canvas, which gets a `data-drawn` once there's something to see. Where WebGL 2 is missing, or would
 * have to do without a graphics chip, it gives up quietly and the still picture stays.
 */
export function openView(canvas: HTMLCanvasElement): View | null {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  let background = gl.getExtension(BACKGROUND);
  let program = build(gl);
  let uniforms: Uniforms | null = null;

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let strung = 0; // wires as drawn, easing towards `wanted`
  let wanted = 0;
  let moving = false;
  let onScreen = true;
  let quality = 1;
  let slowness = 0;
  let look = [0, 0];
  let pointer = [0, 0];
  let request = 0;
  let last = 0;

  // Some graphics drivers take a second or more to build a program. Asking how it went would hold up the page until
  // they're done, so first ask whether they are.
  function begin() {
    if (background && gl!.getProgramParameter(program, background.COMPLETION_STATUS_KHR) === false) {
      request = requestAnimationFrame(begin);
      return;
    }
    request = 0;
    uniforms = setUp(gl!, program);
    if (!uniforms) return;
    resize();
    canvas.dataset.drawn = '';
    run();
  }

  function draw() {
    if (!gl || !uniforms || gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, travelled);
    gl.uniform1f(uniforms.wires, strung);
    gl.uniform2f(uniforms.look, look[0]!, look[1]!);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio, Math.sqrt(MAX_PIXELS / (width * height))) * quality;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    draw();
  }

  function frame(now: number) {
    const passed = now - last;
    request = requestAnimationFrame(frame);
    if (passed < 12) return; // a fast screen: 60 frames a second are plenty
    last = now;
    const seconds = Math.min(passed, 50) / 1000;

    if (moving) travelled += seconds;
    strung += (wanted - strung) * (1 - Math.exp(-3.5 * seconds));
    if (Math.abs(wanted - strung) < 0.002) strung = wanted;
    look = look.map((value, i) => value + (pointer[i]! - value) * (1 - Math.exp(-3 * seconds)));
    draw();

    // The odd long frame is a hiccup; many in a row are a graphics chip that can't keep up.
    slowness = passed > SLOW && passed < 200 ? slowness + 1 : Math.max(0, slowness - 2);
    if (slowness > 40 && quality > 0.4) {
      slowness = 0;
      quality *= 0.75;
      resize();
    }
    if (!moving && strung === wanted) stop();
  }

  function stop() {
    cancelAnimationFrame(request);
    request = 0;
  }

  function run() {
    if (request || !uniforms || !onScreen || (!moving && strung === wanted)) return;
    last = performance.now();
    request = requestAnimationFrame(frame);
  }

  // Leaning towards the window: the near things shift a little more than the far ones.
  function follow(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || calm.matches) return;
    pointer = [(event.clientX / innerWidth) * 2 - 1, 1 - (event.clientY / innerHeight) * 2];
  }

  function lose(event: Event) {
    event.preventDefault(); // or the browser doesn't bring the drawing back
    stop();
    uniforms = null;
    delete canvas.dataset.drawn;
  }
  function restore() {
    background = gl!.getExtension(BACKGROUND); // forgotten along with everything else
    program = build(gl!);
    begin();
  }

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    if (onScreen) run();
    else if (uniforms) stop();
  });
  sight.observe(canvas);
  addEventListener('pointermove', follow, { passive: true });
  canvas.addEventListener('webglcontextlost', lose);
  canvas.addEventListener('webglcontextrestored', restore);

  return {
    set(wires, move) {
      const first = wanted === 0;
      wanted = wires;
      moving = move;
      if (first || calm.matches) strung = wires;
      if (first) begin();
      else draw();
      run();
    },
    close() {
      stop();
      sizes.disconnect();
      sight.disconnect();
      removeEventListener('pointermove', follow);
      canvas.removeEventListener('webglcontextlost', lose);
      canvas.removeEventListener('webglcontextrestored', restore);
    },
  };
}

/** Has the browser build the scene's program. */
function build(gl: WebGL2RenderingContext): WebGLProgram {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

interface Uniforms {
  size: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  wires: WebGLUniformLocation | null;
  look: WebGLUniformLocation | null;
}

/** Gives the program a triangle that covers the canvas, and a table of random bytes for its noise. */
function setUp(gl: WebGL2RenderingContext, program: WebGLProgram): Uniforms | null {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  // From a fixed seed (the mulberry32 generator), so everyone sees the same hills.
  let state = 7;
  const bytes = Uint8Array.from({ length: 256 * 256 }, () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return (mixed ^ (mixed >>> 14)) & 255;
  });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, bytes);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  return { size: uniform('size'), time: uniform('time'), wires: uniform('wires'), look: uniform('look') };
}
