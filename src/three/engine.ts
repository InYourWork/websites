import * as THREE from "three";
import {
  ASSET,
  SHEET_W,
  SHEET_H,
  cellRect,
  PRINTS,
  PW,
  PH,
  PY,
  R,
  RIN,
  H,
  STEP,
  RM,
  isSmall,
} from "../data/gallery";

export interface EngineState {
  mode?: string;
  focusedGi?: number | null;
  started?: boolean;
}
export interface EngineCallbacks {
  onState: (s: EngineState) => void;
}
interface Group {
  g: THREE.Group;
  pi: number;
  wall: "outer" | "inner";
  angle: number;
  glow: THREE.Mesh;
  shadow: THREE.Mesh;
  frame: THREE.Mesh;
  print: THREE.Mesh;
  label: THREE.Mesh;
}
interface Pose {
  r: number;
  yaw: number;
  y: number;
  pitch: number;
  th?: number;
  _mode?: string;
  _focused?: { gi: number; th: number } | null;
}

function vGrad(stops: [number, string][]): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const g = c.getContext("2d")!;
  const lin = g.createLinearGradient(0, 0, 0, 256);
  stops.forEach((s) => lin.addColorStop(s[0], s[1]));
  g.fillStyle = lin;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function floorTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d")!;
  const inner = (512 * RIN) / R;
  const rad = g.createRadialGradient(512, 512, inner, 512, 512, 512);
  rad.addColorStop(0, "#16141A");
  rad.addColorStop(0.55, "#1F1D24");
  rad.addColorStop(1, "#18161C");
  g.fillStyle = rad;
  g.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function glowTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.save();
  g.translate(128, 186);
  g.scale(1, 1.3);
  const rad = g.createRadialGradient(0, 0, 0, 0, 0, 128);
  rad.addColorStop(0, "rgba(255,196,120,.95)");
  rad.addColorStop(0.32, "rgba(255,196,120,.59)");
  rad.addColorStop(0.66, "rgba(255,196,120,.19)");
  rad.addColorStop(1, "rgba(255,196,120,0)");
  g.fillStyle = rad;
  g.beginPath();
  g.arc(0, 0, 128, 0, 7);
  g.fill();
  g.restore();
  const img = g.getImageData(0, 0, 256, 512);
  const d = img.data;
  for (let y = 0; y < 512; y++) {
    let k = 1;
    if (y > 0.4 * 512 && y <= 0.7 * 512) {
      const t = (y - 0.4 * 512) / (0.3 * 512);
      k = 1 - 0.84 * Math.min(1, t);
    } else if (y > 0.7 * 512) {
      const t = (y - 0.7 * 512) / (0.2 * 512);
      k = Math.max(0, 0.16 * (1 - Math.min(1, t)));
    }
    for (let x = 0; x < 256; x++) d[(y * 256 + x) * 4 + 3] *= k;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function shadowTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const rad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rad.addColorStop(0, "rgba(0,0,0,.5)");
  rad.addColorStop(0.25, "rgba(0,0,0,.5)");
  rad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const easeQout = (t: number) => 1 - Math.pow(1 - t, 4);
const easeQuad = (t: number) => 1 - (1 - t) * (1 - t);
const easeCub = (t: number) => 1 - Math.pow(1 - t, 3);
const easeExpo = (t: number) => 1 - Math.pow(2, -10 * t);
const lerpC = (a: number, b: number, e: number) => a + (b - a) * e;

// Framework-agnostic three.js engine for the ring-corridor gallery. / 框架无关的 WebGL 弧形画廊引擎。
export class GalleryEngine {
  prints = PRINTS;
  private canvas: HTMLCanvasElement;
  private cb: EngineCallbacks;
  groups: Group[] = [];
  private pickPlanes: THREE.Mesh[] = [];
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private artTex!: THREE.Texture;
  private maxAniso = 1;
  private glowMap!: THREE.Texture;
  private shadowMap!: THREE.Texture;
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2();

  artReady = false;
  fontsReady = false;
  started = false;
  introDone = false;
  th = 0;
  target = 0;
  mode: "walk" | "focus" = "walk";
  focused: { gi: number; th: number } | null = null;
  private glide: { from: Pose; to: Pose; t0: number; dur: number } | null =
    null;
  private intro: { active: boolean; cur: () => Pose } = {
    active: false,
    cur: () => this.curPose(),
  };
  private last = 0;
  private startTimer: number | undefined;
  // smoothness controls / 流畅度控制
  private dprCap = 1.75; // ceiling on device-pixel-ratio (fill-rate governor)
  private dprCur = 1.75; // live DPR the renderer is running at
  private fpsEMA = 60; // smoothed frames-per-second estimate
  private lastAdapt = 0; // last time we adjusted quality
  private wp!: Pose; // cached walk pose (walkPose only depends on isSmall)
  private _gp: Pose = { r: 0, yaw: 0, y: 0, pitch: 0 }; // scratch pose for the glide branch

  constructor(canvas: HTMLCanvasElement, cb: EngineCallbacks) {
    this.canvas = canvas;
    this.cb = cb;
  }

  init(): void {
    const renderer = (this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance",
    }));
    this.dprCap = isSmall() ? 1.5 : 1.75;
    this.dprCur = Math.min(devicePixelRatio, this.dprCap);
    this.wp = this.walkPose();
    renderer.setPixelRatio(this.dprCur);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color(0x26232c);
    scene.fog = new THREE.Fog(0x26232c, 10, 46);
    const camera = (this.camera = new THREE.PerspectiveCamera(
      56,
      1,
      0.05,
      100,
    ));
    scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55));
    scene.add(new THREE.AmbientLight(0xfff6e6, 0.55));

    this.maxAniso = renderer.capabilities.getMaxAnisotropy();
    this.artTex = new THREE.TextureLoader().load(
      ASSET,
      (t) => {
        (t as THREE.Texture).colorSpace = THREE.SRGBColorSpace;
        (t as THREE.Texture).anisotropy = this.maxAniso;
        this.onArtReady();
      },
      undefined,
      () => this.onArtReady(),
    );

    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({
        map: vGrad([
          [0, "#1C1A21"],
          [0.2, "#2A2730"],
          [0.6, "#2A2730"],
          [0.86, "#25222B"],
          [1, "#18161C"],
        ]),
        side: THREE.BackSide,
        fog: true,
      }),
    );
    outerWall.position.y = H / 2;
    scene.add(outerWall);
    const innerPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({
        map: vGrad([
          [0, "#1E1C23"],
          [0.3, "#2E2B35"],
          [0.8, "#2A2730"],
          [1, "#1A181F"],
        ]),
        side: THREE.FrontSide,
        fog: true,
      }),
    );
    innerPillar.position.y = H / 2;
    scene.add(innerPillar);
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ map: floorTex(), fog: true }),
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);
    const ceil = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({
        color: 0x211e26,
        side: THREE.BackSide,
        fog: true,
      }),
    );
    ceil.rotation.x = -Math.PI / 2;
    ceil.position.y = H;
    scene.add(ceil);

    this.glowMap = glowTex();
    this.shadowMap = shadowTex();

    for (let s = 0; s < 36; s++)
      this.buildGroup(s * STEP, 17.98, "outer", s % this.prints.length);
    for (let k = 0; k < 24; k++)
      this.buildGroup(
        (k + 0.5) * ((2 * Math.PI) / 24),
        12.22,
        "inner",
        (k + 4) % 9,
      );

    this.th = this.D();
    this.target = this.D();
    // Reveal after artwork loading, with a timeout; refresh labels when fonts arrive.
    // 贴图加载后显示场景并设超时兜底，字体就绪后刷新标签。
    this.startTimer = window.setTimeout(() => {
      this.artReady = true;
      this.tryStart();
    }, 2000);
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(() => {
        this.fontsReady = true;
        this.rebuildLabels();
      });
    else this.fontsReady = true;

    this.last = this.nowT();
    this.loop();
  }

  private cloneArt(i: number): THREE.Texture {
    const t = this.artTex.clone() as THREE.Texture;
    t.needsUpdate = true;
    const r = cellRect(i);
    t.repeat.set(r.w / SHEET_W, r.h / SHEET_H);
    t.offset.set(r.x / SHEET_W, 1 - (r.y + r.h) / SHEET_H);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = this.maxAniso;
    return t;
  }
  private bendGlow(geo: THREE.BufferGeometry, rr: number, sign: number): void {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k);
      const xx = Math.min(Math.abs(x), rr - 0.001);
      pos.setZ(k, pos.getZ(k) + sign * (rr - Math.sqrt(rr * rr - xx * xx)));
    }
    pos.needsUpdate = true;
  }
  private makeLabelCanvas(p: (typeof PRINTS)[number]): HTMLCanvasElement {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 260;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, 640, 260);
    g.fillStyle = "#F2ECE2";
    g.font = "500 58px Newsreader, Georgia, serif";
    g.fillText(p.a, 30, 82);
    g.font = "italic 400 54px Newsreader, Georgia, serif";
    g.fillText(p.t, 30, 150);
    g.globalAlpha = 0.7;
    g.font = '400 30px "DM Mono", monospace';
    g.fillText(p.y + " · PRINT", 30, 215);
    return c;
  }
  private buildGroup(
    angle: number,
    radius: number,
    wall: "outer" | "inner",
    pi: number,
  ): void {
    const g = new THREE.Group();
    const nx = Math.cos(angle),
      nz = Math.sin(angle);
    g.position.set(radius * nx, 0, radius * nz);
    if (wall === "outer") g.lookAt(0, 0, 0);
    else g.lookAt(2 * radius * nx, 0, 2 * radius * nz);
    const gw = 1.75 * PW,
      gh = 1.6 * PH;
    const gGeo = new THREE.PlaneGeometry(gw, gh, 32, 1);
    const rr = wall === "outer" ? 17.98 : 12.22;
    const sign = wall === "outer" ? 1 : -1;
    this.bendGlow(gGeo, rr, sign);
    const glow = new THREE.Mesh(
      gGeo,
      new THREE.MeshBasicMaterial({
        map: this.glowMap,
        transparent: true,
        depthWrite: false,
        fog: true,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.position.set(0, PY + 0.276 * PH, 0.005);
    g.add(glow);
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH),
      new THREE.MeshBasicMaterial({
        map: this.shadowMap,
        transparent: true,
        depthWrite: false,
        fog: true,
      }),
    );
    sh.position.set(0.05, PY - 0.06, 0.01);
    g.add(sh);
    const fr = new THREE.Mesh(
      new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06),
      new THREE.MeshBasicMaterial({ color: 0xb8893e, fog: true }),
    );
    fr.position.set(0, PY, 0.045);
    g.add(fr);
    const pm = new THREE.Mesh(
      new THREE.PlaneGeometry(PW, PH),
      new THREE.MeshBasicMaterial({ map: this.cloneArt(pi), fog: true }),
    );
    pm.position.set(0, PY, 0.077);
    g.add(pm);
    pm.userData.gIndex = this.groups.length;
    this.pickPlanes.push(pm);
    const lw = 0.92,
      lh = (0.92 * 260) / 640;
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(lw, lh),
      new THREE.MeshBasicMaterial({
        map: this.cloneArt(0),
        transparent: true,
        depthWrite: false,
        fog: true,
      }),
    );
    label.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
    g.add(label);
    this.scene.add(g);
    this.groups.push({
      g,
      pi,
      wall,
      angle,
      glow,
      shadow: sh,
      frame: fr,
      print: pm,
      label,
    });
  }
  private rebuildLabels(): void {
    this.groups.forEach((gr) => {
      const c = this.makeLabelCanvas(this.prints[gr.pi]);
      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace;
      const mat = gr.label.material as THREE.MeshBasicMaterial;
      const old = mat.map;
      if (old && old.dispose) old.dispose();
      mat.map = tx;
      mat.needsUpdate = true;
    });
  }

  walkPose(): Pose {
    return isSmall()
      ? { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
      : { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
  }
  focusPose(wall: "outer" | "inner", tth: number): Pose {
    if (wall === "outer")
      return Object.assign(
        isSmall()
          ? { r: R - 5.2, yaw: Math.PI / 2, y: PY - 1.05, pitch: 0 }
          : { r: R - 4.26, yaw: Math.PI / 2, y: PY - 0.52, pitch: 0 },
        { th: tth },
      );
    return Object.assign(
      isSmall()
        ? { r: RIN + 5.2, yaw: -Math.PI / 2, y: PY - 1.05, pitch: 0 }
        : { r: RIN + 4.26, yaw: -Math.PI / 2, y: PY - 0.52, pitch: 0 },
      { th: tth },
    );
  }
  D(): number {
    return isSmall() ? 0.14 + 0.9 * STEP : 0.14;
  }
  private poseToCam(p: Pose): void {
    const ct = Math.cos(p.th || 0),
      st = Math.sin(p.th || 0);
    const px = p.r * ct,
      pz = p.r * st,
      py = p.y;
    const tx = Math.sin(p.th || 0),
      tz = -Math.cos(p.th || 0);
    const nx = ct,
      nz = st;
    const dirx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx,
      dirz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
    this.camera.position.set(px, py, pz);
    this.camera.lookAt(px + dirx, py + (p.pitch || 0), pz + dirz);
  }
  curPose(): Pose {
    const w = this.walkPose();
    if (this.mode === "focus" && this.focused)
      return this.focusPose(this.groups[this.focused.gi].wall, this.focused.th);
    return Object.assign({}, w, { th: this.th });
  }
  private startGlide(to: Pose, dur: number): void {
    this.glide = { from: this.curPose(), to, t0: this.nowT(), dur };
  }
  nearestTh(angle: number): number {
    let a = angle;
    while (a - this.th > Math.PI) a -= 2 * Math.PI;
    while (a - this.th < -Math.PI) a += 2 * Math.PI;
    return a;
  }
  nowT(): number {
    return performance.now() / 1000;
  }

  private loop(): void {
    requestAnimationFrame(() => this.loop());
    const t = this.nowT();
    const rawDt = Math.max(t - this.last, 1e-4);
    const dt = Math.min(rawDt, 0.05);
    this.last = t;
    // Estimate FPS independently of step clamping. / 独立于步长限制估算帧率。
    this.fpsEMA += (1 / rawDt - this.fpsEMA) * 0.1;
    if (this.intro.active) this.poseToCam(this.intro.cur());
    else if (this.glide) {
      const p = (t - this.glide.t0) / this.glide.dur;
      const to = this.glide.to;
      if (p >= 1) {
        this.th = to.th || this.th;
        this.poseToCam(to);
        this.glide = null;
        if (to._mode)
          this.setMode(to._mode as "walk" | "focus", to._focused || null);
        if (this.mode === "walk") this.target = this.th;
      } else {
        const w = this._gp;
        w.th = lerpC(this.glide.from.th || 0, to.th || 0, easeQout(p));
        w.yaw = lerpC(this.glide.from.yaw, to.yaw, easeQuad(p));
        w.r = lerpC(this.glide.from.r, to.r, easeCub(p));
        w.y = lerpC(this.glide.from.y, to.y, easeCub(p));
        w.pitch = lerpC(this.glide.from.pitch || 0, to.pitch || 0, easeCub(p));
        this.poseToCam(w);
      }
    } else {
      if (this.mode === "walk") {
        this.th +=
          (this.target - this.th) * (RM ? 1 : 1 - Math.exp(-dt / 0.36));
        this.wp.th = this.th;
        this.poseToCam(this.wp);
      } else if (this.focused)
        this.poseToCam(
          this.focusPose(this.groups[this.focused.gi].wall, this.focused.th),
        );
    }
    this.adaptQuality(t);
    this.renderer.render(this.scene, this.camera);
  }

  // Adjust DPR in bounded steps with a cooldown; respect reduced motion.
  // 以有限步长和冷却时间调整像素比，遵循减少动态效果偏好。
  private adaptQuality(t: number): void {
    if (RM || t - this.lastAdapt < 0.5) return;
    let next = this.dprCur;
    if (this.fpsEMA < 48) next = Math.max(1.0, this.dprCur - 0.25);
    else if (this.fpsEMA > 57) next = Math.min(this.dprCap, this.dprCur + 0.25);
    if (Math.abs(next - this.dprCur) < 0.01) return;
    this.dprCur = next;
    this.lastAdapt = t;
    this.renderer.setPixelRatio(next);
    this.renderer.setSize(innerWidth, innerHeight, false);
  }

  private setMode(
    mode: "walk" | "focus",
    focused: { gi: number; th: number } | null,
  ): void {
    this.mode = mode;
    this.focused = focused;
    this.cb.onState({ mode, focusedGi: focused ? focused.gi : null });
  }

  nudge(delta: number): void {
    this.target -= delta * 0.0016;
  }
  setTarget(v: number): void {
    this.target = v;
  }
  private onArtReady(): void {
    this.artReady = true;
    this.tryStart();
  }

  tryStart(): void {
    if (this.started || !this.artReady) return;
    this.started = true;
    this.introDone = true;
    if (this.startTimer) clearTimeout(this.startTimer);
    this.canvas.style.opacity = "1";
    const veil = document.getElementById("veil");
    if (veil) {
      veil.style.transition = RM ? "none" : "opacity .9s ease-out";
      veil.style.opacity = "0";
      setTimeout(
        () => {
          veil.style.display = "none";
        },
        RM ? 0 : 950,
      );
    }
    const w = this.walkPose();
    const from = Object.assign({}, w, { th: this.D() + 0.16, r: w.r - 0.35 });
    const to = Object.assign({}, w, { th: this.D() });
    this.target = this.th = this.D();
    if (!RM) {
      this.intro.active = true;
      const t0 = this.nowT();
      this.intro.cur = () => {
        const e = easeExpo(Math.min(1, (this.nowT() - t0) / 1.4));
        const c = Object.assign({}, from) as Pose;
        c.th = lerpC(from.th || 0, to.th || 0, e);
        c.r = lerpC(from.r, to.r, e);
        return c;
      };
      setTimeout(() => {
        this.intro.active = false;
      }, 1450);
    } else this.poseToCam(to);
    this.cb.onState({ mode: this.mode, focusedGi: null, started: true });
  }

  focusOn(gi: number): void {
    const g = this.groups[gi];
    const tth = this.nearestTh(g.angle);
    const to = this.focusPose(g.wall, tth);
    to._mode = "focus";
    to._focused = { gi, th: tth };
    this.focused = { gi, th: tth };
    if (RM) {
      this.th = tth;
      this.setMode("focus", { gi, th: tth });
      this.glide = null;
    } else this.startGlide(to, 0.95);
  }
  stepBack(): void {
    if (this.mode !== "focus") return;
    const w = this.walkPose();
    const base = this.th + this.D();
    w.th = base;
    const to = Object.assign({}, w, { _mode: "walk", _focused: null });
    if (RM) {
      this.target = base;
      this.th = base;
      this.setMode("walk", null);
      this.glide = null;
    } else this.startGlide(to, 0.95);
    this.focused = null;
  }
  snap(d: number): void {
    if (this.mode === "focus") {
      this.stepBack();
      return;
    }
    const DD = this.D();
    this.target = (Math.round((this.target - DD) / STEP) - d) * STEP + DD;
  }

  pickAt(x: number, y: number): number | null {
    if (!this.introDone) return null;
    this.ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hit = this.ray.intersectObjects(this.pickPlanes, false);
    return hit.length ? (hit[0].object.userData.gIndex as number) : null;
  }
  projectRect(gi: number): {
    left: number;
    top: number;
    width: number;
    height: number;
  } {
    const p = this.groups[gi].print;
    const v = new THREE.Vector3();
    const cs: [number, number][] = [
      [-PW / 2, -PH / 2],
      [PW / 2, -PH / 2],
      [PW / 2, PH / 2],
      [-PW / 2, PH / 2],
    ];
    let mnx = 1e9,
      mny = 1e9,
      mxx = -1e9,
      mxy = -1e9;
    cs.forEach((c) => {
      v.set(c[0], c[1], 0);
      p.localToWorld(v);
      v.project(this.camera);
      const X = (v.x * 0.5 + 0.5) * innerWidth,
        Y = (-v.y * 0.5 + 0.5) * innerHeight;
      mnx = Math.min(mnx, X);
      mxx = Math.max(mxx, X);
      mny = Math.min(mny, Y);
      mxy = Math.max(mxy, Y);
    });
    return { left: mnx, top: mny, width: mxx - mnx, height: mxy - mny };
  }
  findOuterCopyFor(pi: number): number {
    let best = 0,
      bd = 9;
    this.groups.forEach((g, ix) => {
      if (g.pi === pi && g.wall === "outer") {
        const d = Math.abs(this.nearestTh(g.angle) - this.th);
        if (d < bd) {
          bd = d;
          best = ix;
        }
      }
    });
    return best;
  }

  resize(w: number, h: number): void {
    this.wp = this.walkPose(); // refresh cached pose on breakpoint change
    this.dprCap = isSmall() ? 1.5 : 1.75; // update the quality ceiling for the new viewport
    if (this.dprCur > this.dprCap) {
      this.dprCur = this.dprCap;
      this.renderer.setPixelRatio(this.dprCur);
    }
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w >= h ? 56 : 70;
    this.camera.updateProjectionMatrix();
  }
  dispose(): void {
    if (this.startTimer) clearTimeout(this.startTimer);
    this.groups.forEach((gr) => {
      gr.g.traverse((o) => {
        const m = (o as THREE.Mesh).material as
          | THREE.MeshBasicMaterial
          | undefined;
        if (m) {
          if (m.map && m.map.dispose) m.map.dispose();
          m.dispose();
        }
        const geo = (o as THREE.Mesh).geometry;
        if (geo) geo.dispose();
      });
    });
    if (this.renderer) this.renderer.dispose();
  }
}
