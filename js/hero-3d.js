/* =========================================================
   Jibson hero — real-time 3D iPhone mockups (Three.js)
   Loaded as a classic script and pulls Three.js in through the
   import map, so it also works when index.html is opened
   directly from disk.
   ========================================================= */
(async () => {
  const stage = document.getElementById("hero-stage");
  const canvas = document.getElementById("iphone-canvas");
  if (!stage || !canvas) return;

  let THREE, RoomEnvironment, RoundedBoxGeometry;
  try {
    THREE = await import("three");
    ({ RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js"));
    ({ RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js"));
  } catch (err) {
    console.warn("3D preview unavailable:", err);
    stage.classList.add("is-fallback");
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Make sure brand fonts are ready before painting them onto the screen texture
  try {
    await Promise.all([
      document.fonts.load('800 100px "Manrope"'),
      document.fonts.load('600 100px "Manrope"'),
      document.fonts.load('600 40px "DM Sans"'),
      document.fonts.load('400 40px "DM Sans"'),
    ]);
  } catch (_) {}

  /* ---------------- Renderer / scene ---------------- */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    stage.classList.add("is-fallback");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 6);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff2e0, 0.7);
  fill.position.set(-4, 1, 3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xd7ed92, 1.4);
  rim.position.set(-2, 3, -5);
  scene.add(rim);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  /* ---------------- iPhone dimensions (≈ real proportions) ---------------- */
  const W = 0.716; // width
  const H = 1.476; // height
  const D = 0.083; // depth
  const R = 0.118; // corner radius
  const BEVEL = 0.014; // rounded titanium edge
  const GLASS_W = W - BEVEL * 2;
  const GLASS_H = H - BEVEL * 2;
  const GLASS_R = R - BEVEL;
  const BEZEL = 0.022;
  const SCREEN_W = GLASS_W - BEZEL * 2;
  const SCREEN_H = GLASS_H - BEZEL * 2;
  const SCREEN_R = GLASS_R - BEZEL;

  /* ---------------- Helpers ---------------- */
  function roundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  // ShapeGeometry UVs are in world units — normalise them to 0..1
  function shapePlane(w, h, r, segments = 48) {
    const geo = new THREE.ShapeGeometry(roundedRectShape(w, h, r), segments);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
    }
    uv.needsUpdate = true;
    return geo;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function makeTexture(cnv) {
    const tex = new THREE.CanvasTexture(cnv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  /* ---------------- Lock screen texture ---------------- */
  function createScreenTexture() {
    const cw = 1100;
    const ch = Math.round(cw * (SCREEN_H / SCREEN_W));
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    const ctx = c.getContext("2d");

    // Wallpaper
    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, "#0f2a20");
    bg.addColorStop(0.45, "#1f4a39");
    bg.addColorStop(1, "#0b1d16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    const blob = (x, y, r, color) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cw, ch);
    };
    blob(cw * 0.85, ch * 0.78, cw * 0.95, "rgba(215,237,146,0.85)");
    blob(cw * 0.1, ch * 0.95, cw * 0.7, "rgba(135,168,60,0.55)");
    blob(cw * 0.2, ch * 0.25, cw * 0.6, "rgba(64,120,95,0.45)");

    // Flowing ribbons
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = "#f4ffd6";
    ctx.lineWidth = cw * 0.006;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      const off = i * cw * 0.05;
      ctx.moveTo(-50, ch * 0.62 + off);
      ctx.bezierCurveTo(cw * 0.3, ch * 0.48 + off, cw * 0.6, ch * 0.82 + off, cw + 50, ch * 0.55 + off);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "alphabetic";

    // Status bar
    ctx.font = `600 ${cw * 0.046}px "DM Sans", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("9:41", cw * 0.17, ch * 0.04);
    // signal
    for (let i = 0; i < 4; i++) {
      const bh = cw * (0.012 + i * 0.006);
      roundRect(ctx, cw * 0.72 + i * cw * 0.016, ch * 0.037 - bh, cw * 0.011, bh, 3);
      ctx.fill();
    }
    // wifi
    ctx.save();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = cw * 0.008;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cw * 0.81, ch * 0.039, cw * (0.008 + i * 0.011), Math.PI * 1.25, Math.PI * 1.75);
      ctx.stroke();
    }
    ctx.restore();
    // battery
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = cw * 0.004;
    roundRect(ctx, cw * 0.845, ch * 0.0235, cw * 0.06, cw * 0.03, cw * 0.008);
    ctx.stroke();
    roundRect(ctx, cw * 0.85, ch * 0.0265, cw * 0.05, cw * 0.019, cw * 0.005);
    ctx.fill();
    ctx.restore();

    // Dynamic Island
    ctx.fillStyle = "#000";
    const diW = cw * 0.31;
    const diH = cw * 0.09;
    roundRect(ctx, (cw - diW) / 2, ch * 0.016, diW, diH, diH / 2);
    ctx.fill();
    ctx.fillStyle = "#0d1626";
    ctx.beginPath();
    ctx.arc(cw / 2 + diW * 0.32, ch * 0.016 + diH / 2, diH * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Date + time
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.textAlign = "center";
    ctx.font = `600 ${cw * 0.052}px "DM Sans", sans-serif`;
    ctx.fillText("Tuesday 8 December", cw / 2, ch * 0.135);
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${cw * 0.3}px "Manrope", sans-serif`;
    ctx.fillText("9:41", cw / 2, ch * 0.27);

    // Widgets row
    const widget = (cx, label, value, pct, color) => {
      const cy = ch * 0.335;
      const r = cw * 0.075;
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = cw * 0.012;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.78, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = `700 ${cw * 0.036}px "DM Sans", sans-serif`;
      ctx.fillText(value, cx, cy + cw * 0.013);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.font = `500 ${cw * 0.026}px "DM Sans", sans-serif`;
      ctx.fillText(label, cx, cy + r + cw * 0.04);
    };
    widget(cw * 0.22, "AirPods", "100", 1, "#d7ed92");
    widget(cw * 0.41, "Watch", "86", 0.86, "#d7ed92");
    widget(cw * 0.6, "Case", "72", 0.72, "#f6c26b");
    widget(cw * 0.79, "Steps", "8.2k", 0.64, "#9fe0c3");

    // Notification card
    const nx = cw * 0.06;
    const ny = ch * 0.6;
    const nw = cw * 0.88;
    const nh = cw * 0.24;
    ctx.fillStyle = "rgba(245,250,240,0.22)";
    roundRect(ctx, nx, ny, nw, nh, cw * 0.06);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
    // app icon
    const ix = nx + cw * 0.04;
    const iy = ny + (nh - cw * 0.12) / 2;
    ctx.fillStyle = "#d7ed92";
    roundRect(ctx, ix, iy, cw * 0.12, cw * 0.12, cw * 0.03);
    ctx.fill();
    ctx.fillStyle = "#214b3b";
    ctx.textAlign = "center";
    ctx.font = `800 ${cw * 0.07}px "Manrope", sans-serif`;
    ctx.fillText("j.", ix + cw * 0.06, iy + cw * 0.085);
    // text
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${cw * 0.04}px "DM Sans", sans-serif`;
    ctx.fillText("Jibson", ix + cw * 0.16, ny + nh * 0.36);
    ctx.font = `400 ${cw * 0.036}px "DM Sans", sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillText("Your MagSafe charger is out", ix + cw * 0.16, ny + nh * 0.6);
    ctx.fillText("for delivery — arriving today.", ix + cw * 0.16, ny + nh * 0.81);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = `500 ${cw * 0.03}px "DM Sans", sans-serif`;
    ctx.fillText("now", nx + nw - cw * 0.05, ny + nh * 0.36);

    // Bottom shortcuts
    const shortcut = (cx, draw) => {
      const cy = ch * 0.92;
      ctx.fillStyle = "rgba(10,20,15,0.42)";
      ctx.beginPath();
      ctx.arc(cx, cy, cw * 0.068, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.fillStyle = "#fff";
      ctx.lineWidth = cw * 0.008;
      draw(cx, cy);
    };
    shortcut(cw * 0.17, (x, y) => {
      roundRect(ctx, x - cw * 0.014, y - cw * 0.03, cw * 0.028, cw * 0.06, cw * 0.008);
      ctx.stroke();
    });
    shortcut(cw * 0.83, (x, y) => {
      roundRect(ctx, x - cw * 0.032, y - cw * 0.02, cw * 0.064, cw * 0.046, cw * 0.01);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y + cw * 0.003, cw * 0.011, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Home indicator
    ctx.fillStyle = "#fff";
    roundRect(ctx, cw * 0.33, ch * 0.982, cw * 0.34, cw * 0.012, cw * 0.006);
    ctx.fill();

    return makeTexture(c);
  }

  /* ---------------- Back glass texture ---------------- */
  function createBackTexture(base, light) {
    const cw = 900;
    const ch = Math.round(cw * (GLASS_H / GLASS_W));
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    const ctx = c.getContext("2d");

    const g = ctx.createLinearGradient(0, 0, cw, ch);
    g.addColorStop(0, light);
    g.addColorStop(0.55, base);
    g.addColorStop(1, base);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);

    // matte grain
    const img = ctx.getImageData(0, 0, cw, ch);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 10;
      img.data[i] += n;
      img.data[i + 1] += n;
      img.data[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);

    // MagSafe ring hint
    const cx = cw / 2;
    const cy = ch * 0.55;
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = cw * 0.012;
    ctx.beginPath();
    ctx.arc(cx, cy, cw * 0.28, 0, Math.PI * 2);
    ctx.stroke();

    // Jibson mark
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${cw * 0.13}px "Manrope", sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.fillText("jibson", cx - cw * 0.02, cy);
    const tw = ctx.measureText("jibson").width;
    ctx.fillStyle = "#c8e27a";
    ctx.beginPath();
    ctx.arc(cx - cw * 0.02 + tw / 2 + cw * 0.025, cy + cw * 0.035, cw * 0.016, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `600 ${cw * 0.03}px "DM Sans", sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillText("Designed for everyday", cx, ch * 0.9);

    return makeTexture(c);
  }

  /* ---------------- iPhone builder ---------------- */
  function buildIPhone({ frameColor, backBase, backLight, plateauColor, screenTexture }) {
    const phone = new THREE.Group();

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: frameColor,
      metalness: 1,
      roughness: 0.32,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
    });

    // Titanium body with rounded edges
    const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(GLASS_W, GLASS_H, GLASS_R), {
      depth: D - BEVEL * 2,
      bevelEnabled: true,
      bevelThickness: BEVEL,
      bevelSize: BEVEL,
      bevelSegments: 10,
      curveSegments: 40,
    });
    bodyGeo.translate(0, 0, -(D - BEVEL * 2) / 2);
    phone.add(new THREE.Mesh(bodyGeo, frameMat));

    // Front: black glass + display
    const frontGlass = new THREE.Mesh(
      shapePlane(GLASS_W, GLASS_H, GLASS_R),
      new THREE.MeshPhysicalMaterial({ color: 0x050607, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 })
    );
    frontGlass.position.z = D / 2 + 0.0006;
    phone.add(frontGlass);

    if (screenTexture) {
      const screen = new THREE.Mesh(
        shapePlane(SCREEN_W, SCREEN_H, SCREEN_R),
        new THREE.MeshStandardMaterial({
          color: 0x000000,
          emissive: 0xffffff,
          emissiveMap: screenTexture,
          emissiveIntensity: 1,
          roughness: 0.08,
          metalness: 0,
          toneMapped: false,
        })
      );
      screen.position.z = D / 2 + 0.0012;
      phone.add(screen);
    }

    // Back: frosted glass + camera
    const back = new THREE.Group();
    back.rotation.y = Math.PI;
    back.position.z = -D / 2;
    phone.add(back);

    const backGlass = new THREE.Mesh(
      shapePlane(GLASS_W, GLASS_H, GLASS_R),
      new THREE.MeshPhysicalMaterial({
        map: createBackTexture(backBase, backLight),
        roughness: 0.55,
        metalness: 0.1,
        clearcoat: 0.3,
        clearcoatRoughness: 0.6,
      })
    );
    backGlass.position.z = 0.0006;
    back.add(backGlass);

    // Camera plateau
    const MOD = 0.355;
    const modX = -GLASS_W / 2 + 0.032 + MOD / 2;
    const modY = GLASS_H / 2 - 0.032 - MOD / 2;
    const plateauGeo = new THREE.ExtrudeGeometry(roundedRectShape(MOD - 0.012, MOD - 0.012, 0.08), {
      depth: 0.004,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.006,
      bevelSegments: 6,
      curveSegments: 24,
    });
    const plateau = new THREE.Mesh(
      plateauGeo,
      new THREE.MeshPhysicalMaterial({ color: plateauColor, roughness: 0.12, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 })
    );
    plateau.position.set(modX, modY, 0.002);
    back.add(plateau);

    const ringMat = new THREE.MeshPhysicalMaterial({ color: frameColor, metalness: 1, roughness: 0.22 });
    const ringDarkMat = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.4 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x05070b, roughness: 0.02, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0 });
    const coatMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d2440,
      roughness: 0.05,
      metalness: 0.9,
      iridescence: 1,
      iridescenceIOR: 1.6,
      clearcoat: 1,
    });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x010101 });

    const LR = 0.068; // lens ring radius
    const lens = (x, y) => {
      const g = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(LR, LR * 1.04, 0.03, 64), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.z = 0.015;
      g.add(ring);

      const inner = new THREE.Mesh(new THREE.CylinderGeometry(LR * 0.84, LR * 0.84, 0.032, 64), ringDarkMat);
      inner.rotation.x = Math.PI / 2;
      inner.position.z = 0.016;
      g.add(inner);

      const glass = new THREE.Mesh(new THREE.CircleGeometry(LR * 0.8, 64), glassMat);
      glass.position.z = 0.0325;
      g.add(glass);

      const coat = new THREE.Mesh(new THREE.CircleGeometry(LR * 0.46, 64), coatMat);
      coat.position.z = 0.033;
      g.add(coat);

      const pupil = new THREE.Mesh(new THREE.CircleGeometry(LR * 0.2, 48), pupilMat);
      pupil.position.z = 0.0335;
      g.add(pupil);

      g.position.set(modX + x, modY + y, 0.008);
      back.add(g);
    };
    lens(-0.085, 0.088);
    lens(-0.085, -0.088);
    lens(0.09, 0);

    // Flash + LiDAR + mic
    const flash = new THREE.Mesh(
      new THREE.CylinderGeometry(0.027, 0.027, 0.006, 40),
      new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.35, emissive: 0x2a2416 })
    );
    flash.rotation.x = Math.PI / 2;
    flash.position.set(modX + 0.095, modY + 0.115, 0.012);
    back.add(flash);

    const lidar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.006, 40), glassMat);
    lidar.rotation.x = Math.PI / 2;
    lidar.position.set(modX + 0.095, modY - 0.115, 0.012);
    back.add(lidar);

    const mic = new THREE.Mesh(new THREE.CircleGeometry(0.007, 20), pupilMat);
    mic.position.set(modX + 0.035, modY + 0.13, 0.0115);
    back.add(mic);

    // Side buttons
    const btnMat = frameMat;
    const button = (side, y, h) => {
      const b = new THREE.Mesh(new RoundedBoxGeometry(0.014, h, 0.034, 3, 0.006), btnMat);
      b.position.set(side * (W / 2 + 0.002), y, 0);
      phone.add(b);
    };
    button(1, 0.22, 0.17); // side / power
    button(-1, 0.42, 0.06); // action button
    button(-1, 0.26, 0.11); // volume up
    button(-1, 0.11, 0.11); // volume down
    // Camera Control-style button
    button(1, -0.18, 0.09);

    // Antenna bands
    const bandMat = new THREE.MeshStandardMaterial({ color: 0x8e9288, roughness: 0.6 });
    [-1, 1].forEach((sx) =>
      [-1, 1].forEach((sy) => {
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.012, D * 0.62), bandMat);
        band.position.set(sx * (W / 2 + 0.0005), sy * (H / 2 - 0.2), 0);
        phone.add(band);
      })
    );

    return phone;
  }

  /* ---------------- Build the scene ---------------- */
  const rig = new THREE.Group(); // receives drag + parallax
  scene.add(rig);

  const frontPhone = buildIPhone({
    frameColor: 0xc9c4b8, // natural titanium
    backBase: "#bdb7a9",
    backLight: "#d8d3c6",
    plateauColor: 0xc8c2b4,
    screenTexture: createScreenTexture(),
  });

  const backPhone = buildIPhone({
    frameColor: 0x46524a, // deep green titanium
    backBase: "#203f33",
    backLight: "#3b6352",
    plateauColor: 0x2a4a3d,
    screenTexture: null,
  });

  const frontPivot = new THREE.Group();
  const backPivot = new THREE.Group();
  frontPivot.add(frontPhone);
  backPivot.add(backPhone);
  rig.add(backPivot, frontPivot);

  const SCALE = 1.22;
  frontPhone.scale.setScalar(SCALE);
  backPhone.scale.setScalar(SCALE);

  // Resting poses
  const poses = {
    front: { x: 0.42, y: -0.05, z: 0.35, rx: -0.05, ry: -0.38, rz: 0.05 },
    back: { x: -0.5, y: 0.14, z: -0.45, rx: 0.06, ry: Math.PI + 0.5, rz: -0.12 },
  };

  // Soft contact shadow
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d");
  const sg = sctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  sg.addColorStop(0, "rgba(20,35,28,0.38)");
  sg.addColorStop(0.5, "rgba(20,35,28,0.12)");
  sg.addColorStop(1, "rgba(20,35,28,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.9),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -1.18, 0);
  rig.add(shadow);

  /* ---------------- Sizing ---------------- */
  function resize() {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep both phones framed on narrow and wide layouts
    const fitHeight = 3.0;
    const fitWidth = 2.6;
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const distH = fitHeight / 2 / Math.tan(vFov / 2);
    const distW = fitWidth / 2 / (Math.tan(vFov / 2) * camera.aspect);
    camera.position.z = Math.max(distH, distW);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  /* ---------------- Interaction ---------------- */
  const pointer = { x: 0, y: 0 };
  const parallax = { x: 0, y: 0 };
  let dragging = false;
  let lastX = 0;
  let spin = 0; // drag rotation offset
  let spinVel = 0;

  const hero = stage.closest(".hero") || stage;
  hero.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  });
  hero.addEventListener("pointerleave", () => {
    pointer.x = 0;
    pointer.y = 0;
  });

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    spinVel = dx * 0.01;
    spin += spinVel;
  });
  const endDrag = () => (dragging = false);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  /* ---------------- Animation loop ---------------- */
  const clock = new THREE.Clock();
  const INTRO = 1.6;
  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(stage);

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function applyPose(pivot, pose, t, phase, intro) {
    const float = reduceMotion ? 0 : Math.sin(t * 1.1 + phase) * 0.045;
    const sway = reduceMotion ? 0 : Math.sin(t * 0.6 + phase) * 0.06;
    pivot.position.set(pose.x, pose.y + float - (1 - intro) * 1.4, pose.z);
    pivot.rotation.set(pose.rx + sway * 0.3, pose.ry + sway - (1 - intro) * 0.9, pose.rz);
  }

  let firstFrame = true;
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;

    const t = clock.getElapsedTime();
    const intro = reduceMotion ? 1 : easeOut(Math.min(t / INTRO, 1));

    applyPose(frontPivot, poses.front, t, 0, intro);
    applyPose(backPivot, poses.back, t, 1.8, easeOut(Math.min(Math.max((t - 0.15) / INTRO, 0), 1)));

    // Drag inertia, then ease back to rest
    if (!dragging) {
      spin += spinVel;
      spinVel *= 0.92;
      spin *= 0.965;
    }

    parallax.x += (pointer.x - parallax.x) * 0.05;
    parallax.y += (pointer.y - parallax.y) * 0.05;
    rig.rotation.y = spin + parallax.x * 0.22;
    rig.rotation.x = parallax.y * 0.1;

    shadow.material.opacity = 0.75 + Math.sin(t * 1.1) * 0.1;

    renderer.render(scene, camera);

    if (firstFrame) {
      firstFrame = false;
      stage.classList.add("is-ready");
    }
  }
  tick();
})();
