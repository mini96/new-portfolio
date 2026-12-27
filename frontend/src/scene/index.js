import { COUNT, buildFormations, buildSeeds } from "./formations.js";
import { FILLED, LAST, STATES } from "./states.js";
import { createTimeline } from "./timeline.js";
import { clamp, lookAt, mix, multiply, normalize, orthographic, perspective, smooth } from "./math.js";
import { blockFragment, blockVertex, floorFragment, floorVertex, shadowFragment, shadowVertex } from "./shaders.js";

const LENS = Math.tan((14 * Math.PI) / 180);
const SUN = normalize([-0.6, 0.76, 0.3]);
const NONE = [0, 0, 0, 0];
const DEFAULT_STAGGER = 1.4;

const linear = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);

/** A cube with its edges softened: every corner has three vertices, one per face. */
function softCube(half = 0.47, soft = 0.07) {
  const position = [];
  const normal = [];
  const index = [];
  const inner = half - soft;
  const id = (sx, sy, sz, axis) => ((sx > 0) * 4 + (sy > 0) * 2 + (sz > 0)) * 3 + axis;
  for (const sx of [-1, 1])
    for (const sy of [-1, 1])
      for (const sz of [-1, 1])
        for (let axis = 0; axis < 3; axis++) {
          const s = [sx, sy, sz];
          position.push(...s.map((v, i) => v * (i === axis ? half : inner)));
          normal.push(...s.map((v, i) => (i === axis ? v : 0)));
        }
  const at = (axis, a, b, c) => {
    const s = [];
    s[axis] = a;
    s[(axis + 1) % 3] = b;
    s[(axis + 2) % 3] = c;
    return s;
  };
  const quad = (a, b, c, d) => index.push(a, b, c, a, c, d);
  for (let axis = 0; axis < 3; axis++)
    for (const s of [-1, 1]) {
      const face = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([b, c]) => id(...at(axis, s, b, c), axis));
      quad(...face);
      const next = (axis + 1) % 3;
      for (const r of [-1, 1])
        quad(id(...at(axis, s, r, -1), axis), id(...at(axis, s, r, 1), axis), id(...at(axis, s, r, 1), next), id(...at(axis, s, r, -1), next));
    }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) index.push(id(sx, sy, sz, 0), id(sx, sy, sz, 1), id(sx, sy, sz, 2));
  return { position: new Float32Array(position), normal: new Float32Array(normal), index: new Uint16Array(index) };
}

function program(gl, vertex, fragment) {
  const p = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ].map(([type, source]) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(p, s);
    return s;
  });
  gl.linkProgram(p);
  const uniforms = {};
  return {
    use: () => gl.useProgram(p),
    // Asking `check` too early blocks the page while the driver compiles, so wait for this.
    compiled: (ext) => !ext || gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR),
    check() {
      if (gl.getProgramParameter(p, gl.LINK_STATUS)) return true;
      console.warn("Scene unavailable:", gl.getProgramInfoLog(p), ...shaders.map((s) => gl.getShaderInfoLog(s)));
      return false;
    },
    set(values) {
      for (const [name, v] of Object.entries(values)) {
        const at = (uniforms[name] ??= gl.getUniformLocation(p, name));
        if (at === null) continue;
        if (typeof v === "number") name === "uShadow" ? gl.uniform1i(at, v) : gl.uniform1f(at, v);
        else if (v.length === 16) gl.uniformMatrix4fv(at, false, v);
        else if (v.length === 24) gl.uniform4fv(at, v);
        else gl[`uniform${v.length}fv`](at, v);
      }
    },
  };
}

export function startScene(canvas, { onReady, onFrame } = {}) {
  const options = { antialias: true, alpha: false, powerPreference: "high-performance" };
  // Without a graphics card, constant animation would make the page sluggish. Those
  // machines still get the scene, drawn only when something changes.
  let still = false; // draw on scroll only
  let gl = canvas.getContext("webgl2", { ...options, failIfMajorPerformanceCaveat: true });
  if (!gl) {
    gl = canvas.getContext("webgl2", options);
    still = true;
  }
  if (!gl) return;
  const card = gl.getExtension("WEBGL_debug_renderer_info");
  // Some browsers don't admit to the caveat above, so check the name as well.
  if (card && /swiftshader|llvmpipe|basic render/i.test(gl.getParameter(card.UNMASKED_RENDERER_WEBGL))) still = true;

  const shadowSize = still ? 1024 : 2048;

  const css = getComputedStyle(document.documentElement);
  const token = (name) => linear(css.getPropertyValue(name).trim());
  const colors = { uGround: token("--blue"), uBlock: token("--block"), uOrange: token("--orange") };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const blocks = program(gl, blockVertex, blockFragment);
  const shadows = program(gl, shadowVertex, shadowFragment);
  const floor = program(gl, floorVertex, floorFragment);

  // ---- geometry -------------------------------------------------------------
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const upload = (data, target = gl.ARRAY_BUFFER) => {
    const b = gl.createBuffer();
    gl.bindBuffer(target, b);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return b;
  };
  const attribute = (slot, size, buffer, perBlock) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 0, 0);
    if (perBlock) gl.vertexAttribDivisor(slot, 1);
  };
  const cube = softCube();
  attribute(0, 3, upload(cube.position));
  attribute(1, 3, upload(cube.normal));
  upload(cube.index, gl.ELEMENT_ARRAY_BUFFER);
  const formations = buildFormations();
  const buffers = formations.map((f) => upload(f));
  attribute(4, 4, upload(buildSeeds()), true);

  // ---- shadow map -----------------------------------------------------------
  const depth = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, depth);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, shadowSize, shadowSize);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  const shadowTarget = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowTarget);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);

  gl.enable(gl.DEPTH_TEST);

  // ---- size and layout ------------------------------------------------------
  const timeline = createTimeline();
  let width = 0;
  let height = 0;
  let quality = still ? 0.8 : 1;
  let roomy = true;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    roomy = width >= 640 && width > height;
    const ratio = Math.min(devicePixelRatio || 1, still ? 1 : 2) * quality;
    // Setting either of these clears the canvas, so only do it when they change.
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    timeline.measure();
    dirty = true;
  }

  /** Where a formation sits on screen: centre offset, and the share of the screen it may use. */
  function framing(state) {
    if (state.wide && roomy && height < 520) return { x: 0.1, y: -0.86, w: 1.05 };
    if (state.wide) return roomy ? { x: 0.1, y: -0.7, w: 1.42 } : { x: 0, y: -0.78, w: 2.6 };
    return roomy ? { x: 0.4, y: -0.05, w: 0.58, h: 0.76 } : { x: 0, y: 0.42, w: 0.94, h: 0.42 };
  }

  function cameraFor(state) {
    const f = framing(state);
    const aspect = width / height;
    const byWidth = state.fit[0] / (LENS * aspect * f.w);
    // The lake runs past the edges of the screen; everything else has to fit inside them.
    const distance = state.wide ? Math.max(byWidth, 54) : Math.max(state.fit[1] / (LENS * f.h), byWidth);
    return [...state.look, distance, f.x, f.y, state.fog[0] * distance, state.fog[1] * distance, state.shadow];
  }

  // ---- input ----------------------------------------------------------------
  const pointer = { x: 0, y: 0, seen: false, force: 0, lean: [0, 0] };
  const ripples = Array.from({ length: 6 }, () => ({ x: 0, z: 0, born: -99, strength: 0 }));
  let nextRipple = 0;
  let lastRipple = 0;
  let waterAt = null;

  function drop(x, z, strength) {
    ripples[nextRipple++ % ripples.length] = { x, z, born: clock, strength };
  }

  function onMove(e) {
    pointer.x = (e.clientX / width) * 2 - 1;
    pointer.y = 1 - (e.clientY / height) * 2;
    pointer.seen = e.pointerType === "mouse";
    pointer.force = 1;
    dirty = true;
    if (waterAt && clock - lastRipple > 0.13 && t < 0.4) {
      const hit = waterAt();
      if (hit) drop(...hit, 0.55);
      lastRipple = clock;
    }
  }
  function onDown(e) {
    onMove(e);
    const hit = t < 0.4 && waterAt?.();
    if (hit) drop(...hit, 1.7);
  }

  // ---- one frame ------------------------------------------------------------
  let clock = 0;
  let t = 0;
  let dirty = true;

  function draw() {
    const final = clamp(t - LAST);
    const from = final > 0 ? LAST : Math.min(LAST, Math.floor(t));
    const to = Math.min(LAST, from + 1);
    const move = final > 0 ? 0 : t - from;
    const A = STATES[from];
    const B = STATES[to];
    const sway = (s) => (s.sway ? Math.sin(clock * 0.28) * s.sway : 0);

    const camA = cameraFor(A);
    const camB = cameraFor(B);
    const cam = camA.map((v, i) => mix(v, camB[i], smooth(move)));
    let [yaw, pitch, targetY, distance, sx, sy, fogNear, fogFar, shadowR] = cam;
    yaw += pointer.lean[0] * 0.07;
    pitch += pointer.lean[1] * -0.035;

    const target = [0, targetY, 0];
    const eye = [
      Math.sin(yaw) * Math.cos(pitch) * distance,
      targetY + Math.sin(pitch) * distance,
      Math.cos(yaw) * Math.cos(pitch) * distance,
    ];

    // The last move: the orange block leaves the top step and comes to you.
    const rise = smooth(clamp(final / 0.6));
    const fill = smooth(clamp((final - 0.5) / 0.5));
    sx *= 1 - rise;
    sy *= 1 - rise;
    const view = lookAt(eye, target);
    const ahead = 30;
    const hero = [...eye.map((v, i) => v - view.z[i] * ahead), rise];
    const tilt = rise * (1 - fill) * 0.5;
    const pose = [
      yaw * rise + smooth(clamp(final / 0.9)) * Math.PI * 2 + tilt,
      -pitch * rise - tilt * 0.8,
      mix(4.2, 52, fill ** 1.6),
      0,
    ];

    const projection = perspective(LENS, width / height, 1, 600, sx, sy);
    const light = multiply(
      orthographic(shadowR, 10, 260),
      lookAt([SUN[0] * 130, targetY + SUN[1] * 130, SUN[2] * 130], target).matrix,
    );

    const ray = (px, py) =>
      normalize([0, 1, 2].map((i) => view.x[i] * (px - sx) * LENS * (width / height) + view.y[i] * (py - sy) * LENS - view.z[i]));
    const aim = ray(pointer.x, pointer.y);
    waterAt = () => {
      const d = ray(pointer.x, pointer.y);
      if (d[1] > -0.02) return null;
      const k = -eye[1] / d[1];
      return [eye[0] + d[0] * k, eye[2] + d[2] * k];
    };

    const shared = {
      uTime: clock,
      uMove: move,
      uStagger: A.stagger ?? DEFAULT_STAGGER,
      uStateA: [A.wave, A.mess, sway(A), A.orange],
      uStateB: [B.wave, B.mess, sway(B), B.orange],
      uPinch: A.pinch ?? NONE,
      uRipples: new Float32Array(ripples.flatMap((r) => [r.x, r.z, clock - r.born, clock - r.born < 6 ? r.strength : 0])),
      uRayFrom: eye,
      uRayDir: aim,
      uPush: pointer.force * smooth(clamp(t)) * (1 - rise),
      uHero: hero,
      uHeroPose: pose,
      uLight: light,
      uView: view.matrix,
      uProjection: projection,
      uShadow: 0,
      uTexel: 1 / shadowSize,
      uEye: eye,
      uSun: SUN,
      uFog: [fogNear, fogFar],
      uFlat: smooth(clamp((final - 0.68) / 0.3)),
      uFloor: smooth(clamp(t)),
      ...colors,
    };

    gl.bindVertexArray(vao);
    attribute(2, 4, buffers[from], true);
    attribute(3, 4, buffers[to], true);

    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowTarget);
    gl.viewport(0, 0, shadowSize, shadowSize);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    shadows.use();
    shadows.set(shared);
    gl.drawElementsInstanced(gl.TRIANGLES, cube.index.length, gl.UNSIGNED_SHORT, 0, COUNT);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(...colors.uGround.map((c) => c ** (1 / 2.2)), 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // The floor is only there to catch shadows, so it never hides anything.
    gl.depthMask(false);
    floor.use();
    floor.set(shared);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true);

    blocks.use();
    blocks.set(shared);
    gl.drawElementsInstanced(gl.TRIANGLES, cube.index.length, gl.UNSIGNED_SHORT, 0, COUNT);
  }

  // ---- loop -----------------------------------------------------------------
  let raf = 0;
  let previous = 0;
  let slowFrames = 0;
  let countedFrames = 0;
  let crawling = 0;

  /** Drop resolution, then ambient motion, until frames arrive on time. */
  function keepUp(dt) {
    countedFrames++;
    if (dt > 0.12 && ++crawling >= 5) {
      still = true;
      quality = 0.8;
      return resize();
    }
    if (dt > 0.042) slowFrames++; // phones in low power mode run at 30fps, and that is fine
    if (countedFrames < 40 && slowFrames < 12) return;
    if (slowFrames >= 12) {
      if (quality > 0.7) quality -= 0.2;
      else {
        still = true;
        quality = 0.8;
      }
      resize();
    }
    countedFrames = slowFrames = 0;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const gap = (now - previous) / 1000;
    previous = now;
    const dt = Math.min(gap, 0.05);
    const reduced = calm.matches;

    let goal = timeline.at(scrollY);
    if (reduced) goal = Math.round(goal);
    if (reduced || Math.abs(goal - t) < 0.0004) {
      dirty ||= goal !== t;
      t = goal;
    } else {
      // A jump from the menu should not replay the whole page.
      if (Math.abs(goal - t) > 1.6) t = goal - Math.sign(goal - t) * 1.2;
      t += (goal - t) * (1 - Math.exp(-dt * 6.5));
      dirty = true;
    }

    pointer.force *= Math.exp(-dt * 1.6);
    const ease = 1 - Math.exp(-dt * 3);
    if (pointer.seen && !reduced) {
      pointer.lean[0] += (pointer.x - pointer.lean[0]) * ease;
      pointer.lean[1] += (pointer.y - pointer.lean[1]) * ease;
    }

    const filled = t >= FILLED - 0.001;
    const ambient = !reduced && !still && !filled;
    if (ambient) {
      clock += dt;
      if (gap < 0.5) keepUp(gap);
      if (t < 0.3 && clock > nextPulse) {
        // The orange block bobs like a buoy and sends out a ring now and then.
        drop(formations[0][0], formations[0][2], 1.1);
        nextPulse = clock + 4.5;
      }
    }
    if (ambient || dirty) {
      dirty = false;
      draw();
      onFrame?.(t);
    }
  }
  let nextPulse = 0.8;

  const programs = [blocks, shadows, floor];
  const background = gl.getExtension("KHR_parallel_shader_compile");

  function begin() {
    if (!programs.every((p) => p.compiled(background))) return requestAnimationFrame(begin);
    if (!programs.every((p) => p.check())) return;
    onReady?.();

    observer.observe(canvas);
    observer.observe(document.body);
    resize();
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown, { passive: true });
    t = timeline.at(scrollY);
    raf = requestAnimationFrame((now) => {
      previous = now;
      frame(now);
    });
  }

  const observer = new ResizeObserver(resize);

  canvas.addEventListener("webglcontextlost", () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    document.documentElement.classList.remove("has-scene", "is-rising", "is-filled");
  });

  begin();
}

/** The share of blocks, 0 to 1, that have landed while the timeline runs from `segment` to `segment + 1`. */
export function landed(t, segment) {
  const stagger = STATES[segment].stagger ?? DEFAULT_STAGGER;
  return clamp((clamp(t - segment) * (1 + stagger) - 1) / stagger);
}
