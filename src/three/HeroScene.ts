import config from '../content/config.json';
import { initialProductIndex, productPose } from './scene-catalog';
import { currentRoute, assetHref } from '../static-routing';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODEL_URLS } from './models';
import { PRODUCTS, CUT_POSE } from '../content/catalog';
import { appStore } from '../app/store';
import { go, startRouter, setTitle, bindTitleResolver } from '../router';
import { bootI18n, applyI18n, setLang, getLang, t, prod, LANGS } from './i18n';
import { getSdk } from '../integrations/sdk';
const priceNum = (p: string) => Number(p.replace(/[^0-9.]/g, ''));

import { easeBezier, bezier1d, bezier1dDeriv } from './easing';

let initialized = false;
export function initEmberWick() {
  if (initialized) return;
  initialized = true;

const FRAME_W = 1440, FRAME_H = 900;

let frame = { x:0, y:0, w:0, h:0, s:1 };
let view = 'hero';
let transitioning = false;
let poseT = 1;        // 0 = centered (browse), 1 = shifted-right (hero)
let poseAnim = null;  // {from,to,t0,dur,e1,e2} pose transition timeline
let currentIdx = initialProductIndex(Object.keys(PRODUCTS));
let basketCount = 0;

const COL_STEP = 260;      // one-panel travel (frame px) between the two screens
const HERO_COL = -COL_STEP;
const BROWSE_COL = 0;      // browse parks the row centred (poseT = 0)

let colT = HERO_COL, colC = HERO_COL; // boot on the copy screen (poseT=1)
let scrollVel = 0; // inertia velocity for sideways browsing
let scrollUnlocked = false;
let hoverKey = null, hoverSpring = {};
let mouse = new THREE.Vector2();
let panBackProgress = -1;
let descentY = 0, descentS = 0;
let clusterGroup, sphereGroup;
let productMeshes: Record<string, THREE.Group> = {};
let contactShadows = {};
let labelMeshes = {};
let hotspotEl, barPrice, barName, editSection, editBlock;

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

const pmrem = new THREE.PMREMGenerator(renderer);
const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envMap;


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

const floorGeo = new THREE.PlaneGeometry(200, 120);
const floorMat = new THREE.ShadowMaterial({ color: 0x5a4022, opacity: 0.5 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI/2;
floor.receiveShadow = true;
scene.add(floor);

function solveCalibration(box) {
  const [bxL, bxR, bxT, bxB] = box;
  const cx = (bxL + bxR) / 2, cy = (bxT + bxB) / 2;
  const bw = bxR - bxL, bh = bxB - bxT;
  const tanHalf = Math.tan(6.5 * Math.PI / 180);
  const getPPU = (z) => {
    const d = Math.sqrt((42-z)*(42-z) + (3.1-1.5)*(3.1-1.5) + 0);
    return FRAME_H / (2 * d * tanHalf);
  };
  camera.clearViewOffset();
  const savedAspect = camera.aspect;
  camera.aspect = FRAME_W / FRAME_H;
  camera.updateProjectionMatrix();
  const ndcX = (cx / FRAME_W) * 2 - 1;
  const ndcY = -(bxB / FRAME_H) * 2 + 1;
  const dir = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
  const tRay = (0 - camera.position.y) / dir.y;
  const hitZ = camera.position.z + dir.z * tRay;
  const ppU = getPPU(hitZ);
  const radius = (bw / 2) / ppU;
  const z = hitZ - 0.55 * radius;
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
  const offsetX = ndcX * Math.tan(6.5 * Math.PI / 180) * camera.aspect * (camera.position.z - z);
  camera.aspect = savedAspect;
  camera.updateProjectionMatrix();
  updateScale();
  return { x: offsetX, y: 0, z, r: radius, H, ppU, surfR: 0 };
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
  ctx.fillStyle = '#EAC566';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x += 2) {
      const v = (Math.random() - 0.5) * 12;
      ctx.fillStyle = `rgba(${120+v},${80+v},${10+v},0.03)`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(120,80,10,0.2)');
  grad.addColorStop(0.18, 'rgba(120,80,10,0)');
  grad.addColorStop(0.82, 'rgba(120,80,10,0)');
  grad.addColorStop(1, 'rgba(120,80,10,0.2)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1C1305';
  ctx.textAlign = 'center';
  const maxTextW = w * 0.84;
  let nameFs = h * 0.27;
  ctx.font = `500 ${nameFs}px Lora, serif`;
  let nameTw = ctx.measureText(config.brand).width;
  if (nameTw > maxTextW) {
    nameFs = nameFs * maxTextW / nameTw;
    ctx.font = `500 ${nameFs}px Lora, serif`;
  }
  const nameY = h * 0.38;
  ctx.fillText(config.brand, w/2, nameY);
  ctx.fillRect(w*0.46, nameY + h*0.06, w*0.08, 1);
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

let productCalib: Record<string, ReturnType<typeof solveCalibration>> = {};
let PPU = 900;
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const promises = [];

for (const [key, p] of Object.entries(PRODUCTS)) {
  if (p.glb) {
    promises.push(new Promise((res, rej) => {
      loader.load(assetHref(p.glb), g => res({key, scene: g.scene}), null, rej);
    }));
  }
}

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
      const pts = [];
      const segs = 48;
      const R = cal.r, H = cal.H;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const y = t * H;
        let r = R;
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

    const shadow = createContactShadow(cal.r);
    shadow.position.x = cal.x;
    shadow.position.z = cal.z;
    contactShadows[key] = shadow;
    scene.add(shadow);

    productMeshes[key] = group;
    clusterGroup.add(group);
  }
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
  const proj = new THREE.Vector3(x, y, z).project(camera);
  x += (cxPx - (proj.x * 0.5 + 0.5) * FRAME_W) / ppU;
  camera.aspect = savedAspect;
  updateScale();  // re-apply the view offset cleared above
  return { x, y, z, r };
}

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
  const bumpTex = createBumpMap(512);
  bumpTex.repeat.set(5, 3);
  const sphereGeo = new THREE.SphereGeometry(1, 64, 64);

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
    const hc = calibrateSphere(d.heroCx, d.cy + d.r, d.r);
    ball.userData.baseX = c.x;
    ball.userData.heroX = hc.x;
    sphereGroup.add(ball);
  });
}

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
const progressSeg = document.getElementById('progress-seg');
const navShop = document.getElementById('nav-shop');
const editShopBtn = document.getElementById('edit-shop-btn');
const bar = document.getElementById('bar');
const browseBackBtn = document.getElementById('browse-back');
const logoEl = document.querySelector('.logo');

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

const raycaster = new THREE.Raycaster();
let targetTruckX = 0, currentTruckX = 0;
let sphereOffsetX = 0;

canvas.addEventListener('mousemove', onPointerMove);
canvas.addEventListener('touchmove', e => { const t = e.touches[0]; onPointerMove({clientX: t.clientX, clientY: t.clientY}); }, {passive:true});
canvas.addEventListener('mouseleave', () => { hoverKey = null; cursorDefault(); });

function onPointerMove(e) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const targets = Object.values(productMeshes).flatMap(g => g.children.filter(c => c instanceof THREE.Mesh || c instanceof THREE.Group));
  const all = [];
  Object.values(productMeshes).forEach(g => g.traverse(c => { if(c instanceof THREE.Mesh) all.push(c); }));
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

canvas.addEventListener('click', () => {
  if (view === 'hero' && hoverKey) {
    setCurrent(hoverKey);
    go({ name: 'browse' });
    flyToBasket(hoverKey);
  } else if (view === 'browse' && hoverKey) {
    flyToBasket(hoverKey);
  }
});

function isOverlayOpen() { return document.documentElement.classList.contains('route-page'); }
window.addEventListener('wheel', (e) => {
  if (transitioning || (view !== 'browse' && view !== 'hero') || isOverlayOpen()) return;
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  scrollVel += delta * 1.15;
  e.preventDefault();
}, {passive: false});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (langEl && langEl.classList.contains('open')) { closeLang(); return; }
    if (view === 'browse') go({ name: 'home' });
    return;
  }
  if (isOverlayOpen()) return;
  if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && view === 'hero') { e.preventDefault(); go({ name: 'browse' }); }
  if ((e.key === 'ArrowUp' || e.key === 'PageUp') && view === 'browse') { e.preventDefault(); go({ name: 'home' }); }
  if (e.key === 'ArrowRight' && view === 'hero') { e.preventDefault(); go({ name: 'browse' }); }
  else if (e.key === 'ArrowLeft' && view === 'browse') { e.preventDefault(); go({ name: 'home' }); }
});

navShop.addEventListener('click', (e) => { e.preventDefault(); go({ name: 'list' }); });
editShopBtn.addEventListener('click', () => { if (view === 'hero') go({ name: 'browse' }); });
if (browseBackBtn) browseBackBtn.addEventListener('click', () => { if (view !== 'hero') go({ name: 'home' }); });
if (logoEl) logoEl.addEventListener('click', () => { if (view !== 'hero') go({ name: 'home' }); });

function itemWord(n: number) {
  return getLang() === 'en-US' ? (n === 1 ? t('cart.itemsOne') : t('cart.itemsMany')) : t('cart.itemsMany');
}
function basketAria() {
  const n = appStore.count();
  return n ? `${t('nav.basket')} · ${n} ${itemWord(n)}` : t('nav.basket');
}
function refreshBar() {
  const mode = view === 'hero' ? 'hero' : 'browse';
  bar.setAttribute('data-mode', mode);
  const labelEl = bar.querySelector('.bar-btn .label') as HTMLElement | null;
  if (mode === 'hero') {
    const minP = Object.values(PRODUCTS).reduce((m, p) => Math.min(m, priceNum(p.price)), Infinity);
    barPrice.textContent = (getLang() === 'zh-CN' ? '低至 ' : getLang() === 'ko-KR' ? ' 최저 ' : 'from ') + '€' + minP.toFixed(2);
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
  setTitle(currentRoute());
}

bindTitleResolver(t);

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
    if (l === 'en-US' || l === 'zh-CN' || l === 'ko-KR') setLang(l);
    closeLang();
  });
});

barBtn.addEventListener('click', () => {
  if (bar.getAttribute('data-mode') === 'hero') go({ name: 'browse' });
  else flyToBasket(Object.keys(PRODUCTS)[currentIdx]);
});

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
    const mid = (DRAG_MIN + DRAG_MAX) / 2;
    const toBrowse = dragVelX < -14 ? true : dragVelX > 14 ? false : colT > mid;
    if (toBrowse) { colT = BROWSE_COL; scrollVel = 0; if (view !== 'browse') go({ name: 'browse' }); }
    else { colT = HERO_COL; scrollVel = 0; if (view !== 'hero') go({ name: 'home' }); }
  }
  dragging = false; cursorDefault();
});

function setCurrent(key) {
  const idx = Object.keys(PRODUCTS).indexOf(key);
  if (idx === currentIdx) return;
  currentIdx = idx;
  const p = PRODUCTS[key];
  barName.textContent = prod(key).name;
  bar.classList.add('show-name');
  barPrice.style.opacity = '0';
  setTimeout(() => { barPrice.textContent = p.price; barPrice.style.opacity = '1'; }, 90);
}

function transitionPose(to, dur) {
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

function addToCart(key: string) { appStore.add(key); }
const cartDotCount = basketDot.querySelector('.count');
const syncCart = () => {
  const count = appStore.count();
  cartDotCount.textContent = count ? String(count) : '';
  basketDot.classList.toggle('has-items', count > 0);
  basketWrap.setAttribute('aria-label', basketAria());
};
appStore.subscribe(syncCart);
syncCart();
basketWrap.addEventListener('click', () => go({ name: 'cart' }));
for (const name of ['read', 'stores', 'search'] as const) {
  document.getElementById('nav-' + name)?.addEventListener('click', () => go({ name }));
}
function applyRoute(r) {
  transitioning = false;
  if (r.name === 'browse') goBrowse();
  else if (r.name === 'home') goHero();
}
startRouter(applyRoute);

function flyToBasket(key) {
  if (!productMeshes[key]) return;
  addToCart(key);
  basketAnnounce.textContent = `${prod(key).name} ${t('ann.added')}`;
  barBtn.classList.add('added');
  setTimeout(() => barBtn.classList.remove('added'), 1500);
  basketDot.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.32)', offset: 0.35 },
    { transform: 'scale(0.94)', offset: 0.7 },
    { transform: 'scale(1)' }
  ], { duration: 620, easing: 'ease-out' });
  const wp = new THREE.Vector3();
  let sx, sy;
  {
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

const baseCamPos = new THREE.Vector3(0, 3.1, 42);
const baseLookAt = new THREE.Vector3(0, 2.15, 0);
let prevTime = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;

  if ((view === 'browse' || view === 'hero') && !dragging) {
    colT += scrollVel * dt * 60;
    scrollVel *= Math.exp(-4.2 * dt);
    if (Math.abs(scrollVel) < 0.5) scrollVel = 0;
  }
  if (dragging) colT = Math.max(HERO_COL - COL_STEP * 0.4, Math.min(BROWSE_COL + COL_STEP * 0.4, colT));
  else colT = Math.max(HERO_COL, Math.min(BROWSE_COL, colT));
  colC += (colT - colC) * (1 - Math.exp(-6.5 * dt));
  poseT = Math.max(0, Math.min(1, -colC / COL_STEP));
  if (transitioning && !dragging && Math.abs(colT - colC) < 0.02 * COL_STEP && Math.abs(scrollVel) < 0.5) {
    transitioning = false;
  }
  if (!dragging && !transitioning && !document.documentElement.classList.contains('route-page')) {
    if (view === 'hero' && colT > -COL_STEP * 0.4) go({ name: 'browse' });
    else if (view === 'browse' && colT < -COL_STEP * 0.6) go({ name: 'home' });
  }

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

  currentTruckX += (targetTruckX * poseT - currentTruckX) * (1 - Math.exp(-3.2 * dt));

  const pxPerUnit = PPU * frame.s || 1;

  const inHero = poseT > 0.5 && !transitioning;
  const px = 0;
  const py = inHero ? mouse.y * 0.010 * FRAME_H / pxPerUnit : 0;

  camera.position.copy(baseCamPos);
  const truckUnits = currentTruckX / pxPerUnit;
  const colUnits = Math.max(0, colC) / PPU;
  camera.position.x += truckUnits + colUnits + px;
  camera.position.y += py;
  const lookAt = baseLookAt.clone();
  lookAt.x += truckUnits + colUnits + px;
  camera.lookAt(lookAt);

  const lift = 0; // never lift the cluster off the floor
  const clusterS = 1 - 0.06 * poseT;
  const spread = 1 - 0.32 * poseT;
  const shift = poseT;
  if (clusterGroup) {
    clusterGroup.scale.setScalar(clusterS);
    clusterGroup.position.y = 0;
    clusterGroup.position.x = shift * (0.20 * FRAME_W) / PPU;
  }

  for (const [key, group] of Object.entries(productMeshes)) {
    const cut = productPose(CUT_POSE, key);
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

    const sp = hoverSpring[key];
    if (sp && !transitioning) {
      const lift = 0.03 * FRAME_H * frame.s * sp.val * 0.001;
      group.position.y += lift;
      const spinAngle = 16 * (Math.PI / 180) * sp.val;
      const dir = (mouse.x > 0) ? 1 : -1;
      group.rotation.y += spinAngle * dir;
    }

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

  if (sphereGroup) {
    for (const b of sphereGroup.children) {
      if (b.userData && b.userData.baseX != null) {
        b.position.x = b.userData.baseX + (b.userData.heroX - b.userData.baseX) * poseT;
      }
    }
  }

  if (view === 'hero' && hoverKey && !transitioning) {
    const p = productCalib[hoverKey];
    const anchorH = PRODUCTS[hoverKey].anchorH;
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

  editSection.style.opacity = String(poseT);


  renderer.render(scene, camera);
}

async function onReady() {
  updateScale();
  bootI18n();
  refreshBar();
  editSection.style.transition = 'none'; // copy opacity now tracked per frame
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
  document.body.classList.remove('pre');
  canvas.classList.add('ready');
  editSection.classList.add('active');
  requestAnimationFrame(() => editSection.classList.add('revealed'));
  setTimeout(() => {
    bar.classList.add('show-price');
    bar.classList.add('show-name');
  }, 420);
  applyRoute(currentRoute());
}
}
