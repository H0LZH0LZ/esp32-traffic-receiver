// 3D-Ansicht des Gehäuses auf der Projektseite, nur zum Ansehen.
// Bauen: npx esbuild web/modell/modell.js --bundle --minify --format=esm --outfile=web/modell.js (mit three 0.170)
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as daten from './daten.js';

const feld = document.getElementById('modell3d'), root = document.documentElement;
const dunkel = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;

function geometrie(b64) {
  const roh = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(Float32Array.from(new Int16Array(roh.buffer), x => x / 200), 3));
  return g;
}

function start() {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  feld.prepend(r.domElement);
  const szene = new T.Scene(), kamera = new T.PerspectiveCamera(28, 1, 1, 2000);
  kamera.up.set(0, 0, 1);
  szene.add(new T.HemisphereLight(0xffffff, 0x9a9ea6, 1.9));
  const licht = new T.DirectionalLight(0xffffff, 1.7);
  licht.position.set(-60, -50, 120);
  szene.add(licht);
  const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .65, ...o });
  const huelle = mat(0xffffff), kante = new T.LineBasicMaterial({ color: 0x8d9198 });

  const teil = b64 => {
    const g = toCreasedNormals(geometrie(b64), .55), t = new T.Group();
    t.add(new T.Mesh(g, huelle), new T.LineSegments(new T.EdgesGeometry(g, 38), kante));
    szene.add(t);
    return t;
  };
  teil(daten.gehaeuse);
  const deckel = teil(daten.deckel);

  // Antenne: ihre z-Achse zeigt nach hinten. Mutter und Buchse aus Messing, der Rest schwarz
  const antenne = new T.Group();
  {
    const p = geometrie(daten.antenne).attributes.position, teile = [[], []];
    for (let i = 0; i < p.count; i += 3) {
      const z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3, k = z < 8.01 && Math.abs(p.getY(i)) < 6 ? 0 : 1;
      for (let j = 0; j < 3; j++) teile[k].push(p.getX(i + j), p.getY(i + j), p.getZ(i + j));
    }
    const lage = new T.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 21.98, 0, -1, 0, 7, 0, 0, 0, 1);
    teile.forEach((v, k) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
      g.applyMatrix4(lage);
      antenne.add(new T.Mesh(toCreasedNormals(g, .5), k ? mat(0x5a5e66) : mat(0xc9a64b, { metalness: .35, roughness: .4 })));
    });
    szene.add(antenne);
  }

  // Board vereinfacht, Maße aus dem KiCad-Projekt von Seeed (V1.1)
  const board = new T.Group();
  board.position.set(0, -19.48, 4.2);
  szene.add(board);
  const dazu = (g, m, x, y, z, liegt) => { const t = new T.Mesh(g, m); t.position.set(x, y, z); if (liegt) t.rotation.x = Math.PI / 2; board.add(t); };
  const box = (w, d, h, m, x, y, z, rad = .15) => dazu(new RoundedBoxGeometry(w, d, h, 3, rad), m, x, y, z + h / 2);
  const metall = mat(0xc9cdd1, { metalness: .4, roughness: .4 }), gold = mat(0xd9a066, { metalness: .3, roughness: .4 });
  box(17.78, 20.96, 1.21, mat(0x1d2024), 0, 10.48, 0, .5);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) dazu(new T.CylinderGeometry(.85, .85, .06, 20), gold, s * 7.7, 2.9 + i * 2.54, 1.24, true);
  box(12.4, 11.5, 2, metall, 0, 11.6, 1.21, .3);
  box(8.94, 7.35, 3.2, metall, 0, 1.35, 1.21, 1.2);
  for (const [w, h, c, y] of [[8.3, 2.5, 0x15171a, -2.33], [6.4, .7, 0x3f4247, -2.36]]) {
    const s = new T.Shape(), q = h / 2, x = w / 2 - q;
    s.absarc(x, 0, q, -Math.PI / 2, Math.PI / 2); s.absarc(-x, 0, q, Math.PI / 2, Math.PI * 1.5);
    dazu(new T.ShapeGeometry(s, 16), mat(c, { roughness: 1 }), 0, y, 2.81, true);
  }
  for (const s of [-1, 1]) {
    box(3, 2.6, 1.1, metall, s * 4.24, 19.55, 1.21);
    dazu(new T.CylinderGeometry(.95, .95, .6, 24), mat(0x26282b), s * 4.24, 19.55, 2.55, true);
    box(.6, 1.1, .5, mat(s < 0 ? 0xffcf4d : 0xff6a55), s * 5.84, 1.4, 1.21, .05);
  }
  box(2.6, 2.6, .6, mat(0xe8e6df), 0, 19.47, 1.21, .1);
  dazu(new T.CylinderGeometry(1, 1, .7, 24), gold, 0, 19.47, 2.1, true);

  const steuerung = new OrbitControls(kamera, r.domElement);
  Object.assign(steuerung, { enablePan: false, minDistance: 60, maxDistance: 700 });
  r.domElement.style.touchAction = 'pan-y';   // senkrecht wischen scrollt weiter die Seite
  let auf = 0, offen = false, bestellt = 0;
  const malen = () => { bestellt = 0; r.render(szene, kamera); };
  const neu = () => { bestellt ||= requestAnimationFrame(malen); };
  steuerung.addEventListener('change', neu);
  const ausrichten = () => {
    const a = antenne.visible, ziel = a ? [0, 8, 70] : [0, 0, 8 + (deckel.position.z - 12) * .55];
    steuerung.target.set(...ziel);
    kamera.position.set(-1.05, -1.35, 1.25).normalize().multiplyScalar(a ? 390 : 165).add(steuerung.target);
    steuerung.update(); neu();
  };
  const farbe = () => { huelle.color.set(dunkel() ? 0xf1f1ee : 0x3d4047); kante.color.set(dunkel() ? 0x8d9198 : 0x7d8189); neu(); };
  const groesse = () => {
    const w = feld.clientWidth, h = Math.round(Math.min(460, Math.max(300, w * .7)));
    r.setSize(w, h); kamera.aspect = w / h; kamera.updateProjectionMatrix(); neu();
  };
  const heben = () => {
    const ziel = offen ? 1 : 0, sofort = matchMedia('(prefers-reduced-motion:reduce)').matches;
    auf = sofort ? ziel : auf + Math.sign(ziel - auf) * Math.min(.06, Math.abs(ziel - auf));
    const hoch = 24 * auf * auf * (3 - 2 * auf), plus = (hoch - (deckel.position.z - 12)) * .55;
    deckel.position.z = 12 + hoch;
    if (!antenne.visible) { steuerung.target.z += plus; kamera.position.z += plus; }   // Deckel im Bild halten
    steuerung.update(); neu();
    if (auf !== ziel) requestAnimationFrame(heben);
  };
  const knopf = (id, tun) => { const k = document.getElementById(id); k.onclick = () => k.setAttribute('aria-pressed', String(tun())); };
  knopf('m3deckel', () => { offen = !offen; heben(); return offen; });
  knopf('m3antenne', () => { antenne.visible = !antenne.visible; ausrichten(); return antenne.visible; });
  document.getElementById('m3reset').onclick = ausrichten;
  antenne.visible = false;
  deckel.position.z = 12;
  groesse(); farbe(); ausrichten();
  new ResizeObserver(groesse).observe(feld);
  new MutationObserver(farbe).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', farbe);
  feld.dataset.bereit = '1';
}

// Erst laden, wenn der Abschnitt in Sicht kommt
new IntersectionObserver((e, o) => {
  if (!e.some(x => x.isIntersecting)) return;
  o.disconnect();
  try { start(); } catch (x) { feld.classList.add('fehlt'); }
}, { rootMargin: '300px' }).observe(feld);
