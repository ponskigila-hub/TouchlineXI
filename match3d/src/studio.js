// The photo studio: draws one player at a time on a transparent background, for the poster at the top of the page and for the player overview.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { paintKit } from "./kit.js";
import { lookOf, keeperKit, clubKit } from "./looks.js";
import { bodyKit } from "./game.js";

const cycle = (v) => 0.8 + 0.52 * v - 0.0156 * v * v; // same stride length as the match engine
export class Studio {
  async start() {
    const R = (this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; this.el = R.domElement;
    const s = (this.scene = new THREE.Scene()); s.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.5; s.add(new THREE.HemisphereLight("#eaf2ff", "#8a8f96", 0.9));
    const key = (this.key = new THREE.DirectionalLight("#fff4e2", 3.1)), rim = (this.rim = new THREE.DirectionalLight("#dfeaff", 2.2)); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 2.2, bottom: -1 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; s.add(key, key.target, rim, rim.target);
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.3 })); this.floor.rotation.x = -Math.PI / 2; this.floor.receiveShadow = true; s.add(this.floor); this.cam = new THREE.PerspectiveCamera(20, 1, 0.1, 40); this.kit = await bodyKit(R); return this;
  }
  /** p: a player from the database, num: his shirt number, kit: the club colours (his own club by default) */
  dress(p, num, kit) {
    if (this.m) { this.scene.remove(this.m.root); this.m.dispose(); } const gk = p.pos === "GK", c = kit || clubKit(p.club), k = gk ? keeperKit(c, c, 0) : c, look = lookOf(p, gk, k);
    this.m = this.kit.createPlayer(look, paintKit({ ...k, boots: look.boots, boots2: look.boots2 }, p.name, num, this.kit.clothAO)); this.scene.add(this.m.root); this.x = 0; this.v = 0; this.ph = 0.1; this.hands = gk; this.h = (p.h || 181) / 100; for (let i = 0; i < 20; i++) this.step(0.05, 0);
  }
  step(dt, speed) { this.v += (speed - this.v) * Math.min(1, dt * 5); this.x += this.v * dt; this.ph = (this.ph + (this.v * dt) / cycle(this.v)) % 1; const m = this.m; m.root.position.set(this.x, 0, 0); m.root.rotation.y = Math.PI / 2; m.update({ x: this.x, z: 0, yaw: Math.PI / 2, phase: this.ph, speed: this.v, moveYaw: 0, look: this.look || 0, dt }); }
  /** freeze him at one point of the stride (0-1) */
  pose(speed, phase) { this.m.root.position.set((this.x = 0), 0, 0); this.m.v = speed; for (let i = 0; i < 40; i++) this.m.update({ phase, speed, moveYaw: 0, look: this.look || 0, dt: 0.05 }); }
  /** turn: camera angle in radians, 0 = straight from the front */
  draw(w, h, turn, { fov = 20, y = 0.93, fill = 1.22, sun = 5 } = {}) {
    const R = this.r, a = turn, H = Math.max(this.h, 1.8) * fill, d = H / 2 / Math.tan((fov * Math.PI) / 360), c = this.cam; if (this.el.width !== w || this.el.height !== h) R.setSize(w, h, false); c.fov = fov; c.aspect = w / h; c.updateProjectionMatrix();
    c.position.set(this.x + Math.cos(a) * d, y + 0.12, Math.sin(a) * d); c.lookAt(this.x, y, 0); this.floor.position.set(this.x, 0.002, 0); for (const [l, da, ly, r] of [[this.key, 0.7, sun, sun > 9 ? 2.4 : 4], [this.rim, Math.PI + 0.5, 3, 4]]) { l.position.set(this.x + Math.cos(a + da) * r, ly, Math.sin(a + da) * r); l.target.position.set(this.x, 0.9, 0); } R.render(this.scene, c);
  }
}
let S = null; /** one studio for the whole page */
export const studio = () => (S ||= new Studio().start().catch((e) => { S = null; throw e; }));
