// Ported from the original single-file Ember & Wick three.js scene.
// three + addons now come from npm (no importmap / CDN).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODEL_URLS } from './models';
import { PRODUCTS, CUT_POSE, DESCRIPTIONS, SHIPPING, PAYMENTS, STORES } from './data';
import { go, startRouter, parseHash, setTitle, bindTitleResolver } from '../router';
import { bootI18n, applyI18n, setLang, getLang, t, prod, onLangChange, LANGS } from './i18n';
// Backend integration seam (in-memory until a real endpoint is configured in sdk.js).
// In-memory until an endpoint is configured in sdk.js; never sent or persisted.
import { getSdk } from '../integrations/sdk';
// Per-page modules: page-local pure helpers (price parse, money format,
// email/card validation) and the easing maths are imported from their own
// modules instead of living inline in the engine.
import { priceNum } from '../pages/cart';
import { money, validEmail, luhn } from '../pages/checkout';
import { easeBezier, bezier1d, bezier1dDeriv } from './easing';

export function initEmberWick() {
  if ((window as any).__EW_INIT__) return; (window as any).__EW_INIT__ = true;

// ===== CONSTANTS =====
const FRAME_W = 1440, FRAME_H = 900;
// Products must stay grounded: no x/z tilt and no vertical offset, otherwise a
// tilted cylinder lifts its base off the floor and reads as "floating".
// Only yaw (ry) and horizontal/depth scatter are kept for an editorial feel.
// Products must stay grounded: no x/z tilt or vertical offset, or a tilted
// cylinder lifts off the floor and reads as floating. Keep only yaw (ry) and
// horizontal/depth scatter for an editorial feel.

// ===== STATE =====
let frame = { x:0, y:0, w:0, h:0, s:1 };
// view: 'hero' | 'browse' | 'list' | 'detail'  — four-state one-way flow
let view = 'hero';
let transitioning = false;
let poseT = 1;        // 0 = centered (browse), 1 = shifted-right (hero)
let poseAnim = null;  // {from,to,t0,dur,e1,e2} pose transition timeline
let currentIdx = 1; // fig default
let basketCount = 0;

// Featured "quiet evening" set shown statically on the FIRST screen. Chosen as a
// CONTIGUOUS run in the row so hiding the others leaves no interior gap and needs
// no re-spacing (which previously made the hero transition look jumpy).
// Two screens on ONE short horizontal axis: the copy screen (hero) and the
// add-to-cart screen (browse). A single left/right swipe pans by exactly one panel
// and switches screens — there is no long carousel, so products can never be
// scrolled out of frame. Both screens show the FULL product row.
// The two screens share one short axis: copy (hero) and add-to-cart (browse).
// One step left/right switches them; it is not a long carousel, so products
// never leave the frame, and both screens show the full catalogue.
const COL_STEP = 260;      // one-panel travel (frame px) between the two screens
const HERO_COL = -COL_STEP;
const BROWSE_COL = 0;      // browse parks the row centred (poseT = 0)

let colT = HERO_COL, colC = HERO_COL; // boot on the copy screen (poseT=1)
let scrollVel = 0; // inertia velocity for sideways browsing
// Horizontal pan tuning: step per arrow key.
// Horizontal pan: each arrow key moves one step.
let scrollUnlocked = false;
let hoverKey = null, hoverSpring = {};
let mouse = { x: 0, y: 0 };
let panBackProgress = -1;
let descentY = 0, descentS = 0;
let clusterGroup, sphereGroup;
let productMeshes = {};
let contactShadows = {};
let labelMeshes = {};
let hotspotEl, barPrice, barName, editSection, editBlock;

// ===== SETUP =====
const canvas = document.getElementById('gl');
const ghostCanvas = document.getElementById('ghost');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.VSMShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(13, FRAME_W/FRAME_H, 1, 200);
camera.position.set(0, 3.1, 42);
camera.lookAt(0, 2.15, 0);

// Environment
const pmrem = new THREE.PMREMGenerator(renderer);
const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envMap;
// r163+ applies this automatically; on three 0.160 it is ignored, so each
// procedural material below sets envMapIntensity explicitly.
// r163+ applies this automatically; three 0.160 ignores it, so procedural
// materials below set envMapIntensity explicitly.
scene.environmentIntensity = 0.3;

// Lights
const hemi = new THREE.HemisphereLight(0xfff0d6, 0x8a6f45, 0.55);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffeed2, 2.25);
key.position.set(-15, 12, 5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -16; key.shadow.camera.right = 16;
key.shadow.camera.top = 12; key.shadow.camera.bottom = -8;
key.shadow.camera.near = 1; key.shadow.camera.far = 60;
key.shadow.radius = 18; key.shadow.blurSamples = 24;
key.shadow.bias = -0.0004;
scene.add(key);
const rim = new THREE.DirectionalLight(0xffe9c4, 0.5);
rim.position.set(10, 6, -6);
scene.add(rim);
const fill = new THREE.DirectionalLight(0xf3e2c4, 0.32);
fill.position.set(12, 3, 14);
scene.add(fill);

// Floor (shadow-only)
const floorGeo = new THREE.PlaneGeometry(200, 120);
const floorMat = new THREE.ShadowMaterial({ color: 0x5a4022, opacity: 0.5 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI/2;
floor.receiveShadow = true;
scene.add(floor);

// ===== HELPERS =====
function solveCalibration(box) {
  const [bxL, bxR, bxT, bxB] = box;
  const cx = (bxL + bxR) / 2, cy = (bxT + bxB) / 2;
  const bw = bxR - bxL, bh = bxB - bxT;
  // Pixels per unit at depth z
  // ppU = FRAME_H / (2 * dist(camera, (0,1.5,z)) * tan(6.5deg))
  const tanHalf = Math.tan(6.5 * Math.PI / 180);
  const getPPU = (z) => {
    const d = Math.sqrt((42-z)*(42-z) + (3.1-1.5)*(3.1-1.5) + 0);
    return FRAME_H / (2 * d * tanHalf);
  };
  // Calibration works in frame pixels, so the viewport offset must not be active.
  // Calibration is in 1440x900 frame pixels; the viewport offset must be
// cleared during projection or the result shifts.
  camera.clearViewOffset();
  const savedAspect = camera.aspect;
  camera.aspect = FRAME_W / FRAME_H;
  camera.updateProjectionMatrix();
  // Estimate z from the ray through bottom-center of box
  const ndcX = (cx / FRAME_W) * 2 - 1;
  const ndcY = -(bxB / FRAME_H) * 2 + 1;
  const dir = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
  const tRay = (0 - camera.position.y) / dir.y;
  const hitZ = camera.position.z + dir.z * tRay;
  const ppU = getPPU(hitZ);
  const radius = (bw / 2) / ppU;
  const z = hitZ - 0.55 * radius;
  // Solve H via bisection
  let hLo = 0.1, hHi = 8;
  for (let i = 0; i < 20; i++) {
    const mid = (hLo + hHi) / 2;
    const worldTop = mid;
    const wpos = new THREE.Vector3(0, worldTop, z);
    wpos.project(camera);
    const pxY = (1 - (wpos.y * 0.5 + 0.5)) * FRAME_H;
    if (pxY > bxT) hLo = mid; else hHi = mid;
  }
  const H = (hLo + hHi) / 2;
  // Offset: ndcX maps from center
  const offsetX = ndcX * Math.tan(6.5 * Math.PI / 180) * camera.aspect * (camera.position.z - z);
  // Restore camera state used by the live view.
  // Restore the camera state needed for the live view.
  camera.aspect = savedAspect;
  camera.updateProjectionMatrix();
  updateScale();
  return { x: offsetX, y: 0, z, r: radius, H, ppU };
}

function createBumpMap(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i+1] = img.data[i+2] = v;
    img.data[i+3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createLabelTexture(lines, w, h) {
  const scale = 4;
  const c = document.createElement('canvas');
  c.width = w * scale; c.height = h * scale;
  const ctx = c.getContext('2d');
  ctx.scale(scale, scale);
  // Gold fill
  ctx.fillStyle = '#EAC566';
  ctx.fillRect(0, 0, w, h);
  // Paper noise
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x += 2) {
      const v = (Math.random() - 0.5) * 12;
      ctx.fillStyle = `rgba(${120+v},${80+v},${10+v},0.03)`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  // Edge shade
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(120,80,10,0.2)');
  grad.addColorStop(0.18, 'rgba(120,80,10,0)');
  grad.addColorStop(0.82, 'rgba(120,80,10,0)');
  grad.addColorStop(1, 'rgba(120,80,10,0.2)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  // Wordmark
  ctx.fillStyle = '#1C1305';
  ctx.textAlign = 'center';
  // Fit the wordmark inside the label instead of letting it clip at both ends.
  // Fit label width so the mark is not cropped at either end.
  const maxTextW = w * 0.84;
  let nameFs = h * 0.27;
  ctx.font = `500 ${nameFs}px Lora, serif`;
  let nameTw = ctx.measureText('Ember & Wick').width;
  if (nameTw > maxTextW) {
    nameFs = nameFs * maxTextW / nameTw;
    ctx.font = `500 ${nameFs}px Lora, serif`;
  }
  const nameY = h * 0.38;
  ctx.fillText('Ember & Wick', w/2, nameY);
  // Rule
  ctx.fillRect(w*0.46, nameY + h*0.06, w*0.08, 1);
  // Lines
  let subFs = h * 0.115;
  ctx.font = `600 ${subFs}px Geist, sans-serif`;
  ctx.letterSpacing = '0.012em';
  const longest = Math.max(ctx.measureText(lines[0]).width, ctx.measureText(lines[1]).width);
  if (longest > maxTextW) {
    subFs = subFs * maxTextW / longest;
    ctx.font = `600 ${subFs}px Geist, sans-serif`;
  }
  ctx.fillText(lines[0], w/2, nameY + h*0.28);
  ctx.fillText(lines[1], w/2, nameY + h*0.44);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadow(r) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64,64,0,64,64,64);
  grad.addColorStop(0, 'rgba(59,40,16,0.55)');
  grad.addColorStop(0.5, 'rgba(59,40,16,0.55)');
  grad.addColorStop(0.6, 'rgba(59,40,16,0.275)');
  grad.addColorStop(0.75, 'rgba(59,40,16,0.088)');
  grad.addColorStop(1, 'rgba(59,40,16,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,128,128);
  const tex = new THREE.CanvasTexture(c);
  const geo = new THREE.PlaneGeometry(r*3.5, r*2.6);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: 0x3b2810, opacity: 0.55 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI/2;
  mesh.position.y = 0.004;
  return mesh;
}

// ===== SCENE BUILD =====
let productCalib = {};
// Pixels per unit at the product row depth; filled after calibration.
// Pixels per world unit at product depth; written after calibration.
let PPU = 900;
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const promises = [];

// Load GLBs
for (const [key, p] of Object.entries(PRODUCTS)) {
  if (p.glb) {
    promises.push(new Promise((res, rej) => {
      loader.load(p.glb, g => res({key, scene: g.scene}), null, rej);
    }));
  }
}

// Build scene after models load
Promise.all(promises).then(results => {
  buildProducts(results);
  buildEnvironment();
  onReady();
  requestAnimationFrame(animate);
}).catch(err => {
  console.warn('Model load failed, building fallback', err);
  buildProducts([]);
  buildEnvironment();
  onReady();
  requestAnimationFrame(animate);
});

function buildProducts(gltfResults) {
  clusterGroup = new THREE.Group();
  scene.add(clusterGroup);
  const gltfMap = Object.fromEntries(gltfResults.map(r => [r.key, r.scene]));

  for (const [key, p] of Object.entries(PRODUCTS)) {
    const cal = solveCalibration(p.box);
    productCalib[key] = cal;
    let mesh;

    if (key === 'pillar') {
      // Procedural pillar candle
      const pts = [];
      const segs = 48;
      const R = cal.r, H = cal.H;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const y = t * H;
        let r = R;
        // Slight taper and rounded edges
        if (t < 0.03) r = R * (t / 0.03);
        else if (t > 0.97) r = R * ((1 - t) / 0.03);
        pts.push(new THREE.Vector2(r, y));
      }
      const geo = new THREE.LatheGeometry(pts, 96);
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xCDB78C, roughness: 0.55, envMapIntensity: 0.3,
        sheen: 0.35, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xfff8ea)
      });
      mesh = new THREE.Mesh(geo, mat);
      // Wick
      const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, H*0.05, 8);
      const wickMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
      const wick = new THREE.Mesh(wickGeo, wickMat);
      wick.position.y = H + H*0.025;
      mesh.add(wick);
      mesh.castShadow = mesh.receiveShadow = true;
    } else if (gltfMap[key]) {
      mesh = gltfMap[key].clone();
      const box = new THREE.Box3().setFromObject(mesh);
      const size = new THREE.Vector3(); box.getSize(size);
      const center = new THREE.Vector3(); box.getCenter(center);
      mesh.traverse(child => {
        if (child.isMesh) {
          child.material.envMapIntensity = key === 'votive' ? 1.6 : 0.95 * 0.3;
          if (key === 'votive') {
            child.material.color.setHex(0xCFCFD6);
            child.material.metalness = 0.9;
            child.material.roughness = 0.32;
          } else {
            child.material.color.multiply(new THREE.Color(0xFFF4DE));
            if (child.material.roughness !== undefined) {
              child.material.roughness = Math.min(child.material.roughness, 0.3);
            }
          }
          child.castShadow = child.receiveShadow = true;
        }
      });
      mesh.position.set(-center.x, -box.min.y, -center.z);
      const wrapper = new THREE.Group();
      wrapper.add(mesh);
      wrapper.scale.set(2*cal.r/size.x, cal.H/size.y, 2*cal.r/size.z);
      mesh = wrapper;
    } else {
      // Fallback cylinder
      const geo = new THREE.CylinderGeometry(cal.r, cal.r, cal.H, 32);
      const mat = new THREE.MeshPhysicalMaterial({ color: 0xFFF4DE, roughness: 0.3, envMapIntensity: 0.3 });
      mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = cal.H / 2;
      mesh.castShadow = mesh.receiveShadow = true;
    }

    const group = new THREE.Group();
    group.position.set(cal.x, 0, cal.z);
    group.add(mesh);
    group.userData = { key, basePos: cal, H: cal.H, r: cal.r };

    // Label
    const labelW = 128, labelH = cal.H * p.labelH * 100;
    const tex = createLabelTexture(p.label, labelW, Math.max(40, labelH));
    const arcAngle = 2 * Math.asin(0.56);
    const yLo = cal.H * p.labelBottom;
    const yHi = yLo + cal.H * p.labelH;
    const surfR = frontSurfaceRadius(group, cal, yLo, yHi) || cal.r * 0.9;
    cal.surfR = surfR;
    const labelGeo = new THREE.CylinderGeometry(surfR * 1.012, surfR * 1.012,
      cal.H * p.labelH, 64, 1, true, -arcAngle/2, arcAngle);
    const labelMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, envMapIntensity: 0.25, side: THREE.FrontSide });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    const labelY = cal.H * p.labelBottom + cal.H * p.labelH / 2;
    labelMesh.position.set(0, labelY, 0);
    group.add(labelMesh);

    // Reeds for the reed diffuser, built as a natural two-part stick per reed so it
    // reads exactly like a real diffuser: a VERTICAL lower section drops straight from
    // the mouth down to the bottle bottom (the body is wide, so a vertical stick can
    // never poke through the walls), and an angled upper section rises from the same
    // mouth pivot and fans outward into a relaxed bouquet. Both parts share one pivot
    // at the mouth ring, so each reed is a single continuous stick.
    if (key === 'reed') {
      const N = 9;
      const mouthY = cal.H * 0.82;         // neck opening (shared pivot plane)
      const bottomY = cal.H * 0.12;        // vertical lower section reaches the bottom
      const depth = mouthY - bottomY;      // submerged (vertical) length
      const aboveLen = cal.H * 0.50;       // exposed length that fans above the mouth
      const mouthR = cal.r * 0.22;         // pivots cluster on the narrow mouth
      const lowGeo = new THREE.CylinderGeometry(0.022, 0.03, depth, 8);
      lowGeo.translate(0, -depth / 2, 0);  // hangs straight DOWN from the pivot
      const upGeo = new THREE.CylinderGeometry(0.022, 0.03, aboveLen, 8);
      upGeo.translate(0, aboveLen / 2, 0); // rises UP from the pivot before leaning
      const rMat = new THREE.MeshStandardMaterial({ color: 0xC9A673, roughness: 0.7 });
      for (let i = 0; i < N; i++) {
        const az = (i / N) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);   // azimuth, slight jitter
        const hr = mouthR * (0.30 + (i % 3) * 0.30);                 // spread over the mouth ring
        const pivot = new THREE.Group();
        pivot.userData.isReed = true;    // excluded from the framing bounding box
        pivot.position.set(Math.cos(az) * hr, mouthY, Math.sin(az) * hr);
        pivot.rotation.y = az;             // fan direction along this azimuth
        const low = new THREE.Mesh(lowGeo, rMat);   // vertical, inserted to the bottom
        pivot.add(low);
        const up = new THREE.Mesh(upGeo, rMat);
        up.rotation.z = 0.22 + (i % 3) * 0.07;   // outward fan (~13-20 deg)
        pivot.add(up);
        group.add(pivot);
      }
    }

    // Contact shadow
    const shadow = createContactShadow(cal.r);
    shadow.position.x = cal.x;
    shadow.position.z = cal.z;
    contactShadows[key] = shadow;
    scene.add(shadow);

    productMeshes[key] = group;
    clusterGroup.add(group);
  }
  // Average pixels-per-unit across the row; used for frame-pixel offsets.
  // Row-average pixels per unit, used to convert frame-pixel offsets.
  const calibs = Object.values(productCalib);
  if (calibs.length) PPU = calibs.reduce((a, c) => a + c.ppU, 0) / calibs.length;
}

function calibrateSphere(cxPx, bottomPx, rPx) {
  camera.clearViewOffset();
  const savedAspect = camera.aspect;
  camera.aspect = FRAME_W / FRAME_H;
  camera.updateProjectionMatrix();
  const ndcX = (cxPx / FRAME_W) * 2 - 1;
  const ndcYb = -(bottomPx / FRAME_H) * 2 + 1;
  const dir = new THREE.Vector3(ndcX, ndcYb, 0.5).unproject(camera).sub(camera.position).normalize();
  const tRay = (0 - camera.position.y) / dir.y;
  const z = camera.position.z + dir.z * tRay;
  const ppU = FRAME_H / (2 * Math.hypot(camera.position.z - z, camera.position.y - 1.5) * Math.tan(6.5 * Math.PI / 180));
  const r = rPx / ppU;
  let x = ndcX * Math.tan(6.5 * Math.PI / 180) * camera.aspect * (camera.position.z - z);
  const y = r;
  // Correct once so the projected centre lands on the mockup centre.
  // One iteration to align the projected centre with the art centre.
  const proj = new THREE.Vector3(x, y, z).project(camera);
  x += (cxPx - (proj.x * 0.5 + 0.5) * FRAME_W) / ppU;
  camera.aspect = savedAspect;
  updateScale();  // re-apply the view offset cleared above
  return { x, y, z, r };
}

// Sweep the front surface at nine heights across the label band and keep the
// largest radius so the printed label wraps the body instead of floating.
// Scan the front surface at nine points across the label band; take the max
// radius so the label hugs the body instead of floating.
// Bounding box that measures ONLY the bottle body, ignoring reed sticks (marked
// via userData.isReed). Reed length/lean must never shift the framing centre, or
// the body gets pushed out of view in the detail and thumbnail cameras.
function bottleBox(root) {
  root.updateWorldMatrix(true, true);
  const box = new THREE.Box3();
  const walk = (o) => {
    if (o !== root && o.userData && o.userData.isReed) return;
    if (o.isMesh && o.geometry) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox.clone();
      b.applyMatrix4(o.matrixWorld);
      box.union(b);
    }
    for (const c of o.children) walk(c);
  };
  walk(root);
  return box;
}

function frontSurfaceRadius(group, cal, yLo, yHi) {
  const rc = new THREE.Raycaster();
  const back = new THREE.Vector3(0, 0, -1);
  let maxR = 0;
  group.updateMatrixWorld(true);
  for (let i = 0; i < 9; i++) {
    const y = yLo + (yHi - yLo) * (i / 8);
    rc.set(new THREE.Vector3(cal.x, y, cal.z + 20), back);
    const hits = rc.intersectObject(group, true);
    if (hits.length) {
      const rr = Math.abs(hits[0].point.z - cal.z);
      if (rr > maxR && rr < cal.r * 1.6) maxR = rr;
    }
  }
  return maxR;
}

function buildEnvironment() {
  sphereGroup = new THREE.Group();
  scene.add(sphereGroup);
  // The large matte sphere was removed at the user's request.
  // White glow ball removed per user request.
  const bumpTex = createBumpMap(512);
  bumpTex.repeat.set(5, 3);
  const sphereGeo = new THREE.SphereGeometry(1, 64, 64);

  // Balls. cx/cy/r are the browse-screen (poseT=0) mockup centres; heroCx is the
  // copy-screen (poseT=1) target centre in frame px so each ball lands inside the
  // product row instead of being left behind while the cluster shifts right.
  // Mockup centres and radii: (140,668) r36, (1300,657) r51, (1054,693) r19.
  const ballData = [
    { cx: 140, cy: 668, r: 36, role: 'ball1', heroCx: 657 },
    { cx: 1300, cy: 657, r: 51, role: 'ball2', heroCx: 1395 },
    { cx: 1054, cy: 693, r: 19, role: 'ball3', heroCx: 1120 }
  ];
  const ballMat = new THREE.MeshPhysicalMaterial({
    color: 0xE9DFC8, roughness: 0.5, clearcoat: 0.2,
    bumpMap: bumpTex.clone(), bumpScale: 0.3,
    envMapIntensity: 0.3
  });
  ballData.forEach(d => {
    const ball = new THREE.Mesh(sphereGeo, ballMat.clone());
    const c = calibrateSphere(d.cx, d.cy + d.r, d.r);
    ball.scale.setScalar(c.r);
    ball.position.set(c.x, c.y, c.z);
    ball.castShadow = true;
    ball.userData.role = d.role;
    // Pre-compute the copy-screen world x for the target frame centre; the render
    // loop lerps baseX -> heroX by poseT so both screens stay correct.
    const hc = calibrateSphere(d.heroCx, d.cy + d.r, d.r);
    ball.userData.baseX = c.x;
    ball.userData.heroX = hc.x;
    sphereGroup.add(ball);
  });
}

// ===== UI REFERENCES =====
hotspotEl = document.getElementById('hotspot');
const addChipEl = document.getElementById('add-chip');
const addChip = addChipEl;
barPrice = document.getElementById('bar-price');
barName = document.getElementById('bar-name');
editSection = document.getElementById('edit-section');
editBlock = document.getElementById('edit-block');
const barBtn = document.getElementById('bar-btn');
const basketDot = document.querySelector('.basket-dot');
const basketWrap = document.querySelector('.basket-wrap');
const basketAnnounce = document.getElementById('basket-announce');
// Cart drawer state & refs
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartEmptyEl = document.getElementById('cart-empty');
const cartTotalEl = document.getElementById('cart-total');
const cartCheckout = document.getElementById('cart-checkout');
const cart = []; // {key, qty}
const progressSeg = document.getElementById('progress-seg');
const navShop = document.getElementById('nav-shop');
const editShopBtn = document.getElementById('edit-shop-btn');
const bar = document.getElementById('bar');
const browseBackBtn = document.getElementById('browse-back');
const logoEl = document.querySelector('.logo');

// ===== SCALING =====
function updateScale() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const isPortrait = vw < 820 || (vh > vw && vw < 1100);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(vw, vh);

  if (isPortrait) {
    frame.s = vw / 1230;
    frame.w = FRAME_W * frame.s;
    frame.h = FRAME_H * frame.s;
    frame.x = (vw - frame.w) / 2;
    frame.y = vh * 0.53 - 560 * frame.s;
    document.documentElement.style.setProperty('--u', '1px');
    document.documentElement.style.setProperty('--fu', frame.s + 'px');
    camera.setViewOffset(frame.w, frame.h, -frame.x, -frame.y, vw, vh);
    camera.aspect = FRAME_W / FRAME_H;
  } else {
    frame.s = Math.min(vw / FRAME_W, vh / FRAME_H);
    frame.w = FRAME_W * frame.s;
    frame.h = FRAME_H * frame.s;
    frame.x = (vw - frame.w) / 2;
    frame.y = (vh - frame.h) / 2;
    document.documentElement.style.setProperty('--u', frame.s + 'px');
    document.documentElement.style.setProperty('--fu', frame.s + 'px');
    camera.setViewOffset(frame.w, frame.h, -frame.x, -frame.y, vw, vh);
    camera.aspect = FRAME_W / FRAME_H;
  }
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', updateScale);
updateScale();

// ===== INTERACTIONS =====
const raycaster = new THREE.Raycaster();
let targetTruckX = 0, currentTruckX = 0;
let sphereOffsetX = 0;

// Hover
canvas.addEventListener('mousemove', onPointerMove);
canvas.addEventListener('touchmove', e => { const t = e.touches[0]; onPointerMove({clientX: t.clientX, clientY: t.clientY}); }, {passive:true});
canvas.addEventListener('mouseleave', () => { hoverKey = null; cursorDefault(); });

function onPointerMove(e) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const targets = Object.values(productMeshes).flatMap(g => g.children.filter(c => c.isMesh || c.isGroup));
  const all = [];
  Object.values(productMeshes).forEach(g => g.traverse(c => { if(c.isMesh) all.push(c); }));
  const hits = raycaster.intersectObjects(all);
  if (hits.length) {
    let obj = hits[0].object;
    while (obj.parent && !obj.userData.key) obj = obj.parent;
    if (obj.userData.key) {
      hoverKey = obj.userData.key;
      if (view === 'browse') setCurrent(obj.userData.key);
      canvas.style.cursor = 'pointer';
      return;
    }
  }
  hoverKey = null;
  cursorDefault();
}
function cursorDefault() {
  if (hoverKey) { canvas.style.cursor = 'pointer'; return; }
  canvas.style.cursor = view === 'browse' ? 'grab' : 'default';
}

// Click: hero product -> add that product and enter the add-to-cart screen;
// browse product -> add to basket.
// Tapping a product on the copy screen adds it and moves to browse; tapping
// on the browse screen adds it to the basket.
canvas.addEventListener('click', () => {
  if (view === 'hero' && hoverKey) {
    setCurrent(hoverKey);
    go({ name: 'browse' });
    flyToBasket(hoverKey);
  } else if (view === 'browse' && hoverKey) {
    flyToBasket(hoverKey);
  }
});

// Wheel: only browse scrolls sideways, with inertia.
// Wheel scrolls sideways only in browse mode with inertia; it never hijacks
// scrolling while an overlay (checkout/list/detail) is open.
function isOverlayOpen() {
  const co = document.getElementById('checkout');
  const pl = document.getElementById('product-list');
  const pd = document.getElementById('product-detail');
  const pr = document.getElementById('page-read');
  const ps = document.getElementById('page-stores');
  const pse = document.getElementById('page-search');
  return (co && co.classList.contains('open')) ||
         (pl && pl.classList.contains('open')) ||
         (pd && pd.classList.contains('open')) ||
         (pr && pr.classList.contains('open')) ||
         (ps && ps.classList.contains('open')) ||
         (pse && pse.classList.contains('open')) ||
         (document.documentElement.classList.contains('page-cart')) ||
         (document.documentElement.classList.contains('route-page')) ||
         (cartPanel.classList.contains('open'));
}
window.addEventListener('wheel', (e) => {
  if (transitioning || (view !== 'browse' && view !== 'hero') || isOverlayOpen()) return;
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  scrollVel += delta * 1.15;
  e.preventDefault();
}, {passive: false});

// Keyboard
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (langEl && langEl.classList.contains('open')) { closeLang(); return; }
    if (cartPanel.classList.contains('open')) { closeCartDrawer(); return; }
    if (document.documentElement.classList.contains('page-cart')) { go({ name: 'home' }); return; }
    const openNavPage = document.querySelector('#page-read.open, #page-stores.open, #page-search.open');
    if (openNavPage) { go({ name: 'home' }); return; }
    if (view === 'detail') { go({ name: 'list' }); }
    else if (view === 'list') { go({ name: poseT < 0.5 ? 'browse' : 'home' }); }
    else if (view === 'browse') { go({ name: 'home' }); }
    return;
  }
  // Under any full-screen overlay page, keyboard must not scroll/switch the hero axis.
  if (isOverlayOpen()) return;
  if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && view === 'hero') { e.preventDefault(); go({ name: 'browse' }); }
  if ((e.key === 'ArrowUp' || e.key === 'PageUp') && view === 'browse') { e.preventDefault(); go({ name: 'home' }); }
  // Left/right arrows move along the shared axis and switch screens (swipe parity).
  // Left/right arrow keys move along the shared axis and switch screens (same as the swipe gesture).
  if (e.key === 'ArrowRight' && view === 'hero') { e.preventDefault(); go({ name: 'browse' }); }
  else if (e.key === 'ArrowLeft' && view === 'browse') { e.preventDefault(); go({ name: 'home' }); }
});

// Nav Shop -> product list; "Shop the Set" -> browse.
// Nav Shop -> product list; "Shop the Set" -> centred browse.
navShop.addEventListener('click', (e) => { e.preventDefault(); go({ name: 'list' }); });
editShopBtn.addEventListener('click', () => { if (view === 'hero') go({ name: 'browse' }); });
if (browseBackBtn) browseBackBtn.addEventListener('click', () => { if (view !== 'hero') go({ name: 'home' }); });
if (logoEl) logoEl.addEventListener('click', () => { if (view !== 'hero') go({ name: 'home' }); });

// ===== LANGUAGE (EN / ZH / KO) =====
// The bottom bar changes affordance per screen-state: on the first (hero) screen
// it reads "View the set" and routes into browse; once in browse it reads "Add to
// basket" and adds the centred product. The hero bar shows "Browse the
// collection" (swipe right into browse); the browse bar shows "Add to basket".
function itemWord(n: number) {
  return getLang() === 'en' ? (n === 1 ? t('cart.itemsOne') : t('cart.itemsMany')) : t('cart.itemsMany');
}
function basketAria() {
  const n = cart.reduce((s, c) => s + c.qty, 0);
  return n ? `${t('nav.basket')} · ${n} ${itemWord(n)}` : t('nav.basket');
}
function refreshBar() {
  const mode = view === 'hero' ? 'hero' : 'browse';
  bar.setAttribute('data-mode', mode);
  const labelEl = bar.querySelector('.bar-btn .label') as HTMLElement | null;
  if (mode === 'hero') {
    // Copy screen advertises the whole collection: lowest price "from €x", name,
    // and a Browse CTA (it now shows every product, not just a set).
    // Copy screen shows the whole collection: "from" lowest price, name and a
// browse button (now displaying every product).
    const minP = Object.values(PRODUCTS).reduce((m, p) => Math.min(m, priceNum(p.price)), Infinity);
    barPrice.textContent = (getLang() === 'zh' ? '低至 ' : getLang() === 'ko' ? ' 최저 ' : 'from ') + '€' + minP.toFixed(2);
    barName.textContent = t('bar.setlabel');
    if (labelEl) labelEl.textContent = t('bar.browseall');
  } else {
    const k = Object.keys(PRODUCTS)[currentIdx];
    barPrice.textContent = PRODUCTS[k].price;
    barName.textContent = prod(k).name;
    if (labelEl) labelEl.textContent = t('bar.add');
  }
}
function refreshLiveText() {
  applyI18n();
  refreshBar();
  renderCart();
  if (coSection.classList.contains('open')) { buildShipOpts(); buildPayOpts(); buildSummary(); }
  if (detailSection.classList.contains('open') && detailKey) openDetail(detailKey);
  if (listSection.classList.contains('open')) { plGrid.innerHTML = ''; buildList(); }
  if (pageStores.classList.contains('open')) buildStores();
  if (pageSearch.classList.contains('open')) runSearch();
  setTitle(parseHash(window.location.hash || '#/'));
}
onLangChange(refreshLiveText);
bindTitleResolver(t);

// Language dropdown: open/close, select, click-away, Escape.
// Language dropdown: open/close, select, click-away and Escape to collapse.
const langEl = document.getElementById('lang');
const langTrigger = document.getElementById('lang-trigger');
function openLang() { if (langEl) langEl.classList.add('open'); langTrigger.setAttribute('aria-expanded', 'true'); }
function closeLang() { if (langEl) langEl.classList.remove('open'); langTrigger.setAttribute('aria-expanded', 'false'); }
function toggleLang() { langEl.classList.contains('open') ? closeLang() : openLang(); }
langTrigger.addEventListener('click', (e) => { e.stopPropagation(); toggleLang(); });
document.addEventListener('click', (e) => {
  if (langEl.classList.contains('open') && !langEl.contains(e.target as Node)) closeLang();
});
document.querySelectorAll<HTMLElement>('.lang-opt').forEach((o) => {
  o.addEventListener('click', () => {
    const l = o.getAttribute('data-lang');
    if (l === 'en' || l === 'zh' || l === 'ko') setLang(l);
    closeLang();
  });
});

// Add to basket (bottom bar). Hero = no add, route into browse; browse = add current.
// Bottom bar button: hero enters browse (no add); browse adds the current product.
barBtn.addEventListener('click', () => {
  if (bar.getAttribute('data-mode') === 'hero') go({ name: 'browse' });
  else flyToBasket(Object.keys(PRODUCTS)[currentIdx]);
});

// Drag the shared horizontal axis. In browse a right-drag past the first product
// pulls back to the copy screen; in hero a left-drag enters browse. Rubber-banding
// past either end + release decides the screen switch (a flick past the boundary).
// Dragging the shared axis: pulling browse past the first item returns to the
// copy screen; pulling the copy screen left enters browse. Overscroll rubber-
// band plus release decides the switch (a light flick past the edge changes screen).
let dragging = false, dragStartX = 0, dragVelX = 0;
const DRAG_MIN = HERO_COL, DRAG_MAX = BROWSE_COL;
canvas.addEventListener('pointerdown', (e) => {
  if ((view === 'browse' || view === 'hero') && !hoverKey) {
    dragging = true; dragStartX = e.clientX; dragVelX = 0; scrollVel = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  }
});
window.addEventListener('pointermove', (e) => {
  if (!dragging || (view !== 'browse' && view !== 'hero')) return;
  const dx = e.clientX - dragStartX; dragStartX = e.clientX; dragVelX = dx;
  let nt = colT - dx / frame.s * 2.6;
  if (nt < DRAG_MIN) nt = DRAG_MIN + (nt - DRAG_MIN) * 0.3;      // rubber band past copy screen
  else if (nt > DRAG_MAX) nt = DRAG_MAX + (nt - DRAG_MAX) * 0.3; // rubber band past add screen
  colT = nt;
});
window.addEventListener('pointerup', () => {
  if (dragging) {
    // Snap to the nearer stop; a fast flick commits regardless of distance.
    // Snap to the nearer stop; a fast flick commits regardless of distance.
    const mid = (DRAG_MIN + DRAG_MAX) / 2;
    const toBrowse = dragVelX < -14 ? true : dragVelX > 14 ? false : colT > mid;
    if (toBrowse) { colT = BROWSE_COL; scrollVel = 0; if (view !== 'browse') go({ name: 'browse' }); }
    else { colT = HERO_COL; scrollVel = 0; if (view !== 'hero') go({ name: 'home' }); }
  }
  dragging = false; cursorDefault();
});

// ===== SCENE TRANSITIONS =====
function setCurrent(key) {
  const idx = Object.keys(PRODUCTS).indexOf(key);
  if (idx === currentIdx) return;
  currentIdx = idx;
  const p = PRODUCTS[key];
  // Name re-type (localised product name).
  barName.textContent = prod(key).name;
  bar.classList.add('show-name');
  // Price swap
  barPrice.style.opacity = '0';
  setTimeout(() => { barPrice.textContent = p.price; barPrice.style.opacity = '1'; }, 90);
}

// ===== FOUR-STATE NAVIGATION: hero -> browse -> list -> detail =====
// Four-state nav: home -> centred browse -> product list -> product detail
const listSection = document.getElementById('product-list');
const plGrid = document.getElementById('pl-grid');
const plClose = document.getElementById('pl-close');
const detailSection = document.getElementById('product-detail');
const pdBack = document.getElementById('pd-back');
const pdCanvas = document.getElementById('pd-canvas');
const pdPhoto = document.getElementById('pd-photo');
const pdStage = document.getElementById('pd-stage');
const pdName = document.getElementById('pd-name');
const pdPrice = document.getElementById('pd-price');
const pdDesc = document.getElementById('pd-desc');
const pdMeta = document.getElementById('pd-meta');
const pdAdd = document.getElementById('pd-add');
const tabModel = document.getElementById('pd-view-3d');
const tabPhoto = document.getElementById('pd-view-img');

function transitionPose(to, dur) {
  // Pose now follows the eased horizontal axis (colC); this just flags a glide so
  // hover/chips settle. The caller moves colT to the destination.
  // Pose now eases with colC; here we only flag a swipe so hover/capsule settle.
// The caller sets the target colT.
  transitioning = true;
}
function goBrowse() {
  if (view === 'browse') return;
  view = 'browse';
  editSection.classList.remove('active');
  editSection.classList.remove('revealed');
  bar.classList.remove('scene2');
  if (browseBackBtn) browseBackBtn.classList.add('visible');
  colT = BROWSE_COL; scrollVel = 0; // park the row centred (add screen)
  transitionPose(0, 1.4);
  refreshBar();
}
function goHero() {
  if (view === 'hero') return;
  view = 'hero';
  bar.classList.add('scene2');
  editSection.classList.add('active');
  editSection.classList.add('revealed');
  hotspotEl.classList.remove('visible');
  addChip.classList.remove('visible');
  if (browseBackBtn) browseBackBtn.classList.remove('visible');
  colT = HERO_COL; scrollVel = 0; // park the axis at the copy screen
  transitionPose(1, 1.4);
  refreshBar();
}

// ===== PRODUCT LIST (nav Shop) =====
function buildList() {
  if (plGrid.childElementCount) return;
  Object.keys(PRODUCTS).forEach((k) => {
    const p = PRODUCTS[k];
    const ln = prod(k);
    const card = document.createElement('div');
    card.className = 'pl-card';
    card.innerHTML =
      '<div class="pl-card-img"><img alt="' + ln.name + '"></div>' +
      '<div class="pl-card-info">' +
        '<div class="pl-card-name">' + ln.name + '</div>' +
        '<div class="pl-card-price">' + p.price + '</div>' +
        '<div class="pl-card-cta">' + t('list.view') + '</div>' +
      '</div>';
    const img = card.querySelector('img');
    if (productImages[k]) img.src = productImages[k];
    card.addEventListener('click', () => go({ name: 'product', key: k }));
    plGrid.appendChild(card);
  });
}
function openList() {
  if (transitioning || view === 'list') return;
  buildList();
  if (view === 'browse') bar.classList.add('scene2');
  editSection.classList.remove('active');
  editSection.classList.remove('revealed');
  hotspotEl.classList.remove('visible');
  addChip.classList.remove('visible');
  listSection.classList.add('open');
  listSection.setAttribute('aria-hidden', 'false');
  view = 'list';
}
function closeList() {
  listSection.classList.remove('open');
  listSection.setAttribute('aria-hidden', 'true');
  if (poseT < 0.5) {
    view = 'browse';
    editSection.classList.remove('active');
    bar.classList.remove('scene2');
  } else {
    view = 'hero';
    bar.classList.add('scene2');
    editSection.classList.add('active');
    editSection.classList.add('revealed');
  }
}

// ===== NAV CONTENT PAGES: Read / Stores / Search =====
// These three opaque overlay pages are reached from the top nav. They reuse the
// same fixed-overlay + `.open` toggle pattern as the product list, so the 3D scene
// behind them is never re-mounted. Read is pure data-i18n markup; Stores and
// Search paint their grids from data (STORES / PRODUCTS) and refresh on language
// change.
const pageRead = document.getElementById('page-read');
const pageStores = document.getElementById('page-stores');
const pageSearch = document.getElementById('page-search');
const storesGrid = document.getElementById('stores-grid');
const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
const searchResults = document.getElementById('search-results');
const searchStatus = document.getElementById('search-status');
const navPages: [string, HTMLElement][] = [
  ['read', pageRead], ['stores', pageStores], ['search', pageSearch],
];
let searchQuery = '';

function showPage(el: HTMLElement) {
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}
function buildStores() {
  storesGrid.innerHTML = '';
  STORES.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'st-card';
    card.innerHTML =
      '<div class="st-city">' + s.name + '</div>' +
      '<div class="st-row"><span class="st-k">' + t('stores.address') + '</span><span class="st-v">' + s.address + '<br>' + s.city + '</span></div>' +
      '<div class="st-row"><span class="st-k">' + t('stores.hours') + '</span><span class="st-v">' + s.hours + '</span></div>' +
      '<div class="st-row"><span class="st-k">' + t('stores.phone') + '</span><span class="st-v">' + s.phone + '</span></div>' +
      '<div class="st-more">' + t('stores.visit') + '</div>';
    storesGrid.appendChild(card);
  });
}
function openStores() {
  buildStores();
  showPage(pageStores);
}
function openSearch() {
  showPage(pageSearch);
  runSearch();
  if (searchInput) setTimeout(() => searchInput.focus(), 60);
}
// Live product filter across localised name, type, notes and description.
function runSearch() {
  if (!searchResults) return;
  const q = searchQuery.trim().toLowerCase();
  const keys = Object.keys(PRODUCTS);
  const matched = !q ? keys : keys.filter((k) => {
    const ln = prod(k);
    const hay = (PRODUCTS[k].name + ' ' + ln.name + ' ' + ln.type + ' ' + ln.desc + ' ' + ln.notes).toLowerCase();
    return hay.indexOf(q) !== -1;
  });
  searchResults.innerHTML = '';
  matched.forEach((k) => {
    const p = PRODUCTS[k];
    const ln = prod(k);
    const card = document.createElement('div');
    card.className = 'pl-card';
    card.innerHTML =
      '<div class="pl-card-img"><img alt="' + ln.name + '"></div>' +
      '<div class="pl-card-info">' +
        '<div class="pl-card-name">' + ln.name + '</div>' +
        '<div class="pl-card-price">' + p.price + '</div>' +
        '<div class="pl-card-cta">' + t('search.view') + '</div>' +
      '</div>';
    const img = card.querySelector('img');
    if (productImages[k]) img!.src = productImages[k];
    card.addEventListener('click', () => go({ name: 'product', key: k }));
    searchResults!.appendChild(card);
  });
  if (searchStatus) {
    if (!q) searchStatus.textContent = t('search.hint');
    else if (!matched.length) searchStatus.textContent = t('search.none');
    else searchStatus.textContent = matched.length + ' ' + t(matched.length === 1 ? 'search.result' : 'search.results');
  }
}

// Wire the nav links, close buttons, Read CTA and live search input. All refs
// referenced here (searchInput, runSearch, ...) are declared in the module above.
{
  const navReadEl = document.getElementById('nav-read');
  const navStoresEl = document.getElementById('nav-stores');
  const navSearchEl = document.getElementById('nav-search');
  if (navReadEl) navReadEl.addEventListener('click', (e) => { e.preventDefault(); go({ name: 'read' }); });
  if (navStoresEl) navStoresEl.addEventListener('click', (e) => { e.preventDefault(); go({ name: 'stores' }); });
  if (navSearchEl) navSearchEl.addEventListener('click', (e) => { e.preventDefault(); go({ name: 'search' }); });
  ['read-close', 'stores-close', 'search-close'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => go({ name: 'home' }));
  });
  const readShopBtn = document.getElementById('read-shop');
  if (readShopBtn) readShopBtn.addEventListener('click', () => go({ name: 'list' }));
  if (searchInput) searchInput.addEventListener('input', () => { searchQuery = searchInput.value; runSearch(); });
}

// ===== PRODUCT DETAIL (3D + image) =====
let detailKey = null;
function openDetail(key) {
  if (transitioning) return;
  detailKey = key;
  const p = PRODUCTS[key];
  const ln = prod(key);
  pdName.textContent = ln.name;
  pdPrice.textContent = p.price;
  pdDesc.textContent = ln.desc;
  pdMeta.innerHTML =
    '<li><span>' + t('detail.format') + '</span><span>' + ln.format + '</span></li>' +
    '<li><span>' + t('detail.burn') + '</span><span>' + ln.burn + '</span></li>' +
    '<li><span>' + t('detail.wax') + '</span><span>' + ln.wax + '</span></li>' +
    '<li><span>' + t('detail.notes') + '</span><span>' + ln.notes + '</span></li>';
  showDetail3D();
  detailSection.classList.remove('added');
  listSection.classList.remove('open');
  listSection.setAttribute('aria-hidden', 'true');
  detailSection.classList.add('open');
  detailSection.setAttribute('aria-hidden', 'false');
  view = 'detail';
  if (!detailReady) setupDetailRenderer();
  setDetailProduct(key);
}
function closeDetail() {
  detailSection.classList.remove('open');
  detailSection.setAttribute('aria-hidden', 'true');
  detailKey = null;
  openList();
}

// Product image data URLs rendered offscreen once models load.
// Product image dataURLs rendered offscreen after models load.
const productImages = {};
function showDetail3D() {
  pdStage.classList.remove('show-img');
  tabModel.classList.add('active'); tabPhoto.classList.remove('active');
}
function showDetailPhoto(key) {
  if (key && productImages[key]) pdPhoto.src = productImages[key];
  pdStage.classList.add('show-img');
  tabPhoto.classList.add('active'); tabModel.classList.remove('active');
}
tabModel.addEventListener('click', showDetail3D);
tabPhoto.addEventListener('click', () => showDetailPhoto(detailKey));
pdAdd.addEventListener('click', () => { if (detailKey) { flyToBasket(detailKey); detailSection.classList.add('added'); setTimeout(() => detailSection.classList.remove('added'), 1200); } });
plClose.addEventListener('click', () => go({ name: poseT < 0.5 ? 'browse' : 'home' }));
pdBack.addEventListener('click', () => go({ name: 'list' }));

// ===== Detail 3D mini renderer =====
let detailReady = false, detailRenderer, detailScene, detailCamera, detailModel, detailDrag = false, detailPrevX = 0, detailSpin = 0;
function setupDetailRenderer() {
  const w = pdStage.clientWidth || 480, h = pdStage.clientHeight || 480;
  detailRenderer = new THREE.WebGLRenderer({ canvas: pdCanvas, antialias: true, alpha: true });
  detailRenderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  detailRenderer.setSize(w, h, false);
  detailRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  detailRenderer.toneMappingExposure = 0.92;
  detailRenderer.outputColorSpace = THREE.SRGBColorSpace;
  detailScene = new THREE.Scene();
  detailScene.environment = envMap;
  detailCamera = new THREE.PerspectiveCamera(30, w / h, 0.1, 20);
  detailScene.add(new THREE.AmbientLight(0xfff0e0, 0.35));
  const k1 = new THREE.DirectionalLight(0xfff3e6, 1.4); k1.position.set(2, 3, 4); detailScene.add(k1);
  const k2 = new THREE.DirectionalLight(0xffffff, 0.45); k2.position.set(-2, 1, 1); detailScene.add(k2);
  pdCanvas.addEventListener('pointerdown', (e) => { detailDrag = true; detailPrevX = e.clientX; });
  window.addEventListener('pointerup', () => detailDrag = false);
  window.addEventListener('pointermove', (e) => { if (detailDrag && detailModel) { detailSpin += (e.clientX - detailPrevX) * 0.012; detailPrevX = e.clientX; } });
  detailReady = true;
}
function setDetailProduct(key) {
  if (!detailReady) return;
  if (detailModel) detailScene.remove(detailModel);
  const proto = productMeshes[key];
  if (!proto) return;
  detailModel = proto.clone(true);
  // Hero set logic scales non-set products to 0 and hides them; clone(true) copies
  // that transform, so a non-set product renders blank in detail. Reset the clone
  // to a neutral full-size visible state before framing.
  // The hero fade scales non-set products to 0 and hides them; a clone copies
// that transform and the detail renders blank. Reset it before framing.
  detailModel.scale.setScalar(1);
  detailModel.visible = true;
  detailModel.traverse(c => { c.visible = true; if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; } });
  detailModel.updateWorldMatrix(true, true);
  const box = bottleBox(detailModel);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  // Recentre the geometry on the world origin WITHOUT discarding the group's own
  // calibration offset, so the vertical spin axis passes through the product's
  // own centre. Using .sub() (not .set()) keeps that offset, which is what makes
  // it rotates in place instead of orbiting: use .sub() to keep the group's own
  // calibration offset so the geometric centre lands exactly on the world
  // origin and the spin axis is the product's own (otherwise it orbits origin).
  detailModel.position.sub(center);
  const wrap = new THREE.Group(); wrap.add(detailModel);
  const dist = (maxDim * 0.62) / Math.tan(Math.PI * detailCamera.fov / 360);
  detailCamera.position.set(0, 0, dist + maxDim * 0.5);
  detailCamera.lookAt(0, 0, 0);
  detailSpin = 0;
  detailScene.add(wrap);
  detailModel = wrap;
}
function animateDetail() {
  if (!detailReady || view !== 'detail' || !detailModel) return;
  if (!detailDrag) detailSpin += 0.008;
  detailModel.rotation.y = detailSpin;
  detailRenderer.render(detailScene, detailCamera);
}

// ===== Offscreen product image generation for the list =====
function generateProductImages() {
  const imgCanvas = document.createElement('canvas');
  imgCanvas.width = 520; imgCanvas.height = 520;
  const imgRenderer = new THREE.WebGLRenderer({ canvas: imgCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  imgRenderer.setPixelRatio(1);
  imgRenderer.setSize(520, 520, false);
  imgRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  imgRenderer.toneMappingExposure = 0.92;
  imgRenderer.outputColorSpace = THREE.SRGBColorSpace;
  const imgScene = new THREE.Scene();
  imgScene.environment = envMap;
  imgScene.add(new THREE.AmbientLight(0xfff0e0, 0.35));
  const k1 = new THREE.DirectionalLight(0xfff3e6, 1.5); k1.position.set(2, 3, 4); imgScene.add(k1);
  const k2 = new THREE.DirectionalLight(0xffffff, 0.5); k2.position.set(-2, 1, 1); imgScene.add(k2);
  const imgCam = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
  Object.keys(PRODUCTS).forEach((k, idx) => {
    const proto = productMeshes[k];
    if (!proto) return;
    const model = proto.clone(true);
    // Same reset as the detail viewer: undo the hero fade-out transform so every
    // product (set or not) generates a correct image: undo the fade transform, as in detail.
    model.scale.setScalar(1);
    model.visible = true;
    model.traverse(c => { c.visible = true; if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; } });
    model.updateWorldMatrix(true, true);
    const box = bottleBox(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    // Same recentre-on-origin as the detail viewer: .sub() keeps the group's own
    // calibration offset so the product renders centred (not pushed to one side).
    // As in detail: .sub() keeps the calibration offset so the product frames centred.
    model.position.sub(center);
    const grp = new THREE.Group(); grp.add(model);
    const dist = (maxDim * 0.62) / Math.tan(Math.PI * imgCam.fov / 360);
    imgCam.position.set(0, 0, dist + maxDim * 0.5);
    imgCam.lookAt(0, 0, 0);
    imgScene.add(grp);
    imgRenderer.render(imgScene, imgCam);
    productImages[k] = imgCanvas.toDataURL('image/png');
    { const st = (window as any).__EW_STORE; if (st) st.setImage(k, productImages[k]); }
    imgScene.remove(grp);
    const card = plGrid.children[idx];
    if (card) { const im = card.querySelector('img'); if (im && !im.getAttribute('src')) im.src = productImages[k]; }
  });
  imgRenderer.dispose();
}
// ===== BASKET FLIGHT =====
function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  cartDotCount.textContent = count;
  basketDot.classList.toggle('has-items', count > 0);
  basketWrap.setAttribute('aria-label', basketAria());
  cartItemsEl.innerHTML = '';
  cartEmptyEl.style.display = cart.length ? 'none' : 'block';
  cartCheckout.disabled = cart.length === 0;
  let total = 0;
  cart.forEach((c) => {
    const p = PRODUCTS[c.key];
    const ln = prod(c.key);
    total += priceNum(p.price) * c.qty;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML =
      (productImages[c.key] ? `<img class="cart-swatch cart-thumb" src="${productImages[c.key]}" alt="">` : `<span class="cart-swatch" data-key="${c.key}"></span>`) +
      `<div class="cart-info"><div class="cart-name">${ln.name}</div>` +
      `<div class="cart-price">${p.price}</div>` +
      `<button class="cart-remove" data-remove="${c.key}">${t('cart.remove')}</button></div>` +
      `<div class="cart-qty"><button data-dec="${c.key}" aria-label="${t('cart.dec')}">&minus;</button>` +
      `<span>${c.qty}</span>` +
      `<button data-inc="${c.key}" aria-label="${t('cart.inc')}">+</button></div>`;
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = '€' + total.toFixed(2);
}
function addToCart(key) {
  const found = cart.find((c) => c.key === key);
  if (found) found.qty++; else cart.push({ key, qty: 1 });
  { const st = (window as any).__EW_STORE; if (st) st.add(key); }
  renderCart();
  // Analytics seam: buffered in memory only; harmless when no backend is wired.
  getSdk().trackEvent('add_to_cart', { key, qty: cart.find((c) => c.key === key)?.qty });
}
// CART has two coexisting, mutually-exclusive modes sharing one DOM + data:
//  - quick DRAWER (right slide + dim overlay): Basket click, no route change
//  - full PAGE (route #/cart): an opaque page that covers the 3D scene
// Two mutually exclusive cart views share one DOM: quick drawer + #/cart
// full page (covering the 3D scene).
function isCartDrawerOpen() { return cartPanel.classList.contains('open'); }
function openCartDrawer() {
  renderCart();
  document.documentElement.classList.remove('page-cart'); // never stack page under drawer
  cartPanel.classList.add('open'); cartOverlay.classList.add('show'); cartPanel.setAttribute('aria-hidden', 'false');
}
function closeCartDrawer() { cartPanel.classList.remove('open'); cartOverlay.classList.remove('show'); }
function openCartPage() {
  renderCart();
  cartPanel.classList.remove('open'); cartOverlay.classList.remove('show'); // drop drawer, show page
  document.documentElement.classList.add('page-cart'); cartPanel.setAttribute('aria-hidden', 'false');
}
function closeCartPage() { document.documentElement.classList.remove('page-cart'); if (!isCartDrawerOpen()) cartPanel.setAttribute('aria-hidden', 'true'); }
const cartDotCount = basketDot.querySelector('.count');
// The shared store is the cart's source of truth, so the hero's basket badge stays
// in sync with adds made from the React pages. Basket click routes to the cart PAGE.
{ const st = (window as any).__EW_STORE;
  if (st) { const __sync = () => { if (cartDotCount) cartDotCount.textContent = st.count() ? String(st.count()) : ''; }; st.subscribe(__sync); __sync(); } }
basketWrap.addEventListener('click', () => { go({ name: 'cart' }); });
document.getElementById('cart-close').addEventListener('click', closeCartDrawer);
document.getElementById('cart-view').addEventListener('click', () => { closeCartDrawer(); go({ name: 'cart' }); });
document.getElementById('cart-back').addEventListener('click', () => go({ name: 'list' }));
cartOverlay.addEventListener('click', closeCartDrawer);
cartItemsEl.addEventListener('click', (e) => {
  const t = e.target;
  const inc = t.getAttribute('data-inc'), dec = t.getAttribute('data-dec'), rem = t.getAttribute('data-remove');
  if (inc) { const f = cart.find((c) => c.key === inc); if (f) f.qty++; renderCart(); }
  else if (dec) { const f = cart.find((c) => c.key === dec); if (f) { f.qty--; if (f.qty <= 0) cart.splice(cart.indexOf(f), 1); } renderCart(); }
  else if (rem) { const f = cart.find((c) => c.key === rem); if (f) cart.splice(cart.indexOf(f), 1); renderCart(); }
});
cartCheckout.addEventListener('click', () => { if (cart.length) go({ name: 'checkout' }); });

// ===== CHECKOUT FLOW =====
// Full checkout: basket -> delivery -> payment -> confirmation
let shipMethod = 'std', payMethod = 'card';
const coSection = document.getElementById('checkout');
const coSteps = document.getElementById('co-steps');
const coDelivery = document.getElementById('co-delivery');
const coPayment = document.getElementById('co-payment');
const coSuccess = document.getElementById('co-success');
const coSumItems = document.getElementById('co-sum-items');
const coShipOpts = document.getElementById('co-ship-opts');
const coPayOpts = document.getElementById('co-pay-opts');
const coCardFields = document.getElementById('co-card-fields');
const subTotal = () => cart.reduce((s, c) => s + priceNum(PRODUCTS[c.key].price) * c.qty, 0);
const shipCost = () => { const m = SHIPPING.find((s) => s.id === shipMethod); if (!m) return 0; return (m.freeOver !== Infinity && subTotal() >= m.freeOver) ? 0 : m.cost; };

function buildShipOpts() {
  coShipOpts.innerHTML = '';
  SHIPPING.forEach((m) => {
    const free = m.freeOver !== Infinity && subTotal() >= m.freeOver;
    const lab = document.createElement('label');
    lab.className = 'co-opt' + (m.id === shipMethod ? ' sel' : '');
    lab.innerHTML = `<input type="radio" name="ship" value="${m.id}" ${m.id === shipMethod ? 'checked' : ''}>` +
      `<div><div class="ot">${t('ship.' + m.id)}</div><div class="od">${t('ship.' + m.id + '_d')}</div></div>` +
      `<div class="oprice">${free ? t('co.free') : money(m.cost)}</div>`;
    lab.querySelector('input').addEventListener('change', () => { shipMethod = m.id; buildShipOpts(); buildSummary(); });
    coShipOpts.appendChild(lab);
  });
}
function buildPayOpts() {
  coPayOpts.innerHTML = '';
  PAYMENTS.forEach((m) => {
    const lab = document.createElement('label');
    lab.className = 'co-opt' + (m.id === payMethod ? ' sel' : '');
    lab.innerHTML = `<input type="radio" name="pay" value="${m.id}" ${m.id === payMethod ? 'checked' : ''}><div><div class="ot">${t('pay.' + m.id)}</div><div class="od">${t('pay.' + m.id + '_d')}</div></div>`;
    lab.querySelector('input').addEventListener('change', () => { payMethod = m.id; buildPayOpts(); coCardFields.style.display = m.id === 'card' ? 'block' : 'none'; });
    coPayOpts.appendChild(lab);
  });
}
function buildSummary() {
  coSumItems.innerHTML = '';
  cart.forEach((c) => {
    const p = PRODUCTS[c.key];
    const row = document.createElement('div');
    row.className = 'co-sum-row';
    const thumb = productImages[c.key] ? `<img src="${productImages[c.key]}" alt="">` : `<span class="sw"></span>`;
    row.innerHTML = `${thumb}<div class="co-sum-nm">${prod(c.key).name}<small>${t('co.qty')} ${c.qty}</small></div><div class="co-sum-pr">${money(priceNum(p.price) * c.qty)}</div>`;
    coSumItems.appendChild(row);
  });
  const sc = shipCost();
  document.getElementById('co-subtotal').textContent = money(subTotal());
  const shipLine = document.getElementById('co-ship-line');
  shipLine.classList.toggle('free', sc === 0);
  document.getElementById('co-ship-cost').innerHTML = sc === 0 ? '<b>' + t('co.free') + '</b>' : money(sc);
  document.getElementById('co-grand').textContent = money(subTotal() + sc);
}
function setCoStep(n) { // 1 delivery, 2 payment, 3 success
  coSection.classList.toggle('done', n === 3); // success spans full width, centred
  coDelivery.classList.toggle('show', n === 1);
  coPayment.classList.toggle('show', n === 2);
  coSuccess.classList.toggle('show', n === 3);
  document.getElementById('co-sum').style.display = n === 3 ? 'none' : 'block';
  coSteps.style.display = n === 3 ? 'none' : 'flex';
  [...coSteps.querySelectorAll('.dot')].forEach((d) => {
    const s = +d.getAttribute('data-s');
    d.classList.toggle('active', s === n);
    d.classList.toggle('done', s < n);
  });
  coSection.scrollTop = 0;
}
function openCheckout() {
  closeCartDrawer();
  buildShipOpts(); buildPayOpts(); buildSummary();
  coCardFields.style.display = payMethod === 'card' ? 'block' : 'none';
  coSection.classList.add('open');
  coSection.setAttribute('aria-hidden', 'false');
  setCoStep(1);
}
function closeCheckout() {
  coSection.classList.remove('open');
  coSection.setAttribute('aria-hidden', 'true');
  // Return to the previous 3D state after closing
  transitioning = false;
}

// ---- validation ----
function markErr(id, msg) {
  const el = document.getElementById(id);
  const e = coSection.querySelector(`.co-err[data-for="${id}"]`);
  if (el) el.classList.toggle('bad', !!msg);
  if (e) e.textContent = msg || '';
  return !msg;
}
function validateDelivery() {
  let ok = true;
  ok = markErr('co-email', document.getElementById('co-email').value.trim() && !validEmail(document.getElementById('co-email').value) ? t('co.err_email') : (!document.getElementById('co-email').value.trim() ? t('co.err_required') : '')) && ok;
  ['co-first','co-last','co-addr','co-city','co-zip'].forEach((id) => { ok = markErr(id, document.getElementById(id).value.trim() ? '' : t('co.err_required')) && ok; });
  return ok;
}
function validatePayment() {
  if (payMethod !== 'card') return true;
  let ok = true;
  const cn = document.getElementById('co-cardnum').value.replace(/\s+/g,'');
  ok = markErr('co-cardnum', /^[0-9]+$/.test(cn) && luhn(cn) ? '' : t('co.err_card')) && ok;
  const ex = document.getElementById('co-exp').value.trim();
  ok = markErr('co-exp', /^(0[1-9]|1[0-2])\/?\s?\d{2}$/.test(ex) ? '' : t('co.err_exp')) && ok;
  const cv = document.getElementById('co-cardnum') && document.getElementById('co-cvc').value.trim();
  ok = markErr('co-cvc', /^[0-9]{3,4}$/.test(cv) ? '' : t('co.err_cvc')) && ok;
  return ok;
}

// ---- step handlers ----
document.getElementById('co-back-basket').addEventListener('click', () => { go({ name: 'cart' }); });
document.getElementById('co-back-delivery').addEventListener('click', () => setCoStep(1));
coDelivery.addEventListener('submit', (e) => { e.preventDefault(); if (validateDelivery()) { buildSummary(); setCoStep(2); } });
coPayment.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validatePayment()) return;
  placeOrder();
});
document.getElementById('co-close').addEventListener('click', () => { go({ name: 'cart' }); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && coSection.classList.contains('open') && !coSuccess.classList.contains('show')) go({ name: 'cart' }); });

function placeOrder() {
  // Summarise this order, clear the basket, show confirmation
  const orderId = 'EW-' + Date.now().toString(36).toUpperCase().slice(-6);
  const recap = document.getElementById('co-recap');
  recap.innerHTML = '';
  let grand = subTotal() + shipCost();
  cart.forEach((c) => {
    const p = PRODUCTS[c.key];
    const thumb = productImages[c.key] ? `<img src="${productImages[c.key]}" alt="">` : `<span class="sw"></span>`;
    const row = document.createElement('div');
    row.className = 'co-sum-row';
    row.innerHTML = `${thumb}<div class="co-sum-nm">${prod(c.key).name}<small>${t('co.qty')} ${c.qty}</small></div><div class="co-sum-pr">${money(priceNum(p.price) * c.qty)}</div>`;
    recap.appendChild(row);
  });
  const total = document.createElement('div');
  total.className = 'co-sum-line';
  total.style.cssText = 'border-top:1px solid rgba(28,19,5,.14);margin-top:6px;padding-top:10px;font:600 15px Lora,serif';
  total.innerHTML = `<span>${t('co.total')}</span><span>${money(grand)}</span>`;
  recap.appendChild(total);
  const m = SHIPPING.find((s) => s.id === shipMethod);
  document.getElementById('co-success-note').textContent = t('co.sent');
  document.getElementById('co-order-id').textContent = t('co.order') + ' ' + orderId;
  setCoStep(3);
  // Submit through the integration seam BEFORE clearing the cart, so the payload is real.
  // While sdk.js keeps enabled=false/endpoint=null this only buffers in memory and returns
  // an honest "unconfigured" result — nothing is sent or stored. The on-screen confirmation
  // stays a local demo either way. Submit through the seam: unconfigured means memory-only, never sent.
  const val = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value?.trim() || undefined;
  const orderPayload = {
    orderId,
    currency: 'EUR',
    items: cart.map((c) => ({ key: c.key, name: prod(c.key).name, qty: c.qty, price: priceNum(PRODUCTS[c.key].price) })),
    totals: { subtotal: subTotal(), shipping: shipCost(), total: grand },
    customer: { email: val('co-email'), name: [val('co-first'), val('co-last')].filter(Boolean).join(' ') || undefined, address: val('co-addr') },
  };
  getSdk().trackEvent('order_submit', { orderId, items: orderPayload.items.length, total: grand });
  getSdk()
    .submitOrder(orderPayload)
    .then((res) => { if (!res.ok && res.unconfigured) console.debug('[Ember&Wick SDK] order captured locally, not sent:', res.message); })
    .catch(() => {});
  cart.length = 0;
  renderCart();
  basketAnnounce.textContent = `${t('co.order')} ${orderId} ✓`;
}
document.getElementById('co-continue').addEventListener('click', () => { go({ name: 'home' }); });
// Auto-group card number in fours
const _cardnum = document.getElementById('co-cardnum');
if (_cardnum) _cardnum.addEventListener('input', () => { let v=_cardnum.value.replace(/\D/g,'').slice(0,19); _cardnum.value = v.replace(/(.{4})/g,'$1 ').trim(); });

// ===== ROUTER WIRING =====
// The hash is the single source of truth. Route changes normalize open layers,
// then drive the existing imperative scene/state functions — so 3D never reloads.
// Hash is the source of truth: normalise layer open/close, then drive existing
// state functions so 3D never reloads.
function applyRoute(r) {
  // Home and browse are the only routes the imperative 3D layer drives. Every other
  // menu is a real React page mounted above it, so leave the scene exactly where it is
  // (the layer is visually hidden via html.route-page) and only latch the header state.
  if (r.name !== 'home' && r.name !== 'browse') {
    document.documentElement.classList.add('nav-solid');
    getSdk().trackPageView(r.name === 'product' && r.key ? 'product:' + r.key : r.name);
    return;
  }
  if (r.name !== 'product' && detailSection.classList.contains('open')) {
    detailSection.classList.remove('open'); detailSection.setAttribute('aria-hidden', 'true'); detailKey = null;
  }
  if (r.name !== 'list' && r.name !== 'product' && listSection.classList.contains('open')) {
    listSection.classList.remove('open'); listSection.setAttribute('aria-hidden', 'true');
  }
  if (r.name !== 'checkout' && coSection.classList.contains('open')) {
    coSection.classList.remove('open'); coSection.setAttribute('aria-hidden', 'true');
  }
  // Close any nav content page (Read/Stores/Search) that is not the active route.
  navPages.forEach(([nm, el]) => { if (r.name !== nm && el.classList.contains('open')) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); } });
  if (isCartDrawerOpen()) closeCartDrawer(); // drawer is transient across routes
  if (r.name !== 'cart' && document.documentElement.classList.contains('page-cart')) closeCartPage();
  transitioning = false; // a route change overrides any in-flight pose transition
  switch (r.name) {
    case 'home': goHero(); break;
    case 'browse': goBrowse(); break;
    case 'list': buildList(); openList(); break;
    case 'product': if (PRODUCTS[r.key]) openDetail(r.key); else go({ name: 'list' }); break;
    case 'cart': openCartPage(); break;
    case 'checkout': if (cart.length) openCheckout(); else go({ name: 'cart' }); break;
    case 'read': showPage(pageRead); break;
    case 'stores': openStores(); break;
    case 'search': openSearch(); break;
    default: goHero();
  }
  // Persistent header only over the opaque overlay pages, not the 3D home/browse.
  // Persistent nav bar only over overlay pages; 3D home/browse keep a transparent nav.
  const solid = r.name === 'list' || r.name === 'product' || r.name === 'cart' || r.name === 'checkout' || r.name === 'read' || r.name === 'stores' || r.name === 'search';
  document.documentElement.classList.toggle('nav-solid', solid);
  // Page-view telemetry (in-memory). Route change is the SPA's only navigation signal.
  getSdk().trackPageView(r.name === 'product' && r.key ? 'product:' + r.key : r.name);
}
startRouter(applyRoute);

function flyToBasket(key) {
  if (!productMeshes[key]) return;
  addToCart(key);
  basketAnnounce.textContent = `${prod(key).name} ${t('ann.added')}`;
  // Button label swap
  barBtn.classList.add('added');
  setTimeout(() => barBtn.classList.remove('added'), 1500);
  // Dot bounce
  basketDot.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.32)', offset: 0.35 },
    { transform: 'scale(0.94)', offset: 0.7 },
    { transform: 'scale(1)' }
  ], { duration: 620, easing: 'ease-out' });
  // Flight: a product-coloured token arcs from the product's screen position
  // into the basket, so the click reads as an actual add-to-basket.
  // Flight: a product-coloured token arcs from the product's screen position
// into the basket so the click reads as a real add.
  const wp = new THREE.Vector3();
  let sx, sy;
  if (view === 'detail') {
    // Fly from the detail viewer centre rather than the off-screen cluster.
    // Launch from the detail viewer centre, not the off-screen main cluster.
    const cr = pdCanvas.getBoundingClientRect();
    sx = cr.left + cr.width / 2; sy = cr.top + cr.height / 2;
  } else {
    const product = productMeshes[key];
    if (!product) return;
    product.getWorldPosition(wp);
    wp.project(camera);
    sx = (wp.x * 0.5 + 0.5) * window.innerWidth;
    sy = (-wp.y * 0.5 + 0.5) * window.innerHeight;
  }
  const br = basketDot.getBoundingClientRect();
  const bx = br.left + br.width / 2, by = br.top + br.height / 2;
  const fly = document.createElement('div');
  fly.className = 'fly-dot';
  fly.style.left = sx + 'px';
  fly.style.top = sy + 'px';
  document.body.appendChild(fly);
  const fdx = bx - sx, fdy = by - sy;
  fly.animate([
    { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
    { transform: `translate(calc(-50% + ${fdx * 0.5}px), calc(-50% + ${fdy * 0.5 - 90}px)) scale(1.15)`, opacity: 1, offset: 0.55 },
    { transform: `translate(calc(-50% + ${fdx}px), calc(-50% + ${fdy}px)) scale(0.25)`, opacity: 0.4 }
  ], { duration: 760, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => fly.remove();
}

// ===== ANIMATION LOOP =====
const baseCamPos = new THREE.Vector3(0, 3.1, 42);
const baseLookAt = new THREE.Vector3(0, 2.15, 0);
let prevTime = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;

  // Single shared horizontal axis. colC (eased camera offset) both pans the browse
  // row AND derives the hero<->browse pose, so one left/right gesture moves between
  // the copy screen (colC=-COL_STEP, poseT=1) and the add screen (colC>=0, poseT=0).
  // One shared axis: colC pans the add row and derives both screen poses, so a
  // left/right gesture switches copy (colC=-COL_STEP,poseT=1) <-> browse (colC>=0,poseT=0).
  if ((view === 'browse' || view === 'hero') && !dragging) {
    colT += scrollVel * dt * 60;
    scrollVel *= Math.exp(-4.2 * dt);
    if (Math.abs(scrollVel) < 0.5) scrollVel = 0;
  }
  // Hard-bound to the two stops when idle so the camera never pans past the
  // centred row (no out-of-frame). During a drag keep only a small rubber band.
  // When idle, hard-clamp to the two stops so the camera never pans past the
  // centred row and throws products off-frame; a little rubber-band while dragging.
  if (dragging) colT = Math.max(HERO_COL - COL_STEP * 0.4, Math.min(BROWSE_COL + COL_STEP * 0.4, colT));
  else colT = Math.max(HERO_COL, Math.min(BROWSE_COL, colT));
  colC += (colT - colC) * (1 - Math.exp(-6.5 * dt));
  poseT = Math.max(0, Math.min(1, -colC / COL_STEP));
  if (transitioning && !dragging && Math.abs(colT - colC) < 0.02 * COL_STEP && Math.abs(scrollVel) < 0.5) {
    transitioning = false;
  }
  // Cross-boundary auto-switch (wheel / key / inertia parity with the drag release).
  // Overscroll switches screens (wheel/keys/inertia match drag release).
  // While a React content page owns the screen (html.route-page) the hidden 3D
  // layer must never drive navigation, so skip this automatic route switch.
  if (!dragging && !transitioning && !document.documentElement.classList.contains('route-page')) {
    if (view === 'hero' && colT > -COL_STEP * 0.4) go({ name: 'browse' });
    else if (view === 'browse' && colT < -COL_STEP * 0.6) go({ name: 'home' });
  }

  // Hover springs
  for (const key of Object.keys(productMeshes)) {
    if (!hoverSpring[key]) hoverSpring[key] = { val: 0, vel: 0 };
    const sp = hoverSpring[key];
    const target = (hoverKey === key) ? 1 : 0;
    const omega = target > sp.val ? 16 : 8.5;
    const force = omega * omega * (target - sp.val) - 2 * omega * sp.vel;
    sp.vel += force * dt;
    sp.val += sp.vel * dt;
    if (Math.abs(sp.val - target) < 0.001 && Math.abs(sp.vel) < 0.01) { sp.val = target; sp.vel = 0; }
  }

  // Truck camera
  currentTruckX += (targetTruckX * poseT - currentTruckX) * (1 - Math.exp(-3.2 * dt));

  // Screen CSS px per world unit = PPU * frame.s.
  // Screen CSS px per world unit = PPU * frame.s.
  const pxPerUnit = PPU * frame.s || 1;

  // Parallax: only a gentle vertical float. The horizontal follow is removed
  // so moving the mouse never slides the whole product line sideways — hover
  // should affect just the one product being pointed at.
  // Parallax: keep only a slight vertical float. The horizontal follow was removed
  // so sideways mouse motion no longer slides the whole row; hover affects only the
  // single pointed product.
  const inHero = poseT > 0.5 && !transitioning;
  const px = 0;
  const py = inHero ? mouse.y * 0.010 * FRAME_H / pxPerUnit : 0;

  // Camera pan: only the browse portion of the axis (colC > 0) slides the view
  // across products; the hero portion (colC < 0) is handled by poseT alone, so the
  // tuned copy-screen composition is unchanged.
  // Camera pan only sweeps products across the browse segment (colC>0); the copy
// segment (colC<0) is left to poseT so the composition is unchanged.
  camera.position.copy(baseCamPos);
  const truckUnits = currentTruckX / pxPerUnit;
  const colUnits = Math.max(0, colC) / PPU;
  camera.position.x += truckUnits + colUnits + px;
  camera.position.y += py;
  const lookAt = baseLookAt.clone();
  lookAt.x += truckUnits + colUnits + px;
  camera.lookAt(lookAt);

  // Cluster descent
  // Factors are hoisted so the per-product loop below can reuse them.
  // Hoist factors for reuse in the per-product loop below.
  // Scene 2 settles INTO the cut pose, so every factor must run from its
  // scene-1 value toward the cut value as descentY/descentS go 0 -> 1.
  // Scene 2 "settles" into the frozen pose: as descent goes 0->1 each factor
// eases from its scene-1 value to the frozen value.
  const lift = 0; // never lift the cluster off the floor
  const clusterS = 1 - 0.06 * poseT;
  const spread = 1 - 0.32 * poseT;
  const shift = poseT;
  if (clusterGroup) {
    clusterGroup.scale.setScalar(clusterS);
    // Grounded: keep the cluster on the floor line, only a sideways shift.
    // Grounded: the cluster sits on the floor line; horizontal offsets only.
    clusterGroup.position.y = 0;
    clusterGroup.position.x = shift * (0.20 * FRAME_W) / PPU;
  }

  // Per-product pose — BOTH screens show the FULL row (copy screen no longer hides
  // any product); only the cluster shift/spin differs via poseT.
  // Per-product pose: both screens show every product (copy screen hides none
// now); only the cluster offset/rotation follow poseT.
  for (const [key, group] of Object.entries(productMeshes)) {
    const cut = CUT_POSE[key];
    const blend = poseT;
    const base = productCalib[key];
    group.visible = true;
    group.scale.setScalar(1);
    group.position.x = base.x * spread;
    group.position.y = base.y + cut.dy * blend;
    group.position.z = base.z + cut.dz * blend;
    group.rotation.x = cut.rx * blend;
    group.rotation.y = cut.ry * blend;
    group.rotation.z = cut.rz * blend;

    // Hover lift + spin
    const sp = hoverSpring[key];
    if (sp && !transitioning) {
      const lift = 0.03 * FRAME_H * frame.s * sp.val * 0.001;
      group.position.y += lift;
      const spinAngle = 16 * (Math.PI / 180) * sp.val;
      const dir = (mouse.x > 0) ? 1 : -1;
      group.rotation.y += spinAngle * dir;
    }

    // Contact shadow follows the product's WORLD position so it stays glued to
    // the floor even while the cluster scales and shifts in scene 2.
    // Contact shadows follow each product's world position so they stay grounded
// during scene-2 scaling/offsets.
    const shadow = contactShadows[key];
    if (shadow) {
      const worldX = clusterGroup.position.x + group.position.x * clusterS;
      const worldZ = group.position.z * clusterS;
      const hl = hoverSpring[key] ? hoverSpring[key].val : 0;
      shadow.position.x = worldX;
      shadow.position.z = worldZ;
      shadow.scale.setScalar(clusterS * (1 + 0.5 * hl));
      shadow.material.opacity = 0.5 * (1 - 0.55 * hl);
    }
  }

  // Decorative balls: the product cluster shifts right on the copy screen while the
  // balls would otherwise stay put, so ease each ball from its browse-screen base
  // x to its pre-calibrated copy-screen target x as poseT -> 1 (0 returns it home).
  if (sphereGroup) {
    for (const b of sphereGroup.children) {
      if (b.userData && b.userData.baseX != null) {
        b.position.x = b.userData.baseX + (b.userData.heroX - b.userData.baseX) * poseT;
      }
    }
  }

  // Hotspot tracking
  if (view === 'hero' && hoverKey && !transitioning) {
    const p = productCalib[hoverKey];
    const anchorH = PRODUCTS[hoverKey].anchorH;
    // Apply the cluster's live shift+scale so the marker tracks the product
    // after it moves right in the hero pose (was projected at the raw,
    // un-shifted calibration spot).
    // Add the cluster's live offset and scale so the marker tracks the shifted
// product (previously it used the un-shifted calibrated position).
    const gx = clusterGroup.position.x + p.x * clusterS;
    const gz = p.z * clusterS;
    const wpos = new THREE.Vector3(gx, anchorH * p.H * clusterS, gz + (p.surfR || p.r) * 0.98 * clusterS);
    wpos.project(camera);
    const sx = (wpos.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-wpos.y * 0.5 + 0.5) * window.innerHeight;
    hotspotEl.style.left = sx + 'px';
    hotspotEl.style.top = sy + 'px';
    hotspotEl.classList.add('visible');
  } else if (!hoverKey || transitioning) {
    hotspotEl.classList.remove('visible');
  }

  // Scene-2 "click to add" chip follows the hovered product.
  // Scene-2 "tap to add" capsule follows the hovered product.
  if (view === 'browse' && hoverKey && !transitioning) {
    const p = productCalib[hoverKey];
    const anchorH = PRODUCTS[hoverKey].anchorH;
    const gx = clusterGroup.position.x + p.x * clusterS;
    const gz = p.z * clusterS;
    const wpos = new THREE.Vector3(gx, anchorH * p.H * clusterS, gz + (p.surfR || p.r) * 0.98 * clusterS);
    wpos.project(camera);
    addChipEl.style.left = ((wpos.x * 0.5 + 0.5) * window.innerWidth) + 'px';
    addChipEl.style.top = ((-wpos.y * 0.5 + 0.5) * window.innerHeight) + 'px';
    addChipEl.classList.add('visible');
  } else {
    addChipEl.classList.remove('visible');
  }

  // Copy screen fades out as the axis slides into browse (continuous with the swipe).
  // Copy screen fades out as the axis slides into browse (continuous with the gesture).
  editSection.style.opacity = String(poseT);

  animateDetail();
  renderer.render(scene, camera);
}

// ===== LOAD SEQUENCE =====
async function onReady() {
  updateScale();
  // Boot i18n: restore saved language (default EN) and paint every data-i18n node.
  // i18n boot: restore the saved language (default EN) and refresh static DOM text.
  bootI18n();
  refreshBar();
  editSection.style.transition = 'none'; // copy opacity now tracked per frame
  // Wait for fonts
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('400 16px Lora'),
        document.fonts.load('500 16px Lora'),
        document.fonts.load('400 16px Geist'),
        document.fonts.load('500 16px Geist'),
      ]),
      new Promise(r => setTimeout(r, 2500))
    ]);
  } catch(e) {}
  // Remove pre class with stagger
  document.body.classList.remove('pre');
  canvas.classList.add('ready');
  // Enter hero state: text block revealed, products shifted right.
  // Enter home: copy appears, products shift right.
  editSection.classList.add('active');
  requestAnimationFrame(() => editSection.classList.add('revealed'));
  // Show bar
  setTimeout(() => {
    bar.classList.add('show-price');
    bar.classList.add('show-name');
  }, 420);
  // Generate replaceable product images for the list once meshes exist.
  // Generate swappable list images for products once models are ready.
  try { generateProductImages(); } catch(e) { console.warn('image gen failed', e); }
  // Re-apply the current route now that meshes exist, so a cold load that landed
  // directly on #/product/… or #/shop renders (models were absent during boot).
  // After models load, re-apply the current route so a direct refresh into a
// product/list page renders correctly.
  applyRoute(parseHash(window.location.hash || '#/'));
}
}
