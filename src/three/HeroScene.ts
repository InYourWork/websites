// Ported from the original single-file Ember & Wick three.js scene.
// three + addons now come from npm (no importmap / CDN).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODEL_URLS } from './models';
import { PRODUCTS, CUT_POSE, DESCRIPTIONS, SHIPPING, PAYMENTS } from './data';

export function initEmberWick() {
  if ((window as any).__EW_INIT__) return; (window as any).__EW_INIT__ = true;

// ===== CONSTANTS =====
const FRAME_W = 1440, FRAME_H = 900;
// Products must stay grounded: no x/z tilt and no vertical offset, otherwise a
// tilted cylinder lifts its base off the floor and reads as "floating".
// Only yaw (ry) and horizontal/depth scatter are kept for an editorial feel.
// 商品必须落地：去掉绕 x/z 的倾斜与竖直偏移，否则圆柱会抬离地面看起来像飘着。
// 只保留绕竖直轴的转向(ry)与水平/纵深错落，维持编辑感。

// ===== STATE =====
let frame = { x:0, y:0, w:0, h:0, s:1 };
// view: 'hero' | 'browse' | 'list' | 'detail'  — 四态单向流程
let view = 'hero';
let transitioning = false;
let poseT = 1;        // 0 = centered (browse), 1 = shifted-right (hero)
let poseAnim = null;  // {from,to,t0,dur,e1,e2} pose transition timeline
let currentIdx = 1; // fig default
let basketCount = 0;
let colT = 0, colC = 0;
let scrollVel = 0; // inertia velocity for sideways browsing / 横向浏览惯性速度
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
// r163+ 会自动应用该属性；three 0.160 会忽略它，因此下列程序化材质显式设置 envMapIntensity。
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
  // 标定基于 1440×900 帧像素，计算期间必须清除视口偏移，否则投影结果会偏移。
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
  // 恢复实时视图所需的相机状态。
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
  // 让商标宽度自适应标签，避免两端被裁切。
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
// 产品所在深度下的每单位像素数，标定后写入。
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

    // Reeds for reed diffuser
    if (key === 'reed') {
      const reedPts = [[606,122],[630,112],[660,118],[694,113],[720,120],[747,112],[758,128],[640,135],[706,130]];
      reedPts.forEach(([px, py]) => {
        const rGeo = new THREE.CylinderGeometry(0.03, 0.03, 1, 8);
        const rMat = new THREE.MeshStandardMaterial({ color: 0xC9A673, roughness: 0.7 });
        const reed = new THREE.Mesh(rGeo, rMat);
        // Simplified: angle them outward from neck
        const angle = (px - 678) / 100;
        reed.position.set(angle * 0.3, cal.H * 1.1, 0);
        reed.rotation.z = angle * 0.3;
        group.add(reed);
      });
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
  // 整行的平均每单位像素数，供帧像素位移换算使用。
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
  // 迭代一次，使投影中心对齐稿件中心。
  const proj = new THREE.Vector3(x, y, z).project(camera);
  x += (cxPx - (proj.x * 0.5 + 0.5) * FRAME_W) / ppU;
  camera.aspect = savedAspect;
  updateScale();  // re-apply the view offset cleared above
  return { x, y, z, r };
}

// Sweep the front surface at nine heights across the label band and keep the
// largest radius so the printed label wraps the body instead of floating.
// 在标签高度带内九个位置扫描前表面，取最大半径，使标签贴合瓶身而非悬空。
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
  // 按用户要求移除白色大球。
  const bumpTex = createBumpMap(512);
  bumpTex.repeat.set(5, 3);
  const sphereGeo = new THREE.SphereGeometry(1, 64, 64);

  // Balls
  // Mockup centres and radii: (140,668) r36, (1300,657) r51, (1054,693) r19.
  // 稿件中心与半径：(140,668) r36、(1300,657) r51、(1054,693) r19。
  const ballData = [
    { cx: 140, cy: 668, r: 36, role: 'ball1' },
    { cx: 1300, cy: 657, r: 51, role: 'ball2' },
    { cx: 1054, cy: 693, r: 19, role: 'ball3' }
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
// Cart drawer state & refs / 购物车抽屉状态与引用
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartEmptyEl = document.getElementById('cart-empty');
const cartTotalEl = document.getElementById('cart-total');
const cartCheckout = document.getElementById('cart-checkout');
const cart = []; // {key, qty}
const priceNum = (p) => parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0;
const progressSeg = document.getElementById('progress-seg');
const navShop = document.getElementById('nav-shop');
const editShopBtn = document.getElementById('edit-shop-btn');
const bar = document.getElementById('bar');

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

// Click: hero product -> browse; browse product -> add to basket.
// 首页点产品 -> 进入居中浏览；浏览态点产品 -> 加购。
canvas.addEventListener('click', () => {
  if (view === 'hero' && hoverKey) {
    setCurrent(hoverKey);
    goBrowse();
  } else if (view === 'browse' && hoverKey) {
    flyToBasket(hoverKey);
  }
});

// Wheel: only browse scrolls sideways, with inertia.
// 滚轮仅在浏览态横向滑动，带惯性。
let wheelGestureTime = 0;
window.addEventListener('wheel', (e) => {
  if (transitioning || view !== 'browse') return;
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  scrollVel += delta * 0.55;
  e.preventDefault();
}, {passive: false});

// Keyboard
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (view === 'detail') { closeDetail(); }
    else if (view === 'list') { closeList(); }
    else if (view === 'browse') { goHero(); }
    return;
  }
  if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && view === 'hero') { e.preventDefault(); goBrowse(); }
  if ((e.key === 'ArrowUp' || e.key === 'PageUp') && view === 'browse') { e.preventDefault(); goHero(); }
  if (e.key === 'ArrowRight' && view === 'browse') colT = Math.min(503, colT + 180);
  if (e.key === 'ArrowLeft' && view === 'browse') colT = Math.max(0, colT - 180);
});

// Nav Shop -> product list; "Shop the Set" -> browse.
// 导航 Shop -> 产品列表；"Shop the Set" -> 居中浏览。
navShop.addEventListener('click', (e) => { e.preventDefault(); openList(); });
editShopBtn.addEventListener('click', () => { if (view === 'hero') goBrowse(); });

// Add to basket (bottom bar)
barBtn.addEventListener('click', () => {
  const keys = Object.keys(PRODUCTS);
  flyToBasket(keys[currentIdx]);
});

// Drag to scroll in browse
let dragging = false, dragStartX = 0;
canvas.addEventListener('pointerdown', (e) => {
  if (view === 'browse' && !hoverKey) {
    dragging = true; dragStartX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  }
});
window.addEventListener('pointermove', (e) => {
  if (dragging && view === 'browse') { colT = Math.max(0, Math.min(503, colT - (e.clientX - dragStartX) / frame.s * 1.15)); scrollVel = 0; dragStartX = e.clientX; }
});
window.addEventListener('pointerup', () => { dragging = false; if (view === 'browse') cursorDefault(); });

// ===== SCENE TRANSITIONS =====
function setCurrent(key) {
  const idx = Object.keys(PRODUCTS).indexOf(key);
  if (idx === currentIdx) return;
  currentIdx = idx;
  const p = PRODUCTS[key];
  // Name re-type
  barName.textContent = Array.isArray(p.name) ? p.name.join(' ') : p.name;
  bar.classList.add('show-name');
  // Price swap
  barPrice.style.opacity = '0';
  setTimeout(() => { barPrice.textContent = p.price; barPrice.style.opacity = '1'; }, 90);
}

// ===== FOUR-STATE NAVIGATION: hero -> browse -> list -> detail =====
// 四态导航：首页 -> 居中浏览 -> 产品列表 -> 产品详情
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
  poseAnim = { t0: performance.now(), dur: dur * 1000, from: poseT, to };
  transitioning = true;
}
function goBrowse() {
  if (view === 'browse' || transitioning) return;
  view = 'browse';
  editSection.classList.remove('active');
  editSection.classList.remove('revealed');
  bar.classList.remove('scene2');
  transitionPose(0, 1.4);
  const keys = Object.keys(PRODUCTS);
  setCurrent(keys[0]);
  colT = currentIdx * 72.4;
}
function goHero() {
  if (view === 'hero' || transitioning) return;
  view = 'hero';
  bar.classList.add('scene2');
  editSection.classList.add('active');
  editSection.classList.add('revealed');
  hotspotEl.classList.remove('visible');
  addChip.classList.remove('visible');
  colT = 0; scrollVel = 0;
  transitionPose(1, 1.4);
}

// ===== PRODUCT LIST (nav Shop) =====
function buildList() {
  if (plGrid.childElementCount) return;
  Object.keys(PRODUCTS).forEach((k) => {
    const p = PRODUCTS[k];
    const card = document.createElement('div');
    card.className = 'pl-card';
    card.innerHTML =
      '<div class="pl-card-img"><img alt="' + p.name + '"></div>' +
      '<div class="pl-card-info">' +
        '<div class="pl-card-name">' + p.name + '</div>' +
        '<div class="pl-card-price">' + p.price + '</div>' +
        '<div class="pl-card-cta">View product &rarr;</div>' +
      '</div>';
    const img = card.querySelector('img');
    if (productImages[k]) img.src = productImages[k];
    card.addEventListener('click', () => openDetail(k));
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

// ===== PRODUCT DETAIL (3D + image) =====
let detailKey = null;
function openDetail(key) {
  if (transitioning) return;
  detailKey = key;
  const p = PRODUCTS[key];
  pdName.textContent = p.name;
  pdPrice.textContent = p.price;
  pdDesc.textContent = DESCRIPTIONS[key] || '';
  pdMeta.innerHTML =
    '<li><span>Format</span><span>' + (key === 'reed' ? 'Reed diffuser' : key === 'pillar' ? 'Pillar candle' : key === 'votive' ? 'Votive candle' : key === 'tea' ? 'Tea lights (x12)' : 'Glass candle') + '</span></li>' +
    '<li><span>Burn / life</span><span>' + (key === 'reed' ? 'Up to 12 weeks' : key === 'tea' ? '4 hours each' : '35-45 hours') + '</span></li>' +
    '<li><span>Wax</span><span>' + (key === 'pillar' ? 'Pure beeswax' : key === 'tea' ? 'Coconut blend' : 'Natural coconut wax') + '</span></li>' +
    '<li><span>Notes</span><span>' + (p.label ? p.label[0] : p.name) + ', amber, musk</span></li>';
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
// 模型加载后离屏渲染生成的产品图片 dataURL。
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
plClose.addEventListener('click', closeList);
pdBack.addEventListener('click', closeDetail);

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
  detailModel.traverse(c => { if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; } });
  const box = new THREE.Box3().setFromObject(detailModel);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  detailModel.position.set(-center.x, -center.y, -center.z);
  const wrap = new THREE.Group(); wrap.add(detailModel); wrap.position.copy(center);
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
    model.traverse(c => { if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; } });
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    model.position.set(-center.x, -center.y, -center.z);
    const grp = new THREE.Group(); grp.add(model); grp.position.copy(center);
    const dist = (maxDim * 0.62) / Math.tan(Math.PI * imgCam.fov / 360);
    imgCam.position.set(0, center.y, dist + maxDim * 0.5);
    imgCam.lookAt(0, center.y, 0);
    imgScene.add(grp);
    imgRenderer.render(imgScene, imgCam);
    productImages[k] = imgCanvas.toDataURL('image/png');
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
  basketWrap.setAttribute('aria-label', `Basket, ${count} item${count !== 1 ? 's' : ''}`);
  cartItemsEl.innerHTML = '';
  cartEmptyEl.style.display = cart.length ? 'none' : 'block';
  cartCheckout.disabled = cart.length === 0;
  let total = 0;
  cart.forEach((c) => {
    const p = PRODUCTS[c.key];
    total += priceNum(p.price) * c.qty;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML =
      (productImages[c.key] ? `<img class="cart-swatch cart-thumb" src="${productImages[c.key]}" alt="">` : `<span class="cart-swatch" data-key="${c.key}"></span>`) +
      `<div class="cart-info"><div class="cart-name">${p.name}</div>` +
      `<div class="cart-price">${p.price}</div>` +
      `<button class="cart-remove" data-remove="${c.key}">Remove</button></div>` +
      `<div class="cart-qty"><button data-dec="${c.key}" aria-label="Decrease">&minus;</button>` +
      `<span>${c.qty}</span>` +
      `<button data-inc="${c.key}" aria-label="Increase">+</button></div>`;
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = '€' + total.toFixed(2);
}
function addToCart(key) {
  const found = cart.find((c) => c.key === key);
  if (found) found.qty++; else cart.push({ key, qty: 1 });
  renderCart();
}
function openCart() { cartPanel.classList.add('open'); cartOverlay.classList.add('show'); cartPanel.setAttribute('aria-hidden', 'false'); }
function closeCart() { cartPanel.classList.remove('open'); cartOverlay.classList.remove('show'); cartPanel.setAttribute('aria-hidden', 'true'); }
function toggleCart() { cartPanel.classList.contains('open') ? closeCart() : openCart(); }
const cartDotCount = basketDot.querySelector('.count');
basketWrap.addEventListener('click', toggleCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
cartItemsEl.addEventListener('click', (e) => {
  const t = e.target;
  const inc = t.getAttribute('data-inc'), dec = t.getAttribute('data-dec'), rem = t.getAttribute('data-remove');
  if (inc) { const f = cart.find((c) => c.key === inc); if (f) f.qty++; renderCart(); }
  else if (dec) { const f = cart.find((c) => c.key === dec); if (f) { f.qty--; if (f.qty <= 0) cart.splice(cart.indexOf(f), 1); } renderCart(); }
  else if (rem) { const f = cart.find((c) => c.key === rem); if (f) cart.splice(cart.indexOf(f), 1); renderCart(); }
});
cartCheckout.addEventListener('click', () => { if (cart.length) openCheckout(); });

// ===== CHECKOUT FLOW =====
// 完整购物结算：购物袋 -> 配送 -> 支付 -> 下单确认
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
const money = (n) => '€' + n.toFixed(2);
const subTotal = () => cart.reduce((s, c) => s + priceNum(PRODUCTS[c.key].price) * c.qty, 0);
const shipCost = () => { const m = SHIPPING.find((s) => s.id === shipMethod); if (!m) return 0; return (m.freeOver !== Infinity && subTotal() >= m.freeOver) ? 0 : m.cost; };

function buildShipOpts() {
  coShipOpts.innerHTML = '';
  SHIPPING.forEach((m) => {
    const free = m.freeOver !== Infinity && subTotal() >= m.freeOver;
    const lab = document.createElement('label');
    lab.className = 'co-opt' + (m.id === shipMethod ? ' sel' : '');
    lab.innerHTML = `<input type="radio" name="ship" value="${m.id}" ${m.id === shipMethod ? 'checked' : ''}>` +
      `<div><div class="ot">${m.label}</div><div class="od">${m.desc}</div></div>` +
      `<div class="oprice">${free ? 'Free' : money(m.cost)}</div>`;
    lab.querySelector('input').addEventListener('change', () => { shipMethod = m.id; buildShipOpts(); buildSummary(); });
    coShipOpts.appendChild(lab);
  });
}
function buildPayOpts() {
  coPayOpts.innerHTML = '';
  PAYMENTS.forEach((m) => {
    const lab = document.createElement('label');
    lab.className = 'co-opt' + (m.id === payMethod ? ' sel' : '');
    lab.innerHTML = `<input type="radio" name="pay" value="${m.id}" ${m.id === payMethod ? 'checked' : ''}><div><div class="ot">${m.label}</div><div class="od">${m.desc}</div></div>`;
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
    row.innerHTML = `${thumb}<div class="co-sum-nm">${p.name}<small>Qty ${c.qty}</small></div><div class="co-sum-pr">${money(priceNum(p.price) * c.qty)}</div>`;
    coSumItems.appendChild(row);
  });
  const sc = shipCost();
  document.getElementById('co-subtotal').textContent = money(subTotal());
  const shipLine = document.getElementById('co-ship-line');
  shipLine.classList.toggle('free', sc === 0);
  document.getElementById('co-ship-cost').innerHTML = sc === 0 ? '<b>Free</b>' : money(sc);
  document.getElementById('co-grand').textContent = money(subTotal() + sc);
}
function setCoStep(n) { // 1 delivery, 2 payment, 3 success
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
  closeCart();
  buildShipOpts(); buildPayOpts(); buildSummary();
  coCardFields.style.display = payMethod === 'card' ? 'block' : 'none';
  coSection.classList.add('open');
  coSection.setAttribute('aria-hidden', 'false');
  setCoStep(1);
}
function closeCheckout() {
  coSection.classList.remove('open');
  coSection.setAttribute('aria-hidden', 'true');
  // 关闭后回到之前的 3D 态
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
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function validateDelivery() {
  let ok = true;
  ok = markErr('co-email', document.getElementById('co-email').value.trim() && !validEmail(document.getElementById('co-email').value) ? 'Enter a valid email' : (!document.getElementById('co-email').value.trim() ? 'Email is required' : '')) && ok;
  [['co-first','First name is required'],['co-last','Last name is required'],['co-addr','Address is required'],['co-city','City is required'],['co-zip','Postal code is required']].forEach(([id,msg]) => { ok = markErr(id, document.getElementById(id).value.trim() ? '' : msg) && ok; });
  return ok;
}
function luhn(num) { let s=0,alt=false; for(let i=num.length-1;i>=0;i--){let d=+num[i]; if(alt){d*=2; if(d>9)d-=9;} s+=d; alt=!alt;} return s%10===0 && num.length>=13; }
function validatePayment() {
  if (payMethod !== 'card') return true;
  let ok = true;
  const cn = document.getElementById('co-cardnum').value.replace(/\s+/g,'');
  ok = markErr('co-cardnum', /^[0-9]+$/.test(cn) && luhn(cn) ? '' : 'Enter a valid card number') && ok;
  const ex = document.getElementById('co-exp').value.trim();
  ok = markErr('co-exp', /^(0[1-9]|1[0-2])\/?\s?\d{2}$/.test(ex) ? '' : 'MM/YY') && ok;
  const cv = document.getElementById('co-cardnum') && document.getElementById('co-cvc').value.trim();
  ok = markErr('co-cvc', /^[0-9]{3,4}$/.test(cv) ? '' : '3–4 digits') && ok;
  return ok;
}

// ---- step handlers ----
document.getElementById('co-back-basket').addEventListener('click', () => { closeCheckout(); openCart(); });
document.getElementById('co-back-delivery').addEventListener('click', () => setCoStep(1));
coDelivery.addEventListener('submit', (e) => { e.preventDefault(); if (validateDelivery()) { buildSummary(); setCoStep(2); } });
coPayment.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validatePayment()) return;
  placeOrder();
});
document.getElementById('co-close').addEventListener('click', closeCheckout);
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && coSection.classList.contains('open') && !coSuccess.classList.contains('show')) closeCheckout(); });

function placeOrder() {
  // 汇总本次订单，清空购物袋，展示确认
  const orderId = 'EW-' + Date.now().toString(36).toUpperCase().slice(-6);
  const recap = document.getElementById('co-recap');
  recap.innerHTML = '';
  let grand = subTotal() + shipCost();
  cart.forEach((c) => {
    const p = PRODUCTS[c.key];
    const thumb = productImages[c.key] ? `<img src="${productImages[c.key]}" alt="">` : `<span class="sw"></span>`;
    const row = document.createElement('div');
    row.className = 'co-sum-row';
    row.innerHTML = `${thumb}<div class="co-sum-nm">${p.name}<small>Qty ${c.qty}</small></div><div class="co-sum-pr">${money(priceNum(p.price) * c.qty)}</div>`;
    recap.appendChild(row);
  });
  const total = document.createElement('div');
  total.className = 'co-sum-line';
  total.style.cssText = 'border-top:1px solid rgba(28,19,5,.14);margin-top:6px;padding-top:10px;font:600 15px Lora,serif';
  total.innerHTML = `<span>Total paid</span><span>${money(grand)}</span>`;
  recap.appendChild(total);
  const m = SHIPPING.find((s) => s.id === shipMethod);
  document.getElementById('co-success-note').textContent =
    `We've emailed a receipt to ${document.getElementById('co-email').value.trim() || 'you'} · ${m ? m.label + ' delivery' : ''}`;
  document.getElementById('co-order-id').textContent = 'Order ' + orderId;
  setCoStep(3);
  cart.length = 0;
  renderCart();
  basketAnnounce.textContent = `Order ${orderId} confirmed`;
}
document.getElementById('co-continue').addEventListener('click', () => { closeCheckout(); if (view === 'detail') closeDetail(); });
// 卡片号自动四位分组
const _cardnum = document.getElementById('co-cardnum');
if (_cardnum) _cardnum.addEventListener('input', () => { let v=_cardnum.value.replace(/\D/g,'').slice(0,19); _cardnum.value = v.replace(/(.{4})/g,'$1 ').trim(); });

function flyToBasket(key) {
  if (!productMeshes[key]) return;
  addToCart(key);
  basketAnnounce.textContent = `${PRODUCTS[key].name} added to basket`;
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
  // 飞行：一个产品色小球从商品屏幕位置划入购物车，让点击真正表现为加购。
  const wp = new THREE.Vector3();
  let sx, sy;
  if (view === 'detail') {
    // Fly from the detail viewer centre rather than the off-screen cluster.
    // 从详情查看器中心起飞，而非屏幕外的主集群。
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

  // Pose timeline: 0 = centered (browse), 1 = shifted-right (hero).
  // 姿态时间轴：0=居中(浏览)，1=右移(首页)。
  if (poseAnim) {
    const pr = Math.min(1, (now - poseAnim.t0) / poseAnim.dur);
    const e = pr < 0.5 ? 4*pr*pr*pr : 1 - Math.pow(-2*pr + 2, 3) / 2;
    poseT = poseAnim.from + (poseAnim.to - poseAnim.from) * e;
    if (pr >= 1) { poseT = poseAnim.to; poseAnim = null; transitioning = false; }
  } else {
    transitioning = false;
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
  // 每世界单位对应的屏幕 CSS 像素 = PPU * frame.s。
  const pxPerUnit = PPU * frame.s || 1;

  // Parallax: only a gentle vertical float. The horizontal follow is removed
  // so moving the mouse never slides the whole product line sideways — hover
  // should affect just the one product being pointed at.
  // 视差：仅保留轻微的纵向浮动。横向跟手已移除，避免鼠标左右移动时
  // 整排产品跟着横滑——悬停只应影响被指到的那一个产品。
  const inHero = poseT > 0.5 && !transitioning;
  const px = 0;
  const py = inHero ? mouse.y * 0.010 * FRAME_H / pxPerUnit : 0;

  // Column scroll: integrate inertia, decay it, then ease the camera toward it.
  // 横向滞动：积分惯性并衰减，再让相机平滑跟随。
  if (view === 'browse' && !transitioning && !dragging) {
    colT += scrollVel * dt * 60;
    scrollVel *= Math.exp(-4.2 * dt);
    if (Math.abs(scrollVel) < 0.5) scrollVel = 0;
  }
  colT = Math.max(0, Math.min(503, colT));
  colC += (colT - colC) * (1 - Math.exp(-6.5 * dt));

  camera.position.copy(baseCamPos);
  const truckUnits = currentTruckX / pxPerUnit;
  const colUnits = colC / PPU;
  camera.position.x += truckUnits + colUnits + px;
  camera.position.y += py;
  const lookAt = baseLookAt.clone();
  lookAt.x += truckUnits + colUnits + px;
  camera.lookAt(lookAt);

  // Cluster descent
  // Factors are hoisted so the per-product loop below can reuse them.
  // 因子提到外层，供下方逐产品循环复用。
  // Scene 2 settles INTO the cut pose, so every factor must run from its
  // scene-1 value toward the cut value as descentY/descentS go 0 -> 1.
  // 场景 2 是"沉入"定格姿态：descent 从 0 到 1 时，各因子应从场景 1 的值渐变到定格值。
  const lift = 0; // never lift the cluster off the floor / 整簇永不抬离地面
  const clusterS = 1 - 0.06 * poseT;
  const spread = 1 - 0.32 * poseT;
  const shift = poseT;
  if (clusterGroup) {
    clusterGroup.scale.setScalar(clusterS);
    // Grounded: keep the cluster on the floor line, only a sideways shift.
    // 落地：整簇贴住地面线，只做横向位移。
    clusterGroup.position.y = 0;
    clusterGroup.position.x = shift * (0.20 * FRAME_W) / PPU;
  }

  // Per-product pose
  for (const [key, group] of Object.entries(productMeshes)) {
    const cut = CUT_POSE[key];
    const blend = poseT;
    const base = productCalib[key];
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
    // 接触阴影跟随商品世界坐标，确保场景 2 缩放位移时阴影仍贴地。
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

  // Hotspot tracking
  if (view === 'hero' && hoverKey && !transitioning) {
    const p = productCalib[hoverKey];
    const anchorH = PRODUCTS[hoverKey].anchorH;
    const wpos = new THREE.Vector3(p.x, anchorH * p.H, p.z + (p.surfR || p.r) * 0.98);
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
  // 场景 2 的"点击可添加"胶囊跟随悬停商品。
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

  // Edit block parallax
  if (editBlock && view === 'browse') {
    editBlock.style.transform = `translate(${-colC * frame.s}px, 0)`;
  }

  animateDetail();
  renderer.render(scene, camera);
}

// ===== EASING =====
function easeBezier(t0, t1, progress, x1, y1, x2, y2) {
  if (progress <= 0) return t0;
  if (progress >= 1) return t1;
  // Newton's method for x
  let guess = progress;
  for (let i = 0; i < 8; i++) {
    const bx = bezier1d(guess, x1, x2) - progress;
    if (Math.abs(bx) < 0.0001) break;
    const dbx = bezier1dDeriv(guess, x1, x2);
    if (Math.abs(dbx) < 1e-6) break;
    guess -= bx / dbx;
  }
  return t0 + (t1 - t0) * bezier1d(guess, y1, y2);
}
function bezier1d(t, p1, p2) {
  return 3*(1-t)*(1-t)*t*p1 + 3*(1-t)*t*t*p2 + t*t*t;
}
function bezier1dDeriv(t, p1, p2) {
  return 3*(1-t)*(1-t)*p1 + 6*(1-t)*t*(p2-p1) + 3*t*t*(1-p2);
}

// ===== LOAD SEQUENCE =====
async function onReady() {
  updateScale();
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
  // 进入首页态：文案显现，商品右移。
  editSection.classList.add('active');
  requestAnimationFrame(() => editSection.classList.add('revealed'));
  // Show bar
  setTimeout(() => {
    bar.classList.add('show-price');
    bar.classList.add('show-name');
  }, 420);
  // Generate replaceable product images for the list once meshes exist.
  // 模型就绪后为列表生成可替换的产品图片。
  try { generateProductImages(); } catch(e) { console.warn('image gen failed', e); }
}
}
