/* The track section: a small circuit with a car (or drone) you can actually drive. */
(() => {
  const hero = document.getElementById("track"), ground = document.getElementById("ground"), layer = document.getElementById("vehicles");
  const stick = document.getElementById("stick"), knob = stick.firstElementChild, copy = document.getElementById("hero-copy");
  const g = ground.getContext("2d"), c = layer.getContext("2d");
  const skid = document.createElement("canvas"), sk = skid.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sprite = (t, col) => { const i = new Image(); i.onload = () => still && draw(); i.src = "data:image/svg+xml," + encodeURIComponent(ART(t, col)); return i; };
  const sprites = { car: sprite("buggy", "#ff5a1f"), drone: sprite("drone", "#e9ecef") };

  let W, H, dpr, path = [], road, size, cones = [], mode = "car", lastInput = -1e9, running = false, prev = 0, spin = 0, raf = 0, wp = 0;
  const v = { x: 0, y: 0, h: 0, vx: 0, vy: 0 };
  const keys = new Set(), joy = { x: 0, y: 0 };

  // Circuit in a unit box, mapped onto whatever room the headline leaves.
  const SHAPE = [[.06, .3], [.2, .04], [.5, .08], [.86, .02], [1, .26], [.84, .46], [.5, .4], [.42, .6], [.7, .66], [.98, .72], [.92, .97], [.55, .94], [.14, .98], [0, .7]];

  function layout() {
    const r = hero.getBoundingClientRect(), old = W;
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    for (const cv of [ground, layer, skid]) { cv.width = W * dpr; cv.height = H * dpr; }
    for (const x of [g, c, sk]) x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = matchMedia("(min-width:901px)").matches, cb = copy.getBoundingClientRect();
    road = Math.max(44, Math.min(W * .062, 88)); size = road * 1.05;
    const pad = road * .8;
    const box = wide ? [Math.max(W * .57, cb.right - r.left + pad), pad + 6, W - pad - 10, H - pad - 6] : [pad, cb.bottom - r.top + pad + 26, W - pad, H - pad - 6];
    const p = SHAPE.map(([x, y]) => [box[0] + x * (box[2] - box[0]), box[1] + y * (box[3] - box[1])]);
    path = [];
    for (let i = 0; i < p.length; i++) {
      const [a, b, d, e] = [-1, 0, 1, 2].map(k => p[(i + k + p.length) % p.length]);
      for (let t = 0; t < 1; t += 1 / 16) path.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)));
    }
    const at = (x, y) => ({ x: box[0] + x * (box[2] - box[0]), y: box[1] + y * (box[3] - box[1]), vx: 0, vy: 0, a: 0, w: 0 });
    cones = [at(.26, .3), at(.2, .5), at(.26, .72), at(.72, .24), at(.76, .84)];
    if (old !== W) { wp = 8; [v.x, v.y] = path[4]; v.h = Math.atan2(path[8][0] - v.x, v.y - path[8][1]); v.vx = v.vy = 0; }
    paintGround(); draw();
  }

  function trace(x) { x.beginPath(); path.forEach((p, i) => x[i ? "lineTo" : "moveTo"](p[0], p[1])); x.closePath(); }
  function paintGround() {
    g.fillStyle = "#0c1711"; g.fillRect(0, 0, W, H);
    let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < W * H / 260; i++) { g.fillStyle = rnd() > .5 ? "rgba(190,255,170,.055)" : "rgba(0,0,0,.35)"; g.fillRect(rnd() * W, rnd() * H, 1.5, 1.5); }
    g.lineJoin = "round";
    const st = (w, col, dash = []) => { trace(g); g.lineWidth = w; g.strokeStyle = col; g.setLineDash(dash); g.stroke(); };
    st(road + 40, "rgba(87,240,74,.05)"); st(road + 14, "#dfeeda"); st(road + 14, "#1fae3d", [16, 16]); st(road, "#1c2620"); st(2, "rgba(223,238,218,.28)", [12, 18]);
    g.setLineDash([]);
    const a = path[36], b = path[38], n = 6, q = road / n;   // start line
    g.save(); g.translate(a[0], a[1]); g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#0c1711" : "#eef5ea"; g.fillRect(j * q, -road / 2 + i * q, q, q); }
    g.restore();
  }

  function input(now) {
    let x = joy.x, y = joy.y;
    if (keys.has("a") || keys.has("arrowleft")) x -= 1;
    if (keys.has("d") || keys.has("arrowright")) x += 1;
    if (keys.has("w") || keys.has("arrowup")) y -= 1;
    if (keys.has("s") || keys.has("arrowdown")) y += 1;
    const m = Math.hypot(x, y);
    if (m > .08) { lastInput = now; return m > 1 ? [x / m, y / m] : [x, y]; }
    if (still || now - lastInput < 3500) return [0, 0];
    // Autopilot: chase a point a little way ahead on the circuit.
    for (let k = 0; k < path.length && Math.hypot(path[wp][0] - v.x, path[wp][1] - v.y) < road * .95; k++) wp = (wp + 1) % path.length;
    const dx = path[wp][0] - v.x, dy = path[wp][1] - v.y, d = Math.hypot(dx, dy) || 1;
    return [dx / d * .5, dy / d * .5];
  }

  function step(dt, now) {
    const [ix, iy] = input(now), m = Math.hypot(ix, iy), top = road * 7;
    const drone = mode === "drone";
    if (m > .02) {
      let d = Math.atan2(ix, -iy) - v.h; d = Math.atan2(Math.sin(d), Math.cos(d));
      const rate = (drone ? 4 : 5.2) * dt; v.h += Math.max(-rate, Math.min(rate, d));
    }
    if (drone) {
      v.vx += ix * top * 1.9 * dt; v.vy += iy * top * 1.9 * dt;
      const k = Math.exp(-1.7 * dt); v.vx *= k; v.vy *= k;
    } else {
      const fx = Math.sin(v.h), fy = -Math.cos(v.h);
      let f = v.vx * fx + v.vy * fy, s = -v.vx * fy + v.vy * fx;
      f += m * top * 2.2 * dt; f *= Math.exp(-(m > .02 ? 2 : 3) * dt); s *= Math.exp(-5 * dt);
      v.vx = f * fx - s * fy; v.vy = f * fy + s * fx;
      if (Math.abs(s) > road * .55) {
        sk.fillStyle = "rgba(0,0,0,.32)";
        for (const side of [-1, 1]) { sk.beginPath(); sk.arc(v.x - fx * size * .3 - fy * side * size * .3, v.y - fy * size * .3 + fx * side * size * .3, size * .055, 0, 7); sk.fill(); }
      }
    }
    v.x += v.vx * dt; v.y += v.vy * dt;
    const r = size * .5;
    if (v.x < r || v.x > W - r) { v.x = Math.max(r, Math.min(W - r, v.x)); v.vx *= -.4; }
    if (v.y < r || v.y > H - r) { v.y = Math.max(r, Math.min(H - r, v.y)); v.vy *= -.4; }
    for (const o of cones) {
      const dx = o.x - v.x, dy = o.y - v.y, d = Math.hypot(dx, dy) || 1;
      if (!drone && d < size * .5) { const p = Math.hypot(v.vx, v.vy) * 1.2 + 40; o.vx = dx / d * p; o.vy = dy / d * p; o.w = 9; o.x = v.x + dx / d * size * .5; o.y = v.y + dy / d * size * .5; }
      o.x = Math.max(12, Math.min(W - 12, o.x + o.vx * dt)); o.y = Math.max(12, Math.min(H - 12, o.y + o.vy * dt)); o.a += o.w * dt;
      const k = Math.exp(-3 * dt); o.vx *= k; o.vy *= k; o.w *= k;
    }
    spin += dt * 38;
  }

  function draw() {
    c.clearRect(0, 0, W, H); c.drawImage(skid, 0, 0, W, H);
    const q = road * .15;
    for (const o of cones) {
      c.save(); c.translate(o.x, o.y); c.rotate(o.a);
      c.fillStyle = "#c2410c"; c.fillRect(-q, -q, q * 2, q * 2);
      for (const [r, col] of [[.8, "#ff6a1f"], [.55, "#fff"], [.32, "#ff6a1f"]]) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, q * r, 0, 7); c.fill(); }
      c.restore();
    }
    const img = sprites[mode], drone = mode === "drone", s = size * (drone ? 1.35 : 1.15), lift = drone ? size * .42 : 3;
    if (!img.complete) return;
    for (const shadow of [true, false]) {
      c.save(); c.translate(v.x + (shadow ? lift * .6 : 0), v.y + (shadow ? lift : 0)); c.rotate(v.h);
      if (shadow) { c.filter = "brightness(0)"; c.globalAlpha = drone ? .35 : .5; }
      c.drawImage(img, -s / 2, -s / 2, s, s);
      if (drone && !shadow) for (const [x, y] of [[-.26, -.26], [.26, -.26], [-.26, .26], [.26, .26]]) {
        c.save(); c.translate(x * s, y * s); c.rotate(spin * (x * y > 0 ? 1 : -1)); c.fillStyle = "rgba(200,255,185,.35)"; c.fillRect(-s * .19, -1.5, s * .38, 3); c.restore();
      }
      c.restore();
    }
  }

  let fade = 0;
  function frame(now) {
    const dt = Math.min(.033, (now - prev) / 1000 || 0); prev = now;
    step(dt, now);
    if ((fade += dt) > .25) { fade = 0; sk.globalCompositeOperation = "destination-out"; sk.fillStyle = "rgba(0,0,0,.05)"; sk.fillRect(0, 0, W, H); sk.globalCompositeOperation = "source-over"; }
    draw(); raf = running ? requestAnimationFrame(frame) : 0;
  }

  const DRIVE = ["w", "a", "s", "d"], ARROWS = ["arrowup", "arrowdown", "arrowleft", "arrowright"];
  addEventListener("keydown", e => {
    const k = e.key.toLowerCase();
    if (!running || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]") || e.target.closest("input,textarea,select")) return;
    // Arrow keys still scroll the page unless the stick has focus.
    if (DRIVE.includes(k) || (ARROWS.includes(k) && document.activeElement === stick)) { keys.add(k); e.preventDefault(); }
  });
  addEventListener("keyup", e => keys.delete(e.key.toLowerCase()));
  addEventListener("blur", () => keys.clear());

  const move = e => {
    const r = stick.getBoundingClientRect(), R = r.width * .34;
    let x = (e.clientX - r.left - r.width / 2) / R, y = (e.clientY - r.top - r.height / 2) / R; const m = Math.hypot(x, y);
    if (m > 1) { x /= m; y /= m; }
    joy.x = x; joy.y = y; knob.style.transform = `translate(${x * R}px,${y * R}px)`;
  };
  const release = () => { joy.x = joy.y = 0; knob.style.transform = ""; };
  stick.addEventListener("pointerdown", e => { stick.setPointerCapture(e.pointerId); stick.classList.add("held"); move(e); });
  stick.addEventListener("pointermove", e => stick.hasPointerCapture(e.pointerId) && move(e));
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(t, () => { stick.classList.remove("held"); release(); });

  document.querySelectorAll("[name=vehicle]").forEach(i => i.addEventListener("change", () => { mode = i.value; draw(); }));
  new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } if (!running) keys.clear(); }).observe(hero);
  new ResizeObserver(layout).observe(hero);
  document.fonts?.ready.then(layout);
})();
