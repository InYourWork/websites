// Standalone product viewer for the React detail page. It intentionally does NOT
// touch the imperative home hero (src/three/HeroScene.ts): it spins up its own
// tiny three.js renderer that mirrors the hero's look (same RoomEnvironment IBL,
// light rig, tone mapping and framing) so the product renders identically to the
// home scene while the home canvas stays mounted-and-hidden. Models come from the
// inlined base64 GLBs (MODEL_URLS) and are cached module-wide so re-entering the
// page never refetches. Callers create once and call setProduct(key) on change.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODEL_URLS } from './models';

// Parsed GLB root scenes, keyed by product id. Shared across viewer instances.
const modelCache: Record<string, THREE.Group> = {};

export interface ProductViewer {
  setProduct(key: string): void;
  dispose(): void;
}

export function createProductViewer(canvas: HTMLCanvasElement): ProductViewer {
  let disposed = false;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  // environmentIntensity landed after r0.160; harmless where unsupported.
  (scene as unknown as { environmentIntensity: number }).environmentIntensity = 0.3;
  scene.add(new THREE.AmbientLight(0xfff0e0, 0.35));
  const k1 = new THREE.DirectionalLight(0xfff3e6, 1.4); k1.position.set(2, 3, 4); scene.add(k1);
  const k2 = new THREE.DirectionalLight(0xffffff, 0.45); k2.position.set(-2, 1, 1); scene.add(k2);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  let wrap: THREE.Group | null = null;
  let curKey = '';
  let spin = 0;
  let dragging = false;
  let prevX = 0;
  let raf = 0;

  function resize() {
    const w = canvas.clientWidth || 480;
    const h = canvas.clientHeight || 480;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  // Reed sticks for the diffuser, ported from the hero so the detail page matches.
  // Two-part per reed (vertical insert to the bottom + outward-fanning top) sharing a
  // mouth pivot. Projections use the model's own body height/radius in place of the
  // hero's calibration. Marked userData.isReed so framing ignores them.
  function buildReeds(obj: THREE.Object3D, bodyH: number, bodyR: number) {
    const N = 9;
    const mouthY = bodyH * 0.82;
    const bottomY = bodyH * 0.12;
    const depth = mouthY - bottomY;
    const aboveLen = bodyH * 0.5;
    const mouthR = bodyR * 0.22;
    const lowGeo = new THREE.CylinderGeometry(0.022, 0.03, depth, 8); lowGeo.translate(0, -depth / 2, 0);
    const upGeo = new THREE.CylinderGeometry(0.022, 0.03, aboveLen, 8); upGeo.translate(0, aboveLen / 2, 0);
    const rMat = new THREE.MeshStandardMaterial({ color: 0xc9a673, roughness: 0.7 });
    for (let i = 0; i < N; i++) {
      const az = (i / N) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);
      const hr = mouthR * (0.3 + (i % 3) * 0.3);
      const pivot = new THREE.Group();
      pivot.userData.isReed = true;
      pivot.position.set(Math.cos(az) * hr, mouthY, Math.sin(az) * hr);
      pivot.rotation.y = az;
      pivot.add(new THREE.Mesh(lowGeo, rMat));
      const up = new THREE.Mesh(upGeo, rMat);
      up.rotation.z = 0.22 + (i % 3) * 0.07;
      pivot.add(up);
      obj.add(pivot);
    }
  }

  // Bounding box over real meshes only, skipping reed sticks (userData.isReed) so
  // the fan never shifts the bottle's framing centre. Mirrors the hero's bottleBox.
  function bodyBox(root: THREE.Object3D) {
    root.updateWorldMatrix(true, true);
    const box = new THREE.Box3();
    const walk = (o: THREE.Object3D) => {
      if (o !== root && o.userData && o.userData.isReed) return;
      const m = o as THREE.Mesh;
      if (m.isMesh && m.geometry) {
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox!.clone().applyMatrix4(o.matrixWorld);
        box.union(b);
      }
      for (const c of o.children) walk(c);
    };
    walk(root);
    return box;
  }

  // Centre the model on the world origin (spin axis through its own centre) and
  // pull the camera back to fit it, matching the hero's detail framing.
  function mount(obj: THREE.Object3D, key: string) {
    obj.traverse((c) => {
      c.visible = true;
      const m = c as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = false; m.receiveShadow = false;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat && 'envMapIntensity' in mat) mat.envMapIntensity = key === 'votive' ? 1.6 : 0.95 * 0.3;
      }
    });
    // For the reed diffuser, seat the bottle base on y=0 and add the fanned reeds
    // before framing, so the viewer matches the home hero exactly.
    if (key === 'reed') {
      const bb = bodyBox(obj);
      const bSize = bb.getSize(new THREE.Vector3());
      obj.position.y -= bb.min.y; // base to origin
      obj.updateWorldMatrix(true, true);
      buildReeds(obj, bSize.y, Math.max(bSize.x, bSize.z) / 2);
    }
    const box = bodyBox(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    obj.position.sub(center);
    const g = new THREE.Group();
    g.add(obj);
    const dist = (maxDim * 0.62) / Math.tan((Math.PI * camera.fov) / 360);
    camera.position.set(0, 0, dist + maxDim * 0.5);
    camera.lookAt(0, 0, 0);
    spin = 0;
    return g;
  }

  function setProduct(key: string) {
    if (disposed || key === curKey) return;
    curKey = key;
    if (wrap) { scene.remove(wrap); wrap = null; }
    const url = MODEL_URLS[key as keyof typeof MODEL_URLS];
    if (!url) return; // no GLB (e.g. pillar) -> caller shows the photo instead
    if (modelCache[key]) { wrap = mount(modelCache[key].clone(true), key); scene.add(wrap); return; }
    loader.load(
      url,
      (gltf) => {
        if (disposed) return;
        modelCache[key] = gltf.scene;
        // Only attach if the user is still on this product.
        if (curKey === key && !wrap) { wrap = mount(gltf.scene.clone(true), key); scene.add(wrap); }
      },
      undefined,
      () => { /* load failure -> photo fallback handles it */ }
    );
  }

  function loop() {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    if (wrap) {
      if (!dragging) spin += 0.008;
      wrap.rotation.y = spin;
      renderer.render(scene, camera);
    }
  }

  const onDown = (e: PointerEvent) => { dragging = true; prevX = e.clientX; };
  const onUp = () => { dragging = false; };
  const onMove = (e: PointerEvent) => { if (dragging) { spin += (e.clientX - prevX) * 0.012; prevX = e.clientX; } };
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointermove', onMove);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  loop();

  return {
    setProduct,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      if (wrap) { scene.remove(wrap); wrap = null; }
      pmrem.dispose();
      envMap.dispose();
      renderer.dispose();
    },
  };
}
