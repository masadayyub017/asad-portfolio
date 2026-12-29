// A small isometric renderer for the hero map. Plain canvas, no libraries.
// World axes: x and z lie on the ground, y points up.

const CORE = 1.9; // half-width of the Business Central stack
const COLORS = { functional: [52, 221, 190], technical: [92, 188, 255] };

// Where each topic sits, the route its data takes, and its tile on top.
export const PLACES = {
  ai: { at: [0.4, -6.2], path: [[0.4, -6.2], [0.4, -CORE]], tile: [0, -1] },
  integrations: { at: [3.1, -3.5], path: [[3.1, -3.5], [1.5, -3.5], [1.5, -CORE]], tile: [1, -1] },
  extensions: { at: [5.7, -0.9], path: [[5.7, -0.9], [CORE, -0.9]], tile: [1, 0] },
  implementation: { at: [5.6, 3], path: [[5.6, 3], [1.2, 3], [1.2, CORE]], tile: [1, 1] },
  migration: { at: [3, 5.6], path: [[3, 5.6], [3, 3.8], [0, 3.8], [0, CORE]], tile: [0, 1] },
  support: { at: [-0.9, 5.7], path: [[-0.9, 5.7], [-0.9, CORE]], tile: [-1, 1] },
  trade: { at: [-3.5, 3.1], path: [[-3.5, 3.1], [-3.5, 1.5], [-CORE, 1.5]], tile: [-1, 0] },
  finance: { at: [-6.2, 0.4], path: [[-6.2, 0.4], [-CORE, 0.4]], tile: [-1, -1] },
};

const rgba = ([r, g, b], a) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const ease = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));

function alongPath(path, t) {
  const lengths = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  let left = t * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const k = left / lengths[i];
      return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
    }
    left -= lengths[i];
  }
  return path[path.length - 1];
}

export function createScene(canvas, { still, onLayout }) {
  const ctx = canvas.getContext("2d");
  const state = { active: "extensions", lens: "technical", pointer: [0, 0] };
  const yaw = { value: 0 };
  const lift = {};
  let color = COLORS.technical;
  let width = 0;
  let height = 0;
  let unit = 50;
  let pulse = 0;
  let sent = 0;
  let last = 0;
  let frame = 0;

  const project = (x, y, z) => {
    const c = Math.cos(yaw.value);
    const s = Math.sin(yaw.value);
    const rx = x * c - z * s;
    const rz = x * s + z * c;
    return [width / 2 + (rx - rz) * 0.866 * unit, height * 0.43 + (rx + rz) * 0.46 * unit - y * unit];
  };

  const poly = (points, fill, stroke) => {
    ctx.beginPath();
    points.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...project(...p)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  // Only the three faces that point at the viewer are drawn.
  const box = (cx, cz, half, y, h, face, edge) => {
    const [l, r, n, f] = [cx - half, cx + half, cz - half, cz + half];
    const t = y + h;
    poly([[r, y, n], [r, y, f], [r, t, f], [r, t, n]], face[1], edge);
    poly([[l, y, f], [r, y, f], [r, t, f], [l, t, f]], face[2], edge);
    poly([[l, t, n], [r, t, n], [r, t, f], [l, t, f]], face[0], edge);
  };

  const line = (points, style, w) => {
    ctx.beginPath();
    points.forEach(([x, z], i) => ctx[i ? "lineTo" : "moveTo"](...project(x, 0, z)));
    ctx.strokeStyle = style;
    ctx.lineWidth = w;
    ctx.stroke();
  };

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.lineJoin = "round";

    // Ground: a dot grid with a ripple each time data lands
    const ripple = pulse > 0 ? (1 - pulse) * 9 : -9;
    for (let x = -8; x <= 8; x += 0.8) {
      for (let z = -8; z <= 8; z += 0.8) {
        const d = Math.hypot(x, z);
        if (d > 8) continue;
        const [px, py] = project(x, 0, z);
        const wave = Math.max(0, 1 - Math.abs(d - ripple) * 1.2) * pulse;
        const size = 1.3 + wave * 1.8;
        ctx.fillStyle = wave > 0.03 ? rgba(color, 0.3 + wave * 0.7) : `rgba(120,178,225,${0.42 * (1 - d / 8)})`;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
    }

    // Routes
    for (const [id, place] of Object.entries(PLACES)) {
      const on = id === state.active;
      if (on) line(place.path, rgba(color, 0.18), 11);
      line(place.path, on ? rgba(color, 0.95) : "rgba(104,164,214,0.5)", on ? 2.5 : 1.5);
    }

    // Data on the move
    for (const [id, place] of Object.entries(PLACES)) {
      const on = id === state.active;
      const count = on ? 4 : 1;
      for (let i = 0; i < count; i++) {
        const t = (time * (on ? 0.38 : 0.12) + i / count + place.at[0] * 0.13 + 10) % 1;
        const [x, z] = alongPath(place.path, still ? 0.5 : t);
        const c = on ? color : [132, 190, 232];
        ctx.lineWidth = 1;
        box(x, z, on ? 0.13 : 0.08, 0.02, on ? 0.24 : 0.14, [rgba(mix(c, [255, 255, 255], 0.5), 1), rgba(c, 0.9), rgba(c, 0.6)]);
      }
    }

    // Everything solid, back to front
    const solids = Object.entries(PLACES).map(([id, p]) => ({ depth: p.at[0] + p.at[1], id, p }));
    solids.push({ depth: 0 });
    solids.sort((a, b) => a.depth - b.depth);
    for (const { id, p } of solids) {
      if (!id) {
        drawCore(time);
        continue;
      }
      const on = lift[id] ?? 0;
      const c = mix([78, 134, 190], color, on);
      ctx.lineWidth = 1.25;
      box(...p.at, 0.6, 0, 0.12, ["#123253", "#0a1d35", "#0d2541"], rgba(c, 0.5 + on * 0.4));
      box(...p.at, 0.4, 0.2 + on * 0.18, 0.28, [rgba(mix([28, 78, 126], c, on * 0.85), 1), rgba(mix([10, 38, 68], c, on * 0.4), 1), rgba(mix([16, 54, 92], c, on * 0.55), 1)], rgba(c, 0.9));
    }
  }

  function drawCore(time) {
    const breathe = still ? 0 : Math.sin(time * 1.1) * 0.03;
    ctx.lineWidth = 1.25;
    box(0, 0, CORE + 0.12, 0, 0.3, ["#10304f", "#08192e", "#0b2240"], "rgba(96,160,214,0.6)");
    box(0, 0, CORE, 0.62 + breathe, 0.42, ["#17497a", "#0b2a4c", "#103760"], "rgba(120,190,240,0.8)");
    const y = 1.42 + breathe * 2;
    box(0, 0, CORE, y, 0.12, [rgba(mix([18, 58, 98], color, 0.12 + pulse * 0.25), 0.96), "#0d2f55", "#123c69"], rgba(color, 0.75));
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        const id = Object.keys(PLACES).find((k) => PLACES[k].tile[0] === x && PLACES[k].tile[1] === z);
        const on = id ? (lift[id] ?? 0) : 0;
        // Idle tiles drift from azure to teal across the top
        const idle = mix([34, 112, 204], [22, 146, 150], (z - x + 2) / 4);
        const c = id ? mix(idle, color, on) : [28, 72, 112];
        box(x * 1.2, z * 1.2, 0.5, y + 0.12, (id ? 0.16 : 0.05) + on * 0.75,
          [rgba(mix(c, [255, 255, 255], on * 0.1), 1), rgba(mix(c, [6, 14, 34], 0.5), 1), rgba(mix(c, [6, 14, 34], 0.32), 1)],
          rgba(mix(c, [255, 255, 255], 0.25), 0.55 + on * 0.4));
      }
    }
  }

  function layout() {
    onLayout(Object.fromEntries(Object.entries(PLACES).map(([id, { at }]) => [id, project(at[0] + 0.6, 0, at[1] + 0.6)])));
  }

  function tick(now) {
    const time = now / 1000;
    const dt = Math.min(0.05, time - last);
    last = time;
    yaw.value = ease(yaw.value, state.pointer[0] * 0.16, dt, 4);
    color = mix(color, COLORS[state.lens], 1 - Math.exp(-dt * 6));
    for (const id of Object.keys(PLACES)) lift[id] = ease(lift[id] ?? 0, id === state.active ? 1 : 0, dt, 7);
    sent += dt;
    if (sent > 2.6) {
      sent = 0;
      pulse = 1;
    }
    pulse = Math.max(0, pulse - dt * 0.6);
    draw(time);
    layout();
    frame = requestAnimationFrame(tick);
  }

  function settle() {
    yaw.value = 0;
    color = COLORS[state.lens];
    for (const id of Object.keys(PLACES)) lift[id] = id === state.active ? 1 : 0;
    draw(0);
    layout();
  }

  return {
    resize() {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      unit = Math.min(width / 14.4, height / 9.9);
      settle();
    },
    set(next) {
      if (next.active && next.active !== state.active) pulse = 1;
      Object.assign(state, next);
      if (still) settle();
    },
    start() {
      if (still || frame) return;
      last = performance.now() / 1000;
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
