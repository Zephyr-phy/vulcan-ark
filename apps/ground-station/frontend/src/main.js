import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/**
 * Layer definitions
 */
const LAYERS = [
  { id: "passability", key: "1", title: "Passability Map", desc: "可通行/阻塞结构 · 优先显示哪里能走" },
  { id: "hazards",     key: "2", title: "Hazard Zones",   desc: "高温/有毒/可燃 · 分级边界与提示" },
  { id: "team",        key: "3", title: "Team Tracking",  desc: "队员位置 · 更新频率与安全状态" },
  { id: "victims",     key: "4", title: "Victim + Trust", desc: "被困者位置 · 误差圈/置信度/来源" },
];

const elLayerList   = document.getElementById("layerList");
const elViewport    = document.getElementById("viewport");
const elQuadGrid    = document.getElementById("quadGrid");
const elQuadOverlay = document.getElementById("quadOverlay");

const elConnPill    = document.getElementById("connPill");
const elTsPill      = document.getElementById("tsPill");
const elLayerPill   = document.getElementById("layerPill");
const elViewPill    = document.getElementById("viewPill");
const elViewToolbar = document.getElementById("viewToolbar");

let activeLayer = "passability";
let viewMode = "A"; // A single / B overlay / C quad

/** =======================
 * UI
 * ======================= */
function buildLayerUI() {
  elLayerList.innerHTML = "";
  for (const layer of LAYERS) {
    const btn = document.createElement("div");
    btn.className = "layer-btn" + (layer.id === activeLayer ? " active" : "");
    btn.dataset.layer = layer.id;
    btn.innerHTML = `
      <div class="t">[${layer.key}] ${layer.title}</div>
      <div class="d">${layer.desc}</div>
    `;
    btn.addEventListener("click", () => setActiveLayer(layer.id));
    elLayerList.appendChild(btn);
  }

  window.addEventListener("keydown", (e) => {
    const hit = LAYERS.find(x => x.key === e.key);
    if (hit) setActiveLayer(hit.id);
  });

  elLayerPill.textContent = `Layer: ${activeLayer}`;
}

function buildViewUI() {
  elViewToolbar.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-view]");
    if (!btn) return;
    setViewMode(btn.dataset.view);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "v") return;
    const order = ["A", "B", "C"];
    const idx = order.indexOf(viewMode);
    setViewMode(order[(idx + 1) % order.length]);
  });

  updateViewButtons();
  elViewPill.textContent = `View: ${viewMode}`;
}

function updateViewButtons() {
  for (const b of elViewToolbar.querySelectorAll("button[data-view]")) {
    b.classList.toggle("active", b.dataset.view === viewMode);
  }
}

function setViewMode(mode) {
  viewMode = mode;
  updateViewButtons();
  elViewPill.textContent = `View: ${viewMode}`;

  // show/hide quad UI
  const isC = viewMode === "C";
  elQuadGrid.classList.toggle("show", isC);
  elQuadOverlay.classList.toggle("show", isC);

  // show/hide main canvas
  mainRenderer.domElement.style.display = isC ? "none" : "block";

  applyVisibility();
  resizeAll(); // ensure canvases get correct sizes when toggling
}

function setActiveLayer(id) {
  activeLayer = id;
  for (const node of elLayerList.querySelectorAll(".layer-btn")) {
    node.classList.toggle("active", node.dataset.layer === id);
  }
  elLayerPill.textContent = `Layer: ${activeLayer}`;
  applyVisibility();
}

/** =======================
 * Three.js scene
 * ======================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070b10);

const frustumSize = 120;

// One shared camera (all views sync)
const camera = new THREE.OrthographicCamera(-60, 60, 60, -60, 0.1, 1000);
camera.position.set(80, 120, 80);
camera.lookAt(0, 0, 0);

// One shared controls (bind to viewport DIV, not canvas)
const controls = new OrbitControls(camera, elViewport);
controls.enableRotate = false;
controls.enableDamping = true;
controls.screenSpacePanning = true;
controls.mouseButtons = {
  LEFT: THREE.MOUSE.PAN,
  MIDDLE: THREE.MOUSE.DOLLY,
  RIGHT: THREE.MOUSE.ROTATE,
};

// lights
scene.add(new THREE.AmbientLight(0xffffff, 0.85));
const dir = new THREE.DirectionalLight(0xffffff, 0.5);
dir.position.set(50, 80, 20);
scene.add(dir);

// base map
const grid = new THREE.GridHelper(200, 20, 0x1a2a3a, 0x0e1824);
scene.add(grid);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(220, 220),
  new THREE.MeshBasicMaterial({ color: 0x061018 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.01;
scene.add(floor);

// building blocks placeholder
const building = new THREE.Group();
for (let i = 0; i < 8; i++) {
  const w = 12 + Math.random() * 18;
  const d = 12 + Math.random() * 18;
  const h = 4 + Math.random() * 10;
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      color: 0x0a1520,
      metalness: 0.2,
      roughness: 0.7,
      emissive: 0x050b12,
      emissiveIntensity: 0.4
    })
  );
  box.position.set((Math.random()-0.5)*120, h/2, (Math.random()-0.5)*120);
  building.add(box);
}
scene.add(building);

// layer groups
const passabilityGroup = new THREE.Group();
const hazardGroup      = new THREE.Group();
const teamGroup        = new THREE.Group();
const victimGroup      = new THREE.Group();
scene.add(passabilityGroup, hazardGroup, teamGroup, victimGroup);

function applyVisibility() {
  if (viewMode === "A") {
    passabilityGroup.visible = (activeLayer === "passability");
    hazardGroup.visible      = (activeLayer === "hazards");
    teamGroup.visible        = (activeLayer === "team");
    victimGroup.visible      = (activeLayer === "victims");
  } else {
    // B/C default all on; C will mask per-renderer
    passabilityGroup.visible = true;
    hazardGroup.visible      = true;
    teamGroup.visible        = true;
    victimGroup.visible      = true;
  }
}

function setVisibilityMask(oneLayerId) {
  passabilityGroup.visible = (oneLayerId === "passability");
  hazardGroup.visible      = (oneLayerId === "hazards");
  teamGroup.visible        = (oneLayerId === "team");
  victimGroup.visible      = (oneLayerId === "victims");
}

/** =======================
 * Renderers
 * ======================= */
// Main renderer for A/B
const mainRenderer = new THREE.WebGLRenderer({ antialias: true });
mainRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
mainRenderer.domElement.style.display = "block";
elViewport.appendChild(mainRenderer.domElement);

// Quad renderers for C (4 canvases)
const quadRenderers = [];
const quadCells = [...elQuadGrid.querySelectorAll(".quad-cell")];

for (const cell of quadCells) {
  const r = new THREE.WebGLRenderer({ antialias: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  cell.appendChild(r.domElement);
  quadRenderers.push({ cell, renderer: r, layer: cell.dataset.layer });
}

/** =======================
 * Resize logic (CSS pixels)
 * ======================= */
function resizeCameraTo(w, h) {
  const aspect = w / h;
  camera.left   = -(frustumSize * aspect) / 2;
  camera.right  =  (frustumSize * aspect) / 2;
  camera.top    =  frustumSize / 2;
  camera.bottom = -frustumSize / 2;
  camera.updateProjectionMatrix();
}

function resizeAll() {
  // main (viewport full)
  const w = elViewport.clientWidth;
  const h = elViewport.clientHeight;
  if (w > 0 && h > 0) {
    resizeCameraTo(w, h);
    mainRenderer.setSize(w, h, false);
  }

  // quad (each cell)
  for (const q of quadRenderers) {
    const cw = q.cell.clientWidth;
    const ch = q.cell.clientHeight;
    if (cw > 0 && ch > 0) q.renderer.setSize(cw, ch, false);
  }
}

window.addEventListener("resize", resizeAll);

/** =======================
 * Layer drawing
 * ======================= */
function clearGroup(g) {
  while (g.children.length) {
    const c = g.children.pop();
    c.geometry?.dispose?.();
    if (c.material) {
      if (Array.isArray(c.material)) c.material.forEach(m => m.dispose?.());
      else c.material.dispose?.();
    }
  }
}

function drawBlockedCenters(centers) {
  clearGroup(passabilityGroup);
  const mat = new THREE.MeshBasicMaterial({ color: 0xff4466, transparent: true, opacity: 0.35 });
  for (const [x, y, z] of centers) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(6, 24), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    passabilityGroup.add(m);
  }
}

function drawHazards(hazards) {
  clearGroup(hazardGroup);
  for (const h of hazards) {
    const color =
      h.level === "high" ? 0xff2b2b :
      h.level === "med"  ? 0xffb020 :
                           0x66f0ff;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(4.5, 6.5, 32),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(h.pos[0], 0.03, h.pos[2]);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(1.3, 18, 18),
      new THREE.MeshBasicMaterial({ color })
    );
    dot.position.set(h.pos[0], 1.2, h.pos[2]);

    hazardGroup.add(ring, dot);
  }
}

function drawTeam(team) {
  clearGroup(teamGroup);
  const mat = new THREE.MeshBasicMaterial({ color: 0x66f0ff });
  for (const m of team) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(1.5, 18, 18), mat);
    dot.position.set(m.pos[0], 1.5, m.pos[2]);
    teamGroup.add(dot);
  }
}

function drawVictims(victims) {
  clearGroup(victimGroup);
  for (const v of victims) {
    const alpha = Math.min(Math.max(v.confidence ?? 0.6, 0.25), 0.95);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 18, 18),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: alpha })
    );
    dot.position.set(v.pos[0], 1.7, v.pos[2]);

    const err = v.error_m ?? 5;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(err * 0.6, err * 0.6 + 1.2, 42),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(v.pos[0], 0.03, v.pos[2]);

    victimGroup.add(dot, ring);
  }
}

/** =======================
 * WebSocket (relative host)
 * ======================= */
let ws = null;

function connectWS() {
  const wsProto = location.protocol === "https:" ? "wss" : "ws";
  const url = `${wsProto}://${location.host}/ws/telemetry`;
  ws = new WebSocket(url);

  ws.onopen = () => { elConnPill.textContent = "WS: online"; };
  ws.onclose = () => { elConnPill.textContent = "WS: offline"; setTimeout(connectWS, 1200); };
  ws.onerror = () => { elConnPill.textContent = "WS: error"; };

  ws.onmessage = (ev) => {
    try {
      const pkt = JSON.parse(ev.data);
      elTsPill.textContent = `Last: ${pkt.ts ?? "--"}`;

      const layers = pkt.layers ?? {};
      const p = layers.passability?.payload?.blocked_centers ?? [];
      const h = layers.hazards?.payload?.hazards ?? [];
      const t = layers.team?.payload?.team ?? [];
      const v = layers.victims?.payload?.victims ?? [];

      drawBlockedCenters(p);
      drawHazards(h);
      drawTeam(t);
      drawVictims(v);
    } catch {}
  };
}

/** =======================
 * Render loop
 * ======================= */
function renderAB() {
  // A/B: standard single canvas
  mainRenderer.render(scene, camera);
}

function renderC() {
  // C: 4 canvases, each shows one layer
  // Backup current visibility (so switching back to A/B stays consistent)
  const prev = {
    p: passabilityGroup.visible,
    h: hazardGroup.visible,
    t: teamGroup.visible,
    v: victimGroup.visible,
  };

  for (const q of quadRenderers) {
    setVisibilityMask(q.layer);
    q.renderer.render(scene, camera);
  }

  // restore
  passabilityGroup.visible = prev.p;
  hazardGroup.visible      = prev.h;
  teamGroup.visible        = prev.t;
  victimGroup.visible      = prev.v;
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();

  if (viewMode === "C") renderC();
  else renderAB();
}

/** =======================
 * Boot
 * ======================= */
buildLayerUI();
buildViewUI();
applyVisibility();
resizeAll();
connectWS();
animate();