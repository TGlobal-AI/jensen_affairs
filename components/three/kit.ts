import * as THREE from "three";

/**
 * Hand-built toon 3D kit: one fictional mascot and a handful of props,
 * all made from primitives with inked outlines. No model files.
 */

export type Mood = "idle" | "smug" | "panic";
export type Variant = "hero" | "mascot" | "phone" | "heart" | "ring" | "plant" | "cat";
/** A kurti for the mascot: body, border trim and flower print colours. null = the leather jacket. */
export type Outfit = { body: number; trim: number; flower: number } | null;

type Pointer = { x: number; y: number };
type Tick = (t: number, dt: number, p: Pointer) => void;

const INK = 0x111111;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ------------------------------------------------------------- materials */

let gradTex: THREE.DataTexture | null = null;
function grad() {
  if (!gradTex) {
    gradTex = new THREE.DataTexture(new Uint8Array([150, 215, 255]), 3, 1, THREE.RedFormat);
    gradTex.minFilter = THREE.NearestFilter;
    gradTex.magFilter = THREE.NearestFilter;
    gradTex.needsUpdate = true;
  }
  return gradTex;
}

/** A toon-shaded mesh with a black inverted-hull outline. */
function part(geo: THREE.BufferGeometry, color: number, outline = 0.06) {
  const mesh = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color, gradientMap: grad() }));
  if (outline > 0) {
    const hull = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }),
    );
    hull.scale.setScalar(1 + outline);
    mesh.add(hull);
  }
  return mesh;
}

function flat(geo: THREE.BufferGeometry, color: number) {
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
}

function eye(r: number, iris = 0x111111) {
  const g = new THREE.Group();
  const white = part(new THREE.SphereGeometry(r, 20, 16), 0xffffff, 0.1);
  white.scale.z = 0.6;
  const pupil = flat(new THREE.SphereGeometry(r * 0.45, 14, 12), iris);
  pupil.position.z = r * 0.5;
  g.add(white, pupil);
  const look = (p: Pointer) => {
    pupil.position.x = lerp(pupil.position.x, p.x * r * 0.45, 0.2);
    pupil.position.y = lerp(pupil.position.y, -p.y * r * 0.45, 0.2);
  };
  return { g, pupil, look };
}

/* ------------------------------------------------------------------ props */

function makeHeart(color = 0xff2e63) {
  const s = new THREE.Shape();
  s.moveTo(0.25, 0.25);
  s.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
  s.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
  s.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
  s.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
  s.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
  s.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.09,
    bevelSegments: 4,
  });
  geo.center();
  geo.rotateZ(Math.PI);
  return part(geo, color, 0.09);
}

function makePhone(screen = 0xff6bb5) {
  const g = new THREE.Group();
  g.add(part(new THREE.BoxGeometry(0.56, 1, 0.1), 0x26262e, 0.08));
  const glass = flat(new THREE.BoxGeometry(0.46, 0.84, 0.02), screen);
  glass.position.z = 0.055;
  const note = flat(new THREE.BoxGeometry(0.36, 0.16, 0.02), 0xffffff);
  note.position.set(0, 0.2, 0.062);
  const note2 = flat(new THREE.BoxGeometry(0.36, 0.1, 0.02), 0xffe600);
  note2.position.set(0, -0.02, 0.062);
  g.add(glass, note, note2);
  return g;
}

function makeRing() {
  const g = new THREE.Group();
  g.add(part(new THREE.TorusGeometry(0.36, 0.085, 14, 40), 0xffc21a, 0.05));
  const gem = part(new THREE.OctahedronGeometry(0.2), 0x6ee7ff, 0.14);
  gem.position.y = 0.52;
  g.add(gem);
  return g;
}

function makePlant() {
  const g = new THREE.Group();
  const pot = part(new THREE.CylinderGeometry(0.36, 0.26, 0.46, 24), 0xff7a3d, 0.07);
  pot.position.y = -0.38;
  const rim = part(new THREE.CylinderGeometry(0.41, 0.41, 0.1, 24), 0xff7a3d, 0.07);
  rim.position.y = -0.12;
  g.add(pot, rim);
  const leaves: THREE.Group[] = [];
  [-1.0, -0.5, 0, 0.5, 1.0].forEach((a, i) => {
    const stem = new THREE.Group();
    const leaf = part(new THREE.SphereGeometry(0.3, 16, 12), i % 2 ? 0x19c463 : 0x2fe07a, 0.08);
    leaf.scale.set(0.5, 1.3, 0.22);
    leaf.position.y = 0.42;
    stem.add(leaf);
    stem.position.y = -0.1;
    stem.rotation.z = -a * 0.75;
    stem.rotation.x = (i % 2 ? 0.25 : -0.2);
    leaves.push(stem);
    g.add(stem);
  });
  const l = eye(0.1);
  const r = eye(0.1);
  l.g.position.set(-0.13, -0.36, 0.3);
  r.g.position.set(0.13, -0.36, 0.3);
  g.add(l.g, r.g);
  return { g, leaves, look: (p: Pointer) => (l.look(p), r.look(p)) };
}

function makeCat() {
  const g = new THREE.Group();
  const head = part(new THREE.SphereGeometry(0.5, 28, 20), 0xff9f1c, 0.06);
  head.scale.set(1.12, 0.95, 0.9);
  g.add(head);
  [-1, 1].forEach((s) => {
    const ear = part(new THREE.ConeGeometry(0.2, 0.34, 4), 0xff9f1c, 0.1);
    ear.position.set(0.32 * s, 0.5, 0);
    ear.rotation.set(0, Math.PI / 4, -0.25 * s);
    g.add(ear);
  });
  const l = eye(0.13, 0x111111);
  const r = eye(0.13, 0x111111);
  l.g.position.set(-0.2, 0.06, 0.4);
  r.g.position.set(0.2, 0.06, 0.4);
  l.pupil.scale.set(0.5, 1.5, 1);
  r.pupil.scale.set(0.5, 1.5, 1);
  const nose = flat(new THREE.SphereGeometry(0.05, 10, 8), 0xff2e63);
  nose.position.set(0, -0.1, 0.47);
  const muzzle = part(new THREE.SphereGeometry(0.17, 16, 12), 0xfff4dc, 0.05);
  muzzle.scale.set(1.3, 0.8, 0.6);
  muzzle.position.set(0, -0.19, 0.36);
  g.add(l.g, r.g, muzzle, nose);
  return { g, look: (p: Pointer) => (l.look(p), r.look(p)) };
}

/* ----------------------------------------------------------------- mascot */

function makeMascot() {
  const SUIT = 0x2c2c35; // black leather jacket
  const TRIM = 0x121216;
  const SKIN = 0xffc7a1;
  const HAIR = 0x1a1a22;

  const root = new THREE.Group();

  // body
  const torso = part(new THREE.SphereGeometry(0.9, 36, 26), SUIT, 0.045);
  torso.scale.set(1, 1.12, 0.86);
  torso.position.y = -0.15;
  root.add(torso);

  const shirt = part(new THREE.SphereGeometry(0.42, 24, 16), 0xffffff, 0);
  shirt.scale.set(0.75, 1.15, 0.42);
  shirt.position.set(0, 0.3, 0.6);
  root.add(shirt);

  // jacket details: fleece collar, zip, hem and chest pocket
  const collar = part(new THREE.TorusGeometry(0.43, 0.15, 12, 28), 0xfff1d0, 0.06);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.76;
  const hem = part(new THREE.TorusGeometry(0.64, 0.09, 10, 32), TRIM, 0.05);
  hem.scale.set(1, 0.86, 1);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = -0.98;
  const zip = flat(new THREE.BoxGeometry(0.05, 0.62, 0.04), 0xdadada);
  zip.position.set(0, -0.3, 0.765);
  const pull = flat(new THREE.BoxGeometry(0.1, 0.12, 0.05), 0xdadada);
  pull.position.set(0, 0.0, 0.79);
  const pocket = flat(new THREE.BoxGeometry(0.24, 0.035, 0.03), TRIM);
  pocket.position.set(0.38, -0.05, 0.69);
  pocket.rotation.set(0, 0.5, -0.15);
  root.add(collar, hem, zip, pull, pocket);
  const jacketOnly: THREE.Object3D[] = [zip, pull, pocket];

  // kurti parts, hidden while he wears the jacket
  const skirt = part(new THREE.CylinderGeometry(0.8, 0.98, 0.62, 32), SUIT, 0.04);
  skirt.scale.z = 0.86;
  skirt.position.y = -1.04;
  skirt.visible = false;
  root.add(skirt);
  const tassels = [-1, 1].map((s) => {
    const t = part(new THREE.SphereGeometry(0.06, 10, 8), TRIM, 0.15);
    t.scale.y = 1.8;
    t.position.set(0.1 * s, 0.38, 0.72);
    t.visible = false;
    root.add(t);
    return t;
  });
  const flowerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const flowerGeo = new THREE.CircleGeometry(0.075, 5);
  const flowers: THREE.Mesh[] = [];
  const addFlower = (pos: THREE.Vector3, normal: THREE.Vector3) => {
    const f = new THREE.Mesh(flowerGeo, flowerMat);
    f.position.copy(pos);
    f.lookAt(pos.clone().add(normal));
    f.visible = false;
    root.add(f);
    flowers.push(f);
  };
  // print on the torso front
  for (const [lat, lon] of [
    [0.25, -0.55], [0.3, 0.6], [-0.05, -0.85], [-0.1, 0.25], [-0.4, -0.3],
    [-0.45, 0.7], [0.05, -0.2], [-0.25, 0.95], [-0.6, 0.15], [0.15, 1.0],
  ]) {
    const n = new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
    const pos = new THREE.Vector3(n.x * 0.91, n.y * 0.91 * 1.12 - 0.15, n.z * 0.91 * 0.86);
    addFlower(pos, new THREE.Vector3(n.x, n.y * 0.6, n.z));
  }
  // print on the long hem
  for (const [y, lon] of [[-0.9, -0.7], [-0.95, 0.4], [-1.15, -0.2], [-1.2, 0.85], [-1.1, -1.05], [-0.85, 1.15]]) {
    const r = 0.8 + ((-0.73 - y) / 0.62) * 0.18 + 0.012;
    const n = new THREE.Vector3(Math.sin(lon), 0, Math.cos(lon));
    addFlower(new THREE.Vector3(n.x * r, y, n.z * r * 0.86), n);
  }

  // legs
  const legs: THREE.Mesh[] = [];
  [-1, 1].forEach((s) => {
    const leg = part(new THREE.CapsuleGeometry(0.2, 0.3, 6, 14), 0x2f4bff, 0.07);
    legs.push(leg);
    leg.position.set(0.32 * s, -1.22, 0);
    const shoe = part(new THREE.SphereGeometry(0.25, 16, 12), 0x26262e, 0.07);
    shoe.scale.set(1, 0.6, 1.5);
    shoe.position.set(0.32 * s, -1.56, 0.14);
    root.add(leg, shoe);
  });

  // head
  const head = new THREE.Group();
  head.position.y = 1.22;
  root.add(head);
  head.add(part(new THREE.SphereGeometry(0.6, 36, 26), SKIN, 0.05));
  [-1, 1].forEach((s) => {
    const ear = part(new THREE.SphereGeometry(0.13, 14, 10), SKIN, 0.1);
    ear.position.set(0.6 * s, -0.02, 0);
    head.add(ear);
  });
  const hair = part(new THREE.SphereGeometry(0.62, 28, 20), HAIR, 0);
  hair.scale.set(1.04, 0.7, 1.02);
  hair.position.set(0, 0.33, -0.15);
  const quiff = part(new THREE.SphereGeometry(0.34, 24, 18), HAIR, 0);
  quiff.scale.set(1.5, 0.95, 1.15);
  quiff.position.set(0.04, 0.63, 0.28);
  quiff.rotation.set(-0.35, 0, -0.12);
  head.add(hair, quiff);

  const eyeL = eye(0.16);
  const eyeR = eye(0.16);
  eyeL.g.position.set(-0.22, 0.06, 0.5);
  eyeR.g.position.set(0.22, 0.06, 0.5);
  head.add(eyeL.g, eyeR.g);

  const browGeo = new THREE.BoxGeometry(0.28, 0.075, 0.08);
  const browL = flat(browGeo, HAIR);
  const browR = flat(browGeo, HAIR);
  browL.position.set(-0.22, 0.3, 0.55);
  browR.position.set(0.22, 0.3, 0.55);
  head.add(browL, browR);

  const nose = part(new THREE.SphereGeometry(0.1, 14, 10), 0xf5a67d, 0.1);
  nose.position.set(0, -0.09, 0.6);
  head.add(nose);

  [-1, 1].forEach((s) => {
    const half = flat(new THREE.CapsuleGeometry(0.065, 0.26, 6, 12), HAIR);
    half.position.set(0.17 * s, -0.22, 0.55);
    half.rotation.z = -1.25 * s;
    const curl = flat(new THREE.SphereGeometry(0.075, 12, 10), HAIR);
    curl.position.set(0.37 * s, -0.13, 0.48);
    head.add(half, curl);
  });

  const mouth = flat(new THREE.SphereGeometry(0.1, 14, 10), 0x5a1020);
  mouth.position.set(0, -0.38, 0.49);
  mouth.scale.set(1.2, 0.25, 0.5);
  head.add(mouth);

  // arms, each holding a phone
  const sleeves: THREE.Mesh[] = [];
  const cuffs: THREE.Mesh[] = [];
  const arms = [-1, 1].map((s) => {
    const pivot = new THREE.Group();
    pivot.position.set(0.8 * s, 0.38, 0);
    const arm = part(new THREE.CapsuleGeometry(0.17, 0.55, 6, 14), SUIT, 0.07);
    arm.position.y = -0.42;
    const cuff = part(new THREE.CylinderGeometry(0.185, 0.185, 0.13, 16), TRIM, 0.07);
    cuff.position.y = -0.7;
    pivot.add(cuff);
    sleeves.push(arm);
    cuffs.push(cuff);
    const hand = part(new THREE.SphereGeometry(0.2, 16, 12), SKIN, 0.08);
    hand.position.y = -0.88;
    const phone = makePhone(s < 0 ? 0xff6bb5 : 0x6ee7ff);
    phone.scale.setScalar(0.62);
    phone.position.set(0, -1.08, 0.12);
    pivot.add(arm, hand, phone);
    root.add(pivot);
    return { pivot, phone };
  });

  // sweat
  const sweat = Array.from({ length: 7 }, () => {
    const d = part(new THREE.SphereGeometry(0.075, 10, 8), 0x5ad1ff, 0.18);
    d.scale.y = 1.5;
    d.visible = false;
    root.add(d);
    return d;
  });

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32),
    new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.22 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.72;
  shadow.scale.set(1, 0.7, 1);
  root.add(shadow);

  const tint = (m: THREE.Mesh, c: number) => (m.material as THREE.MeshToonMaterial).color.setHex(c);
  let worn = "jacket";
  const wear = (o: Outfit) => {
    const key = o ? `${o.body}-${o.trim}-${o.flower}` : "jacket";
    if (key === worn) return;
    worn = key;
    const k = o !== null;
    const body = o ? o.body : SUIT;
    const trim = o ? o.trim : TRIM;
    [torso, skirt, ...sleeves].forEach((m) => tint(m, body));
    [hem, ...cuffs, ...tassels].forEach((m) => tint(m, trim));
    tint(collar, o ? o.trim : 0xfff1d0);
    legs.forEach((m) => tint(m, k ? 0x26262e : 0x2f4bff));
    flowerMat.color.setHex(o ? o.flower : 0xffffff);
    jacketOnly.forEach((m) => (m.visible = !k));
    [skirt, ...tassels, ...flowers].forEach((m) => (m.visible = k));
    shirt.visible = !k;
    hem.position.y = k ? -1.35 : -0.98;
    hem.scale.set(k ? 1.53 : 1, k ? 1.32 : 0.86, 1);
  };

  const s = { armL: -0.45, armR: 0.45, mouth: 0.25, eyes: 1, browY: 0, browTilt: 0, tilt: 0 };

  const update = (t: number, p: Pointer, mood: Mood) => {
    const panic = mood === "panic";
    const smug = mood === "smug";
    const k = 0.14;

    const flail = Math.sin(t * 17) * 0.38;
    s.armL = lerp(s.armL, panic ? -2.45 + flail : smug ? -0.75 : -0.45 + Math.sin(t * 1.6) * 0.06, k);
    s.armR = lerp(s.armR, panic ? 2.45 - flail : smug ? 2.25 : 0.45 - Math.sin(t * 1.6) * 0.06, k);
    s.mouth = lerp(s.mouth, panic ? 1.7 : smug ? 0.18 : 0.25, k);
    s.eyes = lerp(s.eyes, panic ? 1.32 : smug ? 0.6 : 1, k);
    s.browY = lerp(s.browY, panic ? 0.1 : smug ? -0.05 : 0, k);
    s.browTilt = lerp(s.browTilt, panic ? 0.35 : smug ? -0.22 : 0, k);
    s.tilt = lerp(s.tilt, smug ? 0.16 : 0, k);

    arms[0].pivot.rotation.z = s.armL;
    arms[1].pivot.rotation.z = s.armR;
    arms.forEach((a) => (a.phone.rotation.z = -a.pivot.rotation.z));

    mouth.scale.set(panic ? 1.4 : smug ? 1.7 : 1.2, s.mouth, 0.5);
    mouth.position.x = smug ? 0.08 : 0;

    const blink = t % 3.7 < 0.12 && !panic ? 0.1 : 1;
    eyeL.g.scale.set(1, s.eyes * blink, 1);
    eyeR.g.scale.set(1, s.eyes * blink, 1);
    eyeL.look(p);
    eyeR.look(p);
    const shrink = panic ? 0.55 : 1;
    eyeL.pupil.scale.setScalar(shrink);
    eyeR.pupil.scale.setScalar(shrink);

    browL.position.y = 0.3 + s.browY;
    browR.position.y = 0.3 + s.browY + (smug ? 0.1 : 0);
    browL.rotation.z = s.browTilt;
    browR.rotation.z = -s.browTilt;

    head.rotation.y = lerp(head.rotation.y, p.x * 0.6, 0.1);
    head.rotation.x = lerp(head.rotation.x, p.y * 0.3 - (smug ? 0.12 : 0), 0.1);
    head.rotation.z = s.tilt + (panic ? Math.sin(t * 30) * 0.04 : 0);

    root.rotation.y = lerp(root.rotation.y, p.x * 0.3, 0.08);
    root.position.y = -0.2 + Math.sin(t * 2.2) * 0.06 + (panic ? Math.abs(Math.sin(t * 9)) * 0.12 : 0);
    root.position.x = panic ? Math.sin(t * 46) * 0.035 : 0;
    torso.scale.y = 1.12 + Math.sin(t * 2.2 + 1) * 0.015;

    sweat.forEach((d, i) => {
      d.visible = panic;
      if (!panic) return;
      const ph = (t * 1.3 + i / sweat.length) % 1;
      const a = (i / sweat.length) * Math.PI * 2;
      d.position.set(
        Math.cos(a) * (0.65 + ph * 0.7),
        1.75 + ph * 0.9 - ph * ph * 2.2,
        Math.sin(a) * 0.35 + 0.35,
      );
      d.scale.set(1 - ph * 0.6, 1.5 - ph * 0.8, 1 - ph * 0.6);
    });
  };

  return { root, update, wear };
}

/* ------------------------------------------------------------------ stage */

function buildScene(
  variant: Variant,
  scene: THREE.Scene,
  getMood: () => Mood,
  getOutfit: () => Outfit,
) {
  if (variant === "hero" || variant === "mascot") {
    const m = makeMascot();
    scene.add(m.root);
    const ticks: Tick[] = [
      (t, _dt, p) => {
        m.wear(getOutfit());
        m.update(t, p, getMood());
      },
    ];

    if (variant === "hero") {
      const plant = makePlant();
      const cat = makeCat();
      const items: { o: THREE.Object3D; r: number; y: number; sp: number; a: number; size: number }[] = [
        { o: makeHeart(), r: 2.05, y: 1.45, sp: 0.5, a: 0, size: 0.62 },
        { o: makePhone(0xb8ff3c), r: 2.25, y: -0.55, sp: 0.42, a: 1.1, size: 0.66 },
        { o: makeRing(), r: 1.95, y: 0.35, sp: 0.6, a: 2.3, size: 0.7 },
        { o: plant.g, r: 2.3, y: -1.05, sp: 0.36, a: 3.4, size: 0.7 },
        { o: makeHeart(0xff6bb5), r: 2.15, y: -0.1, sp: 0.55, a: 4.4, size: 0.42 },
        { o: cat.g, r: 2.15, y: 1.05, sp: 0.4, a: 5.4, size: 0.62 },
      ];
      items.forEach((it) => {
        it.o.scale.setScalar(it.size);
        scene.add(it.o);
      });
      ticks.push((t, dt, p) => {
        const rush = getMood() === "panic" ? 3.2 : getMood() === "smug" ? 0.6 : 1;
        items.forEach((it, i) => {
          it.a += dt * it.sp * rush;
          it.o.position.set(
            Math.cos(it.a) * it.r,
            it.y + Math.sin(it.a * 2 + i) * 0.25,
            Math.sin(it.a) * it.r * 0.55,
          );
          const faces = it.o === plant.g || it.o === cat.g;
          it.o.rotation.y = faces ? Math.sin(t * 0.9 + i) * 0.5 : t * 1.3 + i;
          it.o.rotation.z = Math.sin(t * 1.1 + i * 2) * 0.3;
        });
        plant.look(p);
        cat.look(p);
      });
    }
    return { ticks, z: variant === "hero" ? 8.9 : 8.0, y: 0.15 };
  }

  let obj: THREE.Object3D;
  let look: ((p: Pointer) => void) | null = null;
  let leaves: THREE.Group[] = [];
  if (variant === "phone") obj = makePhone();
  else if (variant === "heart") obj = makeHeart();
  else if (variant === "ring") obj = makeRing();
  else if (variant === "plant") {
    const pl = makePlant();
    obj = pl.g;
    look = pl.look;
    leaves = pl.leaves;
  } else {
    const c = makeCat();
    obj = c.g;
    look = c.look;
  }
  const holder = new THREE.Group();
  holder.add(obj);
  scene.add(holder);
  const spins = look === null;
  const ticks: Tick[] = [
    (t, _dt, p) => {
      holder.position.y = Math.sin(t * 1.7) * 0.07;
      if (spins) {
        holder.rotation.y = t * 0.9 + p.x * 0.8;
        holder.rotation.x = p.y * 0.4;
        holder.rotation.z = Math.sin(t * 1.3) * 0.18;
        if (variant === "heart") holder.scale.setScalar(1 + Math.max(0, Math.sin(t * 5)) * 0.08);
      } else {
        holder.rotation.y = lerp(holder.rotation.y, p.x * 0.7, 0.1);
        holder.rotation.x = lerp(holder.rotation.x, p.y * 0.35, 0.1);
        holder.rotation.z = Math.sin(t * 1.2) * 0.06;
        look!(p);
        leaves.forEach((l, i) => (l.rotation.x = Math.sin(t * 1.5 + i) * 0.18));
      }
    },
  ];
  return { ticks, z: variant === "phone" ? 3.3 : 3.6, y: variant === "plant" ? 0.15 : 0 };
}

/** Mounts a scene into `host`. Returns a dispose function. */
export function mount(
  host: HTMLElement,
  variant: Variant,
  getMood: () => Mood,
  getOutfit: () => Outfit = () => null,
) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(3, 5, 6);
  scene.add(sun);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  const built = buildScene(variant, scene, getMood, getOutfit);

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, built.y, built.z * Math.max(1, (h / w) * 0.95));
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    target.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
    target.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
  io.observe(host);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let t = 0;
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible || document.hidden) return;
    if (!still) t += dt;
    pointer.x = lerp(pointer.x, target.x, 0.12);
    pointer.y = lerp(pointer.y, target.y, 0.12);
    built.ticks.forEach((fn) => fn(t, still ? 0 : dt, pointer));
    renderer.render(scene, camera);
  };
  frame();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("pointermove", onMove);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
