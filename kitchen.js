/* A dollhouse kitchen, in metres. X runs along the range, Z points towards the stools. */
function buildKitchen(stage, reduced) {
  const T = THREE;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 3, -3, 0.1, 60);
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  stage.append(renderer.domElement);
  const sun = new T.DirectionalLight(0xffecd2, 2.36);
  sun.position.set(4, 8, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, bottom: -5, top: 5, near: 0.2, far: 24 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.014;
  sun.shadow.bias = -0.0003;
  const fill = new T.DirectionalLight(0xffe6be, 1.1);
  fill.position.set(-5, 3, -3);
  scene.add(sun, fill, new T.HemisphereLight(0xfff5e9, 0xf3cdb0, 1.69));
  const group = (parent = scene) => {
    const g = new T.Group();
    parent.add(g);
    return g;
  };
  const base = group(),
    wall = group(),
    side = group(),
    island = group(),
    seats = group(island),
    prep = group(island),
    store = group(island),
    pantry = group();
  const oak = 0xaf6a3e,
    dark = 0x58331e,
    pale = 0xfbedce,
    stone = 0xfff4df,
    brass = 0xd29a47,
    ink = 0x241e1b;
  const materials = new Map(),
    cube = new T.BoxGeometry(),
    orb = new T.SphereGeometry(1, 14, 10);
  function material(c) {
    if (c.isMaterial) return c;
    if (!materials.has(c)) materials.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    return materials.get(c);
  }
  const timber = new T.MeshStandardMaterial({ color: oak });
  function mesh(g, geo, c, x, y, z, w, h, d) {
    const m = new T.Mesh(geo, material(c));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    g.add(m);
    m.receiveShadow = true;
    m.castShadow = true;
    return m;
  }
  const box = (g, c, x, y, z, w, h, d) => mesh(g, cube, c, x, y, z, w, h, d);
  const ball = (g, c, x, y, z, w, h = w, d = w) => mesh(g, orb, c, x, y, z, w, h, d);
  const tubes = new Map();
  function pot(g, c, x, y, z, r, h, taper = 1) {
    if (!tubes.has(taper)) tubes.set(taper, new T.CylinderGeometry(1, taper, 1, 20));
    return mesh(g, tubes.get(taper), c, x, y, z, r, h, r);
  }
  function leaf(g, x, y, z, n, s) {
    pot(g, 0xb46337, x, y + 0.22 * s, z, 0.28 * s, 0.46 * s, 0.73);
    pot(g, dark, x, y + 0.45 * s, z, 0.25 * s, 0.03 * s);
    for (let j = 0; j < n; j++) {
      const a = 2.4 * j,
        b = 0.3 + (0.6 * (j % 4)) / 3,
        l = (0.75 + (j % 5) * 0.16) * s;
      const stem = group(g);
      stem.position.set(x, y + 0.44 * s, z);
      stem.rotation.order = 'YXZ';
      stem.rotation.y = a;
      stem.rotation.x = b;
      pot(stem, 0x47602a, 0, l * 0.36, 0, 0.011 * s, l * 0.72);
      ball(
        stem,
        [0x667d38, 0x42592d, 0x88954b][j % 3],
        0,
        l * 0.82,
        0,
        s * 0.095,
        l * 0.27,
        s * 0.042,
      ).rotation.x = 0.26;
    }
  }
  function jars(g, x, y, z, s = 1) {
    for (let j = 0; j < 3; j++) {
      const h = (0.28 - 0.05 * j) * s;
      pot(g, [0xf7dfb9, 0x924e2f, 0xddae78][j], x + j * 0.22 * s, y + h / 2, z, 0.091 * s, h, 0.87);
      pot(g, dark, x + j * 0.22 * s, y + h, z, 0.089 * s, 0.025 * s);
    }
  }
  function drawers(g, x, z, w, n = 3) {
    for (let j = 0; j < n; j++) {
      const y = 0.09 + (0.79 * (j + 0.5)) / n;
      box(g, timber, x, y, z, w - 0.018, 0.79 / n - 0.014, 0.04);
      box(g, brass, x, y + 0.19 / n, z + 0.04, 0.24, 0.021, 0.044);
    }
  }
  // Plank floor, cutaway walls and a tall framed window.
  box(base, 0xb58959, 0, -0.11, 0, 5.96, 0.2, 4.68);
  for (let i = 0; i < 22; i++)
    box(
      base,
      [0xdbab76, 0xd9a570, 0xd5a068, 0xe2b581][i % 4],
      0,
      -0.014,
      -2.2 + i * 0.21,
      5.9,
      0.04,
      0.206,
    );
  box(wall, pale, 0, 1.36, -2.26, 5.9, 2.72, 0.11);
  box(side, pale, -2.89, 0.54, 0, 0.12, 1.08, 4.6);
  box(side, pale, -2.89, 2.52, 0, 0.12, 0.4, 4.6);
  for (const z of [-1.94, 1.94]) box(side, pale, -2.89, 1.7, z, 0.12, 1.28, 0.72);
  box(side, 0xc2dce0, -2.89, 1.7, 0, 0.035, 1.24, 3.17);
  for (const z of [-1.58, -0.53, 0.53, 1.58]) box(side, ink, -2.85, 1.7, z, 0.13, 1.3, 0.065);
  for (const y of [1.08, 1.88, 2.32]) box(side, ink, -2.85, y, 0, 0.13, 0.06, 3.21);
  // Rear and return benches.
  box(base, dark, -0.59, 0.45, -1.86, 4.47, 0.88, 0.66);
  box(base, stone, -0.59, 0.92, -1.86, 4.55, 0.075, 0.74);
  for (let j = 0; j < 6; j++) drawers(base, -2.45 + j * 0.74, -1.518, 0.74, j % 2 ? 3 : 2);
  box(base, timber, -2.5, 0.45, -0.25, 0.64, 0.88, 2.6);
  box(base, stone, -2.5, 0.92, -0.25, 0.72, 0.075, 2.66);
  for (let i = 0; i < 4; i++) {
    box(base, timber, -2.17, 0.48, -1.19 + 0.64 * i, 0.03, 0.79, 0.62);
    box(base, brass, -2.14, 0.77, -1.19 + 0.64 * i, 0.045, 0.025, 0.21);
  }
  box(base, 0x796a58, -2.48, 0.967, -0.12, 0.49, 0.025, 0.85);
  box(base, 0x4e443a, -2.48, 0.98, -0.12, 0.4, 0.015, 0.75);
  pot(base, brass, -2.7, 1.16, -0.12, 0.026, 0.38);
  box(base, brass, -2.59, 1.35, -0.12, 0.27, 0.052, 0.052);
  box(base, ink, -0.46, 0.97, -1.87, 1.09, 0.035, 0.54);
  for (const x of [-0.8, -0.45, -0.1])
    for (const z of [-2, -1.74]) pot(base, 0x4a4039, x, 1, z, 0.097, 0.034);
  box(wall, stone, -0.46, 2.21, -1.94, 1.14, 0.94, 0.52);
  box(wall, oak, -0.46, 1.76, -1.94, 1.17, 0.08, 0.55);
  for (const x of [-1.94, 0.87])
    for (const y of [1.54, 2.02]) {
      box(wall, oak, x, y, -2.03, 1.26, 0.055, 0.33);
      jars(wall, x - 0.5, y + 0.025, -2.02, 0.93);
      if (y > 2) leaf(wall, x + 0.35, y + 0.03, -2, 8, 0.32);
      else
        for (let j = 0; j < 4; j++)
          pot(wall, stone, x + 0.29, y + 0.055 + j * 0.045, -2.01, 0.17, 0.06, 0.74);
    }
  jars(base, 0.42, 0.964, -1.96, 1.15);
  leaf(base, -2, 0.963, -1.9, 11, 0.43);
  box(base, timber, 2.22, 1.33, -1.84, 1.31, 2.66, 0.74);
  for (let j = 0; j < 2; j++) {
    const x = 1.914 + 0.62 * j;
    box(base, timber, x, 1.34, -1.45, 0.6, 2.59, 0.045);
    box(base, brass, x + (j ? -0.23 : 0.23), 1.32, -1.4, 0.03, 0.44, 0.05);
  }
  for (const y of [1.09, 1.74]) {
    box(base, ink, 1.92, y, -1.396, 0.69, 0.615, 0.08);
    box(base, 0x44342c, 1.92, y - 0.045, -1.35, 0.58, 0.38, 0.02);
    box(base, 0xc5ae90, 1.92, y + 0.16, -1.325, 0.56, 0.034, 0.04);
    for (const x of [1.69, 2.14]) ball(base, brass, x, y + 0.241, -1.344, 0.032);
  }
  leaf(base, -2.36, 0, 1.68, 20, 1.1);
  // Island, upholstered stools, prep extension and open shelf option.
  island.position.set(0.16, 0, 0.65);
  box(island, timber, 0, 0.46, -0.1, 2.78, 0.91, 0.79);
  box(island, stone, 0, 0.95, 0, 2.95, 0.095, 1.08);
  for (let j = 0; j < 54; j++) box(island, timber, -1.35 + j * 0.051, 0.47, 0.303, 0.032, 0.85, 0.024);
  leaf(island, -1.09, 1, -0.18, 10, 0.37);
  pot(island, 0xc08048, 0.93, 1.065, 0.06, 0.24, 0.13, 0.58);
  for (let j = 0; j < 6; j++)
    ball(
      island,
      j % 2 ? 0xe79c19 : 0xffcb2c,
      0.93 + Math.sin(j * 2.3) * 0.12,
      1.15 + (j % 3) * 0.035,
      0.06 + Math.cos(j * 2.3) * 0.1,
      0.084,
    );
  for (const x of [-0.92, 0, 0.92]) {
    for (const dx of [-0.153, 0.153])
      for (const dz of [-0.14, 0.14]) {
        const leg = pot(seats, dark, x + dx, 0.33, 0.67 + dz, 0.03, 0.66, 1.22);
        leg.rotation.z = dx * 0.35;
        leg.rotation.x = -dz * 0.38;
      }
    pot(seats, dark, x, 0.665, 0.67, 0.242, 0.065);
    pot(seats, 0xeac693, x, 0.716, 0.67, 0.235, 0.06);
    for (const dx of [-0.15, 0.15]) pot(seats, dark, x + dx, 0.81, 0.85, 0.025, 0.24);
    box(seats, 0xaa653c, x, 0.935, 0.85, 0.45, 0.14, 0.06);
    box(seats, dark, x, 0.24, 0.51, 0.39, 0.033, 0.034);
  }
  box(prep, timber, 0, 0.47, 0.51, 2.77, 0.9, 0.48);
  box(prep, stone, 0, 0.95, 0.72, 2.95, 0.095, 0.39);
  for (const x of [-0.92, 0, 0.92]) drawers(prep, x, 0.76, 0.91);
  box(prep, oak, 0.25, 1.015, 0.38, 0.87, 0.043, 0.58);
  for (let i = 0; i < 3; i++) ball(prep, 0x9b2916, 0.15 + i * 0.15, 1.1, 0.38, 0.077);
  box(store, timber, 0, 0.07, 0.51, 2.78, 0.1, 0.47);
  box(store, timber, 0, 0.49, 0.51, 2.78, 0.06, 0.47);
  for (const x of [-1.35, -0.44, 0.44, 1.35]) box(store, timber, x, 0.49, 0.51, 0.058, 0.84, 0.47);
  for (const y of [0.125, 0.52]) for (const x of [-0.9, 0, 0.9]) jars(store, x - 0.25, y, 0.58, 1.18);
  box(pantry, timber, 2.55, 1.29, -0.3, 0.64, 2.58, 2.14);
  for (let j = 0; j < 5; j++) {
    const y = 0.1 + j * 0.495;
    box(pantry, oak, 2.09, y, -0.3, 0.37, 0.065, 2.14);
    for (let k = 0; k < 7; k++)
      pot(pantry, k % 2 ? stone : 0xbf8952, 2.12, y + 0.18, -1.16 + k * 0.28, 0.115, 0.29, 0.84);
  }
  for (const z of [-1.35, 0.75]) box(pantry, timber, 2.08, 1.3, z, 0.38, 2.6, 0.07);

  let target = 0.41,
    angle = 1.63,
    layout = 0,
    width = 1,
    inView = false,
    raf = 0,
    last = 0;
  let opening = 0,
    drag = null,
    dirty = true;
  const pieces = [seats, prep, store, pantry];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  function draw(now) {
    raf = 0;
    if (!inView) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const speed = reduced.matches ? 1 : 1 - Math.exp(-dt * 6);
    const step = (a, b) => (Math.abs(a - b) < 0.001 ? b : a + (b - a) * speed);
    angle = step(angle, target);
    opening = step(opening, 1);
    camera.position.set(Math.sin(angle) * 11, 6.6, Math.cos(angle) * 11);
    camera.lookAt(0, 1.03, 0);
    const rear = clamp((Math.cos(angle) + 0.14) * 4) * opening;
    const left = clamp((Math.sin(angle) + 0.34) * 4) * opening;
    if (wall.scale.y !== rear || side.scale.y !== left) dirty = true;
    wall.scale.y = rear;
    side.scale.y = left;
    wall.visible = rear > 0.02;
    side.visible = left > 0.02;
    island.scale.x = step(island.scale.x, width);
    let moving = angle !== target || opening !== 1 || island.scale.x !== width;
    pieces.forEach((part, i) => {
      const dest = Math.min(i, 2) === layout ? 1 : 0;
      const next = step(part.scale.y, dest);
      if (next !== part.scale.y) dirty = true;
      part.scale.y = next;
      part.visible = next > 0.015;
      moving ||= next !== dest;
    });
    if (dirty || island.scale.x !== width) renderer.shadowMap.needsUpdate = true;
    dirty = false;
    renderer.render(scene, camera);
    if (moving) wake();
  }
  function wake() {
    if (!raf && inView) raf = requestAnimationFrame(draw);
  }
  function resize() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const half = Math.max(2.96, (4.01 * h) / w);
    Object.assign(camera, { left: (-half * w) / h, right: (half * w) / h, top: half, bottom: -half });
    camera.updateProjectionMatrix();
    wake();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) {
      resize();
      wake();
    }
  }).observe(stage);
  function turn(dir) {
    target = dir ? target + (dir * Math.PI) / 3 : 0.41;
    wake();
  }
  stage.onpointerdown = (e) => {
    drag = { x: e.clientX, angle };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    if (drag) {
      target = drag.angle - (e.clientX - drag.x) * 0.014;
      wake();
    }
  };
  stage.onlostpointercapture = () => (drag = null);
  stage.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  return {
    resize,
    turn,
    snapshot() {
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/png');
    },
    change(i, size) {
      layout = i;
      width = [0.77, 1, 1.18][size];
      target = [0.41, -0.22, -0.04][layout];
      dirty = true;
      wake();
    },
    finish(i) {
      timber.color.setHex([oak, 0x798367, 0x67422d, 0x1b493d][i]);
      wake();
    },
  };
}
