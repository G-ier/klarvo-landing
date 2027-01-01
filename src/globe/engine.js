import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopo from 'world-atlas/land-110m.json';

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

const COL = {
  plan: '#5fb3c4', // only for chosen targets and the route between them
  ok: '#a3acbe',
  risk: '#d2605c',
  text: '#f8fafc',
  land: '#a3acbe',
  muted: '#8290a8',
};
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (p) => 1 - Math.pow(1 - clamp(p, 0, 1), 3);

/* ---------- land mask -> square dot matrix on the unit sphere ---------- */
function buildLandDots(step) {
  const W = 720;
  const H = 360;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  const proj = geoEquirectangular().scale(W / TAU).translate([W / 2, H / 2]);
  const path = geoPath(proj, g);
  g.fillStyle = '#fff';
  g.beginPath();
  path(feature(landTopo, landTopo.objects.land));
  g.fill();
  const data = g.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let lat = -82; lat <= 82; lat += step) {
    const phi = lat * DEG;
    const cp = Math.cos(phi);
    const n = Math.max(1, Math.round((360 * cp) / step));
    for (let k = 0; k < n; k++) {
      const lon = -180 + ((k + 0.5) * 360) / n;
      const px = Math.min(W - 1, Math.floor(((lon + 180) / 360) * W));
      const py = Math.min(H - 1, Math.floor(((90 - lat) / 180) * H));
      if (data[(py * W + px) * 4 + 3] > 110) {
        pts.push(cp * Math.sin(lon * DEG), Math.sin(phi), cp * Math.cos(lon * DEG));
      }
    }
  }
  return new Float32Array(pts);
}

function buildGraticule() {
  const pts = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const phi = lat * DEG;
    for (let lon = 0; lon < 360; lon += 2.5) {
      pts.push(Math.cos(phi) * Math.sin(lon * DEG), Math.sin(phi), Math.cos(phi) * Math.cos(lon * DEG));
    }
  }
  for (let lon = 0; lon < 360; lon += 30) {
    for (let lat = -87.5; lat <= 87.5; lat += 2.5) {
      const phi = lat * DEG;
      pts.push(Math.cos(phi) * Math.sin(lon * DEG), Math.sin(phi), Math.cos(phi) * Math.cos(lon * DEG));
    }
  }
  return new Float32Array(pts);
}

/* LEO inclination mix: sun-synchronous cluster, ~53 deg shells, high-inclination derelict bands */
function sampleInclination() {
  const r = Math.random();
  if (r < 0.34) return rand(96.5, 99.5);
  if (r < 0.52) return rand(51.5, 54);
  if (r < 0.74) return rand(70, 83);
  return rand(5, 110);
}

const N0 = (TAU / 70) * Math.pow(1.2, 1.5); // ~70 s period at r = 1.2 (illustrative time scale)
const CLASSES = ['R/B', 'R/B', 'R/B', 'PAYLOAD', 'PAYLOAD', 'DEB'];

function makeOrbit(r) {
  return { i: sampleInclination() * DEG, o: rand(0, TAU), r, n: N0 * Math.pow(r, -1.5) };
}

export function createGlobe(canvas, { onEvent, onStats, reducedMotion } = {}) {
  const ctx = canvas.getContext('2d');
  const land = buildLandDots(1.45);
  const grat = buildGraticule();

  let w = 0;
  let h = 0;
  let dpr = 1;
  let cx = 0;
  let cy = 0;
  let R = 0;
  let raf = 0;
  let running = true;
  let last = performance.now();
  let t = 0;
  let cam = 0.6;
  let mode = 'observe';
  let lastStats = 0;
  const speed = reducedMotion ? 0.12 : 1;

  const tilt = 0.36;
  const ca = Math.cos(tilt);
  const sa = Math.sin(tilt);
  let ct = 1;
  let st = 0;

  const P = { x: 0, y: 0, z: 0, d2: 0 };
  function project(x, y, z) {
    const x1 = x * ct + z * st;
    const z1 = -x * st + z * ct;
    const y2 = y * ca - z1 * sa;
    P.x = cx + R * x1;
    P.y = cy - R * y2;
    P.z = y * sa + z1 * ca;
    P.d2 = x1 * x1 + y2 * y2;
  }
  function eci(o, u) {
    const cu = Math.cos(u);
    const su = Math.sin(u);
    const co = Math.cos(o.o);
    const so = Math.sin(o.o);
    const ci = Math.cos(o.i);
    const si = Math.sin(o.i);
    const X = o.r * (co * cu - so * su * ci);
    const Y = o.r * (so * cu + co * su * ci);
    const Z = o.r * (su * si);
    project(Y, Z, X);
  }

  /* ---------- population ---------- */
  const dust = Array.from({ length: 340 }, () => {
    const o = makeOrbit(rand(1.09, 1.36));
    o.u = rand(0, TAU);
    o.sx = 0;
    o.sy = 0;
    o.z = 0;
    o.vis = false;
    return o;
  });

  const SAMPLES = 128;
  const tagged = Array.from({ length: 11 }, (_, k) => {
    const o = makeOrbit(rand(1.12, 1.32));
    if (k < 4) o.rank = k + 1; // candidate removal targets in DECIDE mode
    o.u = rand(0, TAU);
    o.id = String(Math.floor(rand(10000, 59999)));
    o.cls = k < 4 ? pick(['R/B', 'R/B', 'PAYLOAD']) : pick(CLASSES);
    o.phase = 'idle';
    o.t0 = 0;
    o.dur = k < 3 ? rand(0.2, 1.2) : rand(1.5, 9);
    o.verdict = null;
    o.dq = 0;
    o.path = new Float32Array((SAMPLES + 1) * 3);
    o.sx = 0;
    o.sy = 0;
    o.z = 0;
    o.vis = false;
    o.lockAt = 0;
    o.locked = false;
    return o;
  });

  function emit(o, verdict) {
    onEvent?.({
      id: o.id,
      cls: o.cls,
      verdict,
      dq: o.dq,
      rank: o.rank,
      key: `${o.id}-${t.toFixed(3)}-${verdict}`,
    });
  }

  function isTargetMode(o) {
    return mode === 'decide' && o.rank;
  }

  function updateTag(o) {
    if (isTargetMode(o)) {
      if (!o.locked && t >= o.lockAt) {
        o.locked = true;
        o.dq = rand(0.72, 0.94);
        emit(o, 'TARGET');
      }
      return;
    }
    const el = t - o.t0;
    if (el < o.dur) return;
    o.t0 = t;
    if (o.phase === 'idle') {
      o.phase = 'scan';
      o.dur = rand(2.2, 3.6);
    } else if (o.phase === 'scan') {
      o.phase = 'result';
      o.dur = rand(4, 6.5);
      const risky = Math.random() < (o.cls === 'R/B' ? 0.55 : 0.35);
      o.verdict = risky ? 'FLAG' : 'NOMINAL';
      o.dq = risky ? rand(0.6, 0.93) : rand(0.04, 0.3);
      if (o.vis) emit(o, o.verdict);
    } else {
      o.phase = 'idle';
      o.dur = rand(1, 3.5);
    }
  }

  /* ---------- drawing ---------- */
  function drawRing() {
    const rr = R * 1.5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(163,172,190,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let a = 0; a < 360; a += 3) {
      const rad = a * DEG;
      const len = a % 30 === 0 ? 10 : a % 15 === 0 ? 6 : 3;
      ctx.moveTo(Math.cos(rad) * rr, Math.sin(rad) * rr);
      ctx.lineTo(Math.cos(rad) * (rr - len), Math.sin(rad) * (rr - len));
    }
    ctx.stroke();

    // rotating sweep arc
    const a0 = t * 0.35;
    ctx.strokeStyle = COL.land;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, rr + 5, a0, a0 + 0.55);
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(0, 0, rr + 5, a0 + Math.PI, a0 + Math.PI + 0.18);
    ctx.stroke();

    // LEO shell boundary
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1;
    ctx.strokeStyle = COL.text;
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.38, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.globalAlpha = 0.55;
    ctx.fillStyle = COL.text;
    ctx.font = `500 ${Math.max(9, R * 0.032)}px ${MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText('LEO SHELL · 160–2,000 KM · ALT EXAGGERATED', 0, -R * 1.38 - 8);
    ctx.globalAlpha = 0.4;
    for (let a = 0; a < 360; a += 90) {
      const rad = (a - 90) * DEG;
      ctx.fillText(String(a).padStart(3, '0'), Math.cos(rad) * (rr + 20), Math.sin(rad) * (rr + 20) + 3);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawDisk() {
    // atmosphere glow
    const glow = ctx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.16);
    glow.addColorStop(0, 'rgba(163,172,190,0.14)');
    glow.addColorStop(1, 'rgba(163,172,190,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.16, 0, TAU);
    ctx.fill();

    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
    g.addColorStop(0, '#16213a');
    g.addColorStop(1, '#05080f');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(163,172,190,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Land dots are drawn in a handful of batched paths (one per brightness level)
  // instead of thousands of separate fills; keeps frames cheap so scrolling stays smooth.
  const LEVELS = 6;
  const nLand = land.length / 3;
  const dx = new Float32Array(nLand);
  const dy = new Float32Array(nLand);
  const ds = new Float32Array(nLand);
  const dl = new Int8Array(nLand);

  function drawSphereDots(scanX) {
    // graticule: one path
    ctx.fillStyle = COL.text;
    ctx.globalAlpha = 0.07;
    ctx.beginPath();
    for (let k = 0; k < grat.length; k += 3) {
      project(grat[k], grat[k + 1], grat[k + 2]);
      if (P.z <= 0.05) continue;
      ctx.rect(P.x - 0.6, P.y - 0.6, 1.2, 1.2);
    }
    ctx.fill();

    const s0 = Math.max(1.3, R * 0.0105);
    const band = R * 0.07;
    for (let i = 0, k = 0; i < nLand; i++, k += 3) {
      project(land[k], land[k + 1], land[k + 2]);
      if (P.z <= 0.02) {
        dl[i] = -1;
        continue;
      }
      dx[i] = P.x;
      dy[i] = P.y;
      ds[i] = s0 * (0.55 + 0.45 * P.z);
      dl[i] = Math.abs(P.x - scanX) < band ? LEVELS : Math.min(LEVELS - 1, Math.floor(P.z * LEVELS));
    }
    for (let lv = 0; lv <= LEVELS; lv++) {
      const hot = lv === LEVELS;
      ctx.fillStyle = hot ? COL.text : COL.land;
      ctx.globalAlpha = hot ? 0.95 : 0.12 + 0.72 * ((lv + 0.5) / LEVELS);
      ctx.beginPath();
      for (let i = 0; i < nLand; i++) {
        if (dl[i] !== lv) continue;
        const sz = ds[i];
        ctx.rect(dx[i] - sz / 2, dy[i] - sz / 2, sz, sz);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawScan(scanX) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.clip();
    const bw = R * 0.35;
    const g = ctx.createLinearGradient(scanX - bw, 0, scanX, 0);
    g.addColorStop(0, 'rgba(163,172,190,0)');
    g.addColorStop(1, 'rgba(163,172,190,0.10)');
    ctx.fillStyle = g;
    ctx.fillRect(scanX - bw, cy - R, bw, R * 2);
    ctx.fillStyle = 'rgba(163,172,190,0.55)';
    ctx.fillRect(scanX, cy - R, 1, R * 2);
    ctx.restore();
  }

  function computeOrbitPaths() {
    for (const o of tagged) {
      for (let s = 0; s <= SAMPLES; s++) {
        eci(o, (s / SAMPLES) * TAU);
        o.path[s * 3] = P.x;
        o.path[s * 3 + 1] = P.y;
        o.path[s * 3 + 2] = P.z;
      }
    }
  }

  function strokeOrbits(front) {
    for (const o of tagged) {
      const hot = isTargetMode(o);
      ctx.strokeStyle = hot ? COL.plan : COL.text;
      ctx.globalAlpha = front ? (hot ? 0.55 : 0.17) : hot ? 0.2 : 0.07;
      ctx.lineWidth = hot ? 1.2 : 1;
      ctx.beginPath();
      let pen = false;
      for (let s = 0; s <= SAMPLES; s++) {
        const z = o.path[s * 3 + 2];
        const ok = front ? z >= 0 : z < 0;
        const x = o.path[s * 3];
        const y = o.path[s * 3 + 1];
        if (ok) {
          if (pen) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          pen = true;
        } else pen = false;
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawDust(front) {
    ctx.fillStyle = COL.text;
    ctx.globalAlpha = front ? 0.55 : 0.2;
    ctx.beginPath();
    for (const o of dust) {
      if (front ? o.z < 0 : o.z >= 0) continue;
      ctx.rect(o.sx - 0.9, o.sy - 0.9, 1.8, 1.8);
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  const placed = [];
  function label(o, lines, color) {
    const flip = o.sx > w - 200;
    const dir = flip ? -1 : 1;
    const x1 = o.sx + dir * 16;
    let y1 = o.sy - 16;
    const x2 = x1 + dir * 14;
    const bw = 150;
    const bh = lines.length * 12 + 4;
    const bx = flip ? x2 - bw : x2;
    for (let tries = 0; tries < 6; tries++) {
      const hit = placed.some((r) => bx < r.x + r.w && bx + bw > r.x && y1 - 12 < r.y + r.h && y1 - 12 + bh > r.y);
      if (!hit) break;
      y1 += tries % 2 === 0 ? -(bh + 4) * (tries + 1) : (bh + 4) * (tries + 1);
    }
    placed.push({ x: bx, y: y1 - 12, w: bw, h: bh });
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(o.sx + dir * 7, o.sy - 7);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y1);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.font = `500 10px ${MONO}`;
    ctx.textAlign = flip ? 'right' : 'left';
    ctx.textBaseline = 'alphabetic';
    const tx = x2 + dir * 4;
    lines.forEach((ln, idx) => {
      const y = y1 - 3 + idx * 12;
      const wTxt = ctx.measureText(ln.text).width;
      ctx.fillStyle = 'rgba(5,8,15,0.78)';
      ctx.fillRect(flip ? tx - wTxt - 3 : tx - 3, y - 9, wTxt + 6, 12);
      ctx.fillStyle = ln.color || COL.text;
      ctx.fillText(ln.text, tx, y);
    });
  }

  function brackets(x, y, s, len, color, alpha) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      ctx.moveTo(x + sx * s, y + sy * (s - len));
      ctx.lineTo(x + sx * s, y + sy * s);
      ctx.lineTo(x + sx * (s - len), y + sy * s);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function drawTag(o) {
    const { sx: x, sy: y } = o;
    const el = t - o.t0;
    if (isTargetMode(o)) {
      if (!o.locked) {
        // acquiring: shrinking brackets
        const p = ease(1 - (o.lockAt - t) / 1.2);
        brackets(x, y, 34 - 20 * p, 6, COL.plan, 0.9);
        label(o, [{ text: `ACQUIRING ${o.id}`, color: COL.plan }]);
        return;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 0.9);
      ctx.strokeStyle = COL.plan;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16);
        ctx.lineTo(Math.cos(a) * 22, Math.sin(a) * 22);
      }
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = COL.plan;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3.5, -3.5, 7, 7);
      ctx.restore();
      label(o, [
        { text: `TGT-0${o.rank} · ${o.cls} ${o.id}`, color: COL.plan },
        { text: `PRIORITY ${o.rank} · Δq ${o.dq.toFixed(2)}` },
      ], COL.plan);
      return;
    }

    if (o.phase === 'idle') {
      ctx.strokeStyle = COL.text;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 3.5, y - 3.5, 7, 7);
      ctx.globalAlpha = 1;
      return;
    }

    if (o.phase === 'scan') {
      const p = clamp(el / o.dur, 0, 1);
      const blink = Math.sin(t * 20) > -0.3 ? 1 : 0.35;
      brackets(x, y, 24 - 10 * ease(p), 6, COL.text, 0.9 * blink);
      ctx.strokeStyle = COL.text;
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.moveTo(x - 46, y);
      ctx.lineTo(x - 20, y);
      ctx.moveTo(x + 20, y);
      ctx.lineTo(x + 46, y);
      ctx.moveTo(x, y + 20);
      ctx.lineTo(x, y + 40);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = COL.text;
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      const pct = String(Math.floor(p * 100)).padStart(2, '0');
      label(o, w < 600 ? [{ text: `SCAN ${pct}%` }] : [
        { text: `ANALYZING ${pct}%` },
        { text: `${o.cls} ${o.id}`, color: COL.muted },
      ], COL.text);
      return;
    }

    // result
    const fade = el > o.dur - 0.6 ? clamp((o.dur - el) / 0.6, 0, 1) : 1;
    ctx.globalAlpha = fade;
    if (o.verdict === 'FLAG') {
      const pulse = (el * 0.9) % 1;
      ctx.strokeStyle = COL.risk;
      ctx.globalAlpha = (1 - pulse) * 0.7 * fade;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, 10 + pulse * 26, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = fade;
      // warning triangle
      ctx.fillStyle = COL.risk;
      ctx.beginPath();
      ctx.moveTo(x, y - 11);
      ctx.lineTo(x + 10, y + 7);
      ctx.lineTo(x - 10, y + 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#05080f';
      ctx.font = `700 11px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.fillText('!', x, y + 5.5);
      label(o, [
        { text: `⚠ FLAG · ${o.cls} ${o.id}`, color: COL.risk },
        { text: `Δq ${o.dq.toFixed(2)} · HIGH CRITICALITY` },
      ], COL.risk);
    } else {
      ctx.strokeStyle = COL.ok;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x - 8, y - 8, 16, 16);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      // swoosh-style tick
      ctx.moveTo(x - 4.5, y + 0.5);
      ctx.lineTo(x - 1.2, y + 3.8);
      ctx.quadraticCurveTo(x + 2, y - 1, x + 5.5, y - 4.5);
      ctx.stroke();
      label(o, [
        { text: `✓ NOMINAL · ${o.cls} ${o.id}`, color: COL.ok },
        { text: `Δq ${o.dq.toFixed(2)} · NO ACTION` },
      ], COL.ok);
    }
    ctx.globalAlpha = 1;
  }

  function drawTour() {
    const tg = tagged.filter((o) => isTargetMode(o) && o.locked).sort((a, b) => a.rank - b.rank);
    if (tg.length < 2) return;
    ctx.strokeStyle = COL.plan;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 5]);
    ctx.lineDashOffset = -t * 18;
    ctx.font = `500 9px ${MONO}`;
    ctx.textAlign = 'center';
    for (let k = 0; k < tg.length - 1; k++) {
      const a = tg[k];
      const b = tg[k + 1];
      if (!a.vis || !b.vis) continue;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = COL.plan;
      ctx.fillText(`LEG ${k + 1}`, (a.sx + b.sx) / 2, (a.sy + b.sy) / 2 - 6);
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000) * speed;
    last = now;
    t += dt;
    cam += dt * 0.05;
    ct = Math.cos(cam);
    st = Math.sin(cam);

    // propagate
    for (const o of dust) {
      o.u += o.n * dt;
      eci(o, o.u);
      o.sx = P.x;
      o.sy = P.y;
      o.z = P.z;
    }
    for (const o of tagged) {
      o.u += o.n * dt;
      eci(o, o.u);
      o.sx = P.x;
      o.sy = P.y;
      o.z = P.z;
      o.vis = P.z > 0 || P.d2 > 1.02;
      updateTag(o);
    }
    computeOrbitPaths();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const scanX = cx - R + ((t * 0.16) % 1) * R * 2.6;

    drawRing();
    strokeOrbits(false);
    drawDust(false);
    drawDisk();
    // spin the Earth slightly faster than the camera for parallax
    const camSave = cam;
    const ct0 = ct;
    const st0 = st;
    const earth = camSave + t * 0.03;
    ct = Math.cos(earth);
    st = Math.sin(earth);
    drawSphereDots(scanX);
    ct = ct0;
    st = st0;
    drawScan(scanX);
    strokeOrbits(true);
    drawDust(true);
    drawTour();
    placed.length = 0;
    for (const o of tagged) if (o.vis) drawTag(o);

    if (onStats && now - lastStats > 450) {
      lastStats = now;
      let inView = 0;
      for (const o of dust) if (o.z > 0) inView++;
      let flagged = 0;
      let scanning = 0;
      let targets = 0;
      for (const o of tagged) {
        if (o.vis) inView++;
        if (isTargetMode(o)) {
          if (o.locked) targets++;
        } else if (o.phase === 'result' && o.verdict === 'FLAG') flagged++;
        else if (o.phase === 'scan') scanning++;
      }
      onStats({ inView, flagged, scanning, targets });
    }

    if (running) raf = requestAnimationFrame(frame);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    cx = w / 2;
    cy = h / 2;
    R = Math.min(w, h) * (w < 600 ? 0.27 : 0.3);
  }

  resize();
  raf = requestAnimationFrame(frame);

  return {
    resize,
    setMode(m) {
      if (m === mode) return;
      mode = m;
      tagged.forEach((o) => {
        if (!o.rank) return;
        o.locked = false;
        o.lockAt = t + 0.5 + o.rank * 0.75;
        o.phase = 'idle';
        o.t0 = t;
        o.dur = rand(0.5, 2);
      });
    },
    setRunning(v) {
      if (v === running) return;
      running = v;
      if (v) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else cancelAnimationFrame(raf);
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}
