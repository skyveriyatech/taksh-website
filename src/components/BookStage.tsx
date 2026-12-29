"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/format";

// Balanced TAKSH buckram tones under ACES Filmic tone mapping
const BRAND = "#023a25";
const GOLD = "#e5ae2e";
const CREAM_CLOTH = "#eae7de";

interface BookSpec {
  title: string;
  href: string;
  cloth: string;
  sheenColor: string;
  foil: string;
  metal: boolean;
  length: number;
  depth: number;
  thick: number;
  turn: number;
  ribbonColor: string;
  ribbonSide: number;
}

/** Bottom to top. Sizes are in scene units. */
const BOOKS: BookSpec[] = [
  {
    title: "Business",
    href: "/courses/art-business-entrepreneurship",
    cloth: BRAND,
    sheenColor: "#145238",
    foil: "#f0be42",
    metal: true,
    length: 3.5,
    depth: 2.45,
    thick: 0.66,
    turn: 0.05,
    ribbonColor: "#b8861e",
    ribbonSide: -0.62,
  },
  {
    title: "Law",
    href: "/courses/art-law-authentication-provenance",
    cloth: CREAM_CLOTH,
    sheenColor: "#f7f5ee",
    foil: "#023a25",
    metal: false,
    length: 3.2,
    depth: 2.25,
    thick: 0.56,
    turn: -0.13,
    ribbonColor: "#073824",
    ribbonSide: 0.45,
  },
  {
    title: "Art",
    href: "/about",
    cloth: BRAND,
    sheenColor: "#145238",
    foil: "#f0be42",
    metal: true,
    length: 2.85,
    depth: 2.05,
    thick: 0.48,
    turn: 0.12,
    ribbonColor: "#c99624",
    ribbonSide: 0.25,
  },
];

const BOARD = 0.068;
const BULGE = 0.095;
const GROOVE_DEPTH = 0.016;
const GROOVE_WIDTH = 0.06;

/** Deterministic pseudo-random helper so subtle paper lines never flicker. */
function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/** Alpha-safe premultiplied Bokeh Depth-of-Field fragment shader. */
const ALPHA_DOF_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uResolution: { value: null },
    uNear: { value: 0.1 },
    uFar: { value: 60.0 },
    uFocus: { value: 11.5 },
    uAperture: { value: 0.14 },
    uMaxBlur: { value: 5.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    uniform float uFocus;
    uniform float uAperture;
    uniform float uMaxBlur;
    varying vec2 vUv;

    float getViewZ(vec2 uv) {
      float depth = texture2D(tDepth, uv).x;
      if (depth >= 0.9999) return uFocus;
      return -perspectiveDepthToViewZ(depth, uNear, uFar);
    }

    void main() {
      vec4 center = texture2D(tDiffuse, vUv);
      float z = getViewZ(vUv);
      float coc = clamp((abs(z - uFocus) - 0.55) * uAperture, 0.0, 1.0) * uMaxBlur;

      if (coc < 0.25) {
        gl_FragColor = center;
        return;
      }

      vec2 texel = 1.0 / uResolution;
      vec3 accRgb = center.rgb * center.a;
      float accA = center.a;
      float weightSum = 1.0;

      // 16-tap Vogel disk spiral for creamy bokeh without ringing
      const float GOLDEN_ANGLE = 2.39996323;
      for (int i = 1; i <= 16; i++) {
        float fi = float(i);
        float r = sqrt(fi / 16.0) * coc;
        float theta = fi * GOLDEN_ANGLE;
        vec2 offset = vec2(cos(theta), sin(theta)) * r * texel;
        vec2 suv = clamp(vUv + offset, 0.0, 1.0);
        vec4 s = texture2D(tDiffuse, suv);
        float sz = getViewZ(suv);
        float scoc = clamp((abs(sz - uFocus) - 0.55) * uAperture, 0.0, 1.0) * uMaxBlur;
        float w = mix(0.35, 1.0, smoothstep(0.0, coc + 0.001, scoc + 0.5));
        accRgb += s.rgb * s.a * w;
        accA += s.a * w;
        weightSum += w;
      }

      float outA = accA / weightSum;
      vec3 outRgb = outA > 0.0001 ? accRgb / accA : vec3(0.0);
      gl_FragColor = vec4(outRgb, outA);
    }
  `,
};

async function buildStage(
  host: HTMLDivElement,
  onOpen: (href: string) => void
): Promise<() => void> {
  const [
    THREE,
    { RoomEnvironment },
    { RoundedBoxGeometry },
    { EffectComposer },
    { RenderPass },
    { ShaderPass },
    { OutputPass },
  ] = await Promise.all([
    import("three"),
    import("three/examples/jsm/environments/RoomEnvironment.js"),
    import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
    import("three/examples/jsm/postprocessing/EffectComposer.js"),
    import("three/examples/jsm/postprocessing/RenderPass.js"),
    import("three/examples/jsm/postprocessing/ShaderPass.js"),
    import("three/examples/jsm/postprocessing/OutputPass.js"),
  ]);

  const family = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-display")
    .trim();
  await document.fonts.load(`120px ${family}`).catch(() => undefined);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.045);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.62;

  // Balanced studio lighting: rich greens, luminous gold, silky soft shadows
  const key = new THREE.DirectionalLight("#fff9ef", 2.05);
  key.position.set(-4.0, 8.2, 6.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 12;
  key.shadow.blurSamples = 25;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.028;
  Object.assign(key.shadow.camera, {
    left: -4.8,
    right: 4.8,
    top: 5.6,
    bottom: -3.2,
    near: 1,
    far: 24,
  });
  scene.add(key);

  const fill = new THREE.DirectionalLight("#e6eeea", 0.52);
  fill.position.set(5.5, 3.0, 4.2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight("#ffecc2", 0.85);
  rim.position.set(2.4, 5.2, -5.8);
  scene.add(rim);

  const hemi = new THREE.HemisphereLight("#ffffff", "#c2ccc6", 0.28);
  scene.add(hemi);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  const disposableTextures: import("three").Texture[] = [];
  const trackTex = <T extends import("three").Texture>(t: T): T => {
    disposableTextures.push(t);
    return t;
  };

  const makeCanvasTex = (
    w: number,
    h: number,
    draw: (g: CanvasRenderingContext2D) => void,
    srgb = true
  ) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return trackTex(t);
  };

  // --- Smooth subtle paper edge texture ---
  const paperMap = makeCanvasTex(128, 512, (g) => {
    g.fillStyle = "#ece6d8";
    g.fillRect(0, 0, 128, 512);
    for (let y = 0; y < 512; y += 3) {
      const n = hash2(y, 13);
      g.fillStyle = `rgba(110, 90, 58, ${0.06 + n * 0.14})`;
      g.fillRect(0, y, 128, 1);
    }
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "rgba(72, 54, 30, 0.2)");
    grad.addColorStop(0.14, "rgba(72, 54, 30, 0)");
    grad.addColorStop(0.86, "rgba(72, 54, 30, 0)");
    grad.addColorStop(1, "rgba(72, 54, 30, 0.22)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 512);
  });

  const paperMaterial = new THREE.MeshStandardMaterial({
    map: paperMap,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });

  // Soft procedural AO contact shadow texture
  const contactTex = makeCanvasTex(256, 256, (g) => {
    const grad = g.createRadialGradient(128, 128, 18, 128, 128, 126);
    grad.addColorStop(0, "rgba(2, 24, 15, 0.5)");
    grad.addColorStop(0.45, "rgba(2, 24, 15, 0.22)");
    grad.addColorStop(0.75, "rgba(2, 24, 15, 0.06)");
    grad.addColorStop(1, "rgba(2, 24, 15, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  });

  const stage = new THREE.Group();
  scene.add(stage);

  // Subtle floor AO contact shadow beneath the bottom book
  const floorAO = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 4.2),
    new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    })
  );
  floorAO.rotation.x = -Math.PI / 2;
  floorAO.position.set(0.08, 0.002, 0.06);
  scene.add(floorAO);

  // Shared woven headband material
  const headbandStripe = makeCanvasTex(128, 32, (g) => {
    g.fillStyle = "#f2ece0";
    g.fillRect(0, 0, 128, 32);
    g.fillStyle = GOLD;
    for (let x = 0; x < 128; x += 12) g.fillRect(x, 0, 5, 32);
  });
  const headbandMat = new THREE.MeshPhysicalMaterial({
    map: headbandStripe,
    roughness: 0.75,
    sheen: 0.4,
    sheenColor: new THREE.Color("#fff7e2"),
  });

  let level = 0;
  const books = BOOKS.map((b, index) => {
    const book = new THREE.Group();
    const front = b.depth / 2;

    // Hardbound cover shell with French hinge grooves, rounded spine & multi-segment bevel
    const cover = new THREE.Shape();
    cover.moveTo(-front, 0);
    // Back board lower edge with subtle hinge groove near spine
    cover.lineTo(front - 0.16, 0);
    cover.quadraticCurveTo(front - 0.11, GROOVE_DEPTH, front - 0.11 + GROOVE_WIDTH, 0);
    cover.lineTo(front, 0);
    // Rounded spine outer curve
    cover.quadraticCurveTo(front + BULGE * 2.05, b.thick / 2, front, b.thick);
    // Front board upper edge with subtle hinge groove near spine
    cover.lineTo(front - 0.11 + GROOVE_WIDTH, b.thick);
    cover.quadraticCurveTo(front - 0.11, b.thick - GROOVE_DEPTH, front - 0.16, b.thick);
    cover.lineTo(-front, b.thick);
    // Inside fore-edge return
    cover.lineTo(-front, b.thick - BOARD);
    cover.lineTo(front - 0.06, b.thick - BOARD);
    cover.quadraticCurveTo(front + BULGE * 2 - 0.135, b.thick / 2, front - 0.06, BOARD);
    cover.lineTo(-front, BOARD);
    cover.closePath();

    const shell = new THREE.ExtrudeGeometry(cover, {
      depth: b.length,
      steps: 4,
      bevelThickness: 0.016,
      bevelSize: 0.015,
      bevelSegments: 6,
      curveSegments: 36,
    });
    shell.rotateY(-Math.PI / 2);
    shell.translate(b.length / 2, 0, 0);
    shell.computeVertexNormals();

    const clothMat = new THREE.MeshPhysicalMaterial({
      color: b.cloth,
      roughness: 0.72,
      sheen: 0.25,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color(b.sheenColor),
      envMapIntensity: 0.55,
    });
    const coverMesh = new THREE.Mesh(shell, clothMat);
    book.add(coverMesh);

    // Subdivided rounded page block
    const pagesGeo = new RoundedBoxGeometry(
      b.length - 0.14,
      b.thick - BOARD * 2 + 0.004,
      b.depth - 0.055,
      4,
      0.014
    );
    const pages = new THREE.Mesh(pagesGeo, paperMaterial);
    pages.position.set(0, b.thick / 2, -0.01);
    book.add(pages);

    // Woven headbands at left and right ends of the spine opening
    const bandRadius = 0.022;
    const bandGeo = new THREE.CylinderGeometry(bandRadius, bandRadius, b.thick - BOARD * 2 - 0.01, 14);
    for (const side of [-1, 1]) {
      const band = new THREE.Mesh(bandGeo, headbandMat);
      band.position.set(side * (b.length / 2 - 0.068), b.thick / 2, front - 0.032);
      book.add(band);
    }

    // Procedural subtle raised spine bands (nerfs) tucked neatly along the spine ends
    const spineBandOffsets = [-0.435, -0.398, 0.398, 0.435];
    const bandPts: import("three").Vector3[] = [];
    for (let k = 0; k <= 18; k++) {
      const s = k / 18;
      bandPts.push(
        new THREE.Vector3(0, BOARD * 0.35 + s * (b.thick - BOARD * 0.7), front + 4 * BULGE * s * (1 - s) + 0.008)
      );
    }
    const bandCurve = new THREE.CatmullRomCurve3(bandPts);
    const nerfGeo = new THREE.TubeGeometry(bandCurve, 20, 0.0065, 10, false);
    for (const frac of spineBandOffsets) {
      const nerf = new THREE.Mesh(nerfGeo, clothMat);
      nerf.position.x = b.length * frac;
      book.add(nerf);
    }

    // Silk bookmark ribbon peeking out from the fore-edge
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(b.length * b.ribbonSide * 0.35, b.thick * 0.48, -front + 0.05),
      new THREE.Vector3(b.length * b.ribbonSide * 0.35, b.thick * 0.44, -front - 0.08),
      new THREE.Vector3(b.length * b.ribbonSide * 0.37, b.thick * 0.34, -front - 0.16),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 12, 0.012, 6, false);
    ribbonGeo.scale(2.8, 0.32, 1);
    const ribbon = new THREE.Mesh(
      ribbonGeo,
      new THREE.MeshPhysicalMaterial({
        color: b.ribbonColor,
        roughness: 0.42,
        sheen: 0.85,
        sheenRoughness: 0.38,
        sheenColor: new THREE.Color("#f7d680"),
      })
    );
    book.add(ribbon);

    // Debossed title & foil rules stamped along the rounded spine
    const stampH = Math.round((2048 * b.thick) / b.length);
    const stamp = makeCanvasTex(2048, stampH, (g) => {
      const { width: w, height: h } = g.canvas;
      g.fillStyle = "#fff";
      for (const x of [0.055, 0.075, 0.925, 0.945]) {
        g.fillRect(w * x, 0, x === 0.055 || x === 0.945 ? 6 : 13, h);
      }
      g.textBaseline = "middle";
      g.textAlign = "center";
      g.font = `${h * 0.56}px ${family}`;
      g.letterSpacing = `${h * 0.06}px`;
      g.fillText(b.title, w / 2, h * 0.53);
    });

    const spineGeo = new THREE.PlaneGeometry(b.length, b.thick, 4, 32);
    const pos = spineGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const s = pos.getY(i) / b.thick + 0.5;
      pos.setY(i, s * b.thick);
      pos.setZ(i, front + 4 * BULGE * s * (1 - s) + 0.018);
    }
    spineGeo.computeVertexNormals();

    const title = new THREE.Mesh(
      spineGeo,
      new THREE.MeshPhysicalMaterial({
        color: b.foil,
        alphaMap: stamp,
        transparent: true,
        metalness: b.metal ? 0.55 : 0.08,
        roughness: b.metal ? 0.26 : 0.4,
        clearcoat: b.metal ? 0.35 : 0.18,
        clearcoatRoughness: 0.18,
        emissive: b.metal ? new THREE.Color("#2e1f04") : new THREE.Color("#000000"),
        emissiveIntensity: b.metal ? 0.22 : 0,
        envMapIntensity: b.metal ? 1.5 : 0.65,
        depthWrite: false,
      })
    );
    book.add(title);

    // Subtle dark contact AO shadow strip under stacked upper books
    if (index > 0) {
      const innerAO = new THREE.Mesh(
        new THREE.PlaneGeometry(b.length + 0.35, b.depth + 0.35),
        new THREE.MeshBasicMaterial({
          map: contactTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.38,
        })
      );
      innerAO.rotation.x = -Math.PI / 2;
      innerAO.position.set(0, -0.006, 0);
      book.add(innerAO);
    }

    book.traverse((o) => {
      o.userData.book = index;
      if (o !== title && !(o instanceof THREE.Mesh && o.material instanceof THREE.MeshBasicMaterial)) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    book.rotation.y = b.turn;
    book.position.y = level;
    stage.add(book);
    const rest = level;
    level += b.thick + 0.016;
    return { group: book, rest, pull: 0 };
  });

  // The crossbar-less A from the TAKSH wordmark — high-segment beveled brushed gold
  const mark = new THREE.Shape(
    (
      [
        [-0.8, 0], [-0.4, 0], [-0.4, 0.036], [-0.565, 0.064], [-0.072, 1.119],
        [0.42, 0.064], [0.26, 0.036], [0.26, 0], [0.86, 0], [0.86, 0.036],
        [0.7, 0.064], [0.03, 1.5], [-0.64, 0.064], [-0.8, 0.036],
      ] as const
    ).map(([x, y]) => new THREE.Vector2(x, y))
  );
  const markGeometry = new THREE.ExtrudeGeometry(mark, {
    depth: 0.25,
    steps: 3,
    bevelThickness: 0.026,
    bevelSize: 0.02,
    bevelSegments: 6,
    curveSegments: 24,
  });
  markGeometry.translate(0, 0.02, -0.125);
  markGeometry.computeVertexNormals();

  const emblem = new THREE.Mesh(
    markGeometry,
    new THREE.MeshPhysicalMaterial({
      color: GOLD,
      metalness: 0.68,
      roughness: 0.26,
      clearcoat: 0.2,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.45,
    })
  );
  emblem.castShadow = true;
  emblem.receiveShadow = true;
  emblem.position.y = level;
  stage.add(emblem);

  // Ground shadow catcher (ultra-soft ambient shadow)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.14, color: "#021a10" })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // --- Post-processing: Alpha-safe Bokeh Depth of Field ---
  const composerTarget = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: 2,
  });
  const composer = new EffectComposer(renderer, composerTarget);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const depthTarget = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    type: THREE.HalfFloatType,
  });
  depthTarget.depthTexture = new THREE.DepthTexture(1, 1);
  depthTarget.depthTexture.type = THREE.UnsignedIntType;

  const dofPass = new ShaderPass(ALPHA_DOF_SHADER);
  dofPass.uniforms.tDepth.value = depthTarget.depthTexture;
  dofPass.uniforms.uResolution.value = new THREE.Vector2(1, 1);
  dofPass.uniforms.uNear.value = camera.near;
  dofPass.uniforms.uFar.value = camera.far;
  composer.addPass(dofPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  const focusPoint = new THREE.Vector3(0, 1.5, 0);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    const pw = Math.max(1, Math.floor(w * dpr));
    const ph = Math.max(1, Math.floor(h * dpr));
    depthTarget.setSize(pw, ph);
    dofPass.uniforms.uResolution.value.set(pw, ph);

    camera.aspect = w / h;
    const distance = Math.max(12.2, 12.2 / camera.aspect);
    camera.position.set(0, 1.6 + distance * 0.27, distance);
    camera.lookAt(focusPoint);
    camera.updateProjectionMatrix();
    dofPass.uniforms.uFocus.value = camera.position.distanceTo(focusPoint) - 0.15;
  };
  resize();

  const pointer = { x: 0, y: 0 };
  const ray = new THREE.Raycaster();
  const cursor = new THREE.Vector2(9, 9);
  let hovered = -1;
  const pickAt = (e: PointerEvent | MouseEvent) => {
    const r = host.getBoundingClientRect();
    cursor.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2
    );
    ray.setFromCamera(cursor, camera);
    const hit = ray.intersectObject(stage, true)[0];
    return hit?.object.userData.book ?? -1;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    hovered = host.contains(e.target as Node) ? pickAt(e) : -1;
    host.style.cursor = hovered >= 0 ? "pointer" : "";
    if (still) draw(0);
  };
  const onClick = (e: MouseEvent) => {
    const hit = pickAt(e);
    if (hit < 0) return;
    if (hit === hovered) onOpen(BOOKS[hit].href);
    hovered = hit;
    if (still) draw(0);
  };

  const began = performance.now();
  let last = began;
  const look = { x: 0, y: 0 };
  function draw(now: number) {
    const t = still ? 99 : (now - began) / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const ease = still ? 1 : 1 - Math.exp(-dt * 4);
    look.x += (pointer.x - look.x) * ease;
    look.y += (pointer.y - look.y) * ease;
    const scrolled = Math.min(1, window.scrollY / window.innerHeight);
    stage.rotation.y =
      -0.5 + (still ? 0 : look.x * 0.3 + Math.sin(t * 0.4) * 0.05 + scrolled * 0.9);
    stage.rotation.x = still ? 0 : look.y * 0.05;

    const land = (delay: number) =>
      1 - Math.pow(1 - Math.min(1, Math.max(0, (t - delay) / 1.1)), 4);
    books.forEach((b, i) => {
      const k = land(i * 0.16);
      b.pull +=
        ((hovered === i ? 0.34 : 0) - b.pull) * (still ? 1 : 1 - Math.exp(-dt * 8));
      b.group.position.set(
        Math.sin(BOOKS[i].turn) * b.pull,
        b.rest + (1 - k) * (2.4 + i),
        Math.cos(BOOKS[i].turn) * b.pull
      );
      b.group.rotation.y = BOOKS[i].turn + (1 - k) * 0.9;
    });
    const k = land(0.62);
    emblem.position.y = level + (1 - k) * 4.5;
    emblem.rotation.y = 0.32 + (1 - k) * 3 + (still ? 0 : Math.sin(t * 0.5) * 0.16);

    // Depth pre-pass of only the 3D stack so the shadow floor never blurs silhouettes
    const prevFloorVis = floor.visible;
    const prevAOVis = floorAO.visible;
    floor.visible = false;
    floorAO.visible = false;
    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(depthTarget);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(prevTarget);
    floor.visible = prevFloorVis;
    floorAO.visible = prevAOVis;

    composer.render();
  }

  const observer = new ResizeObserver(() => {
    resize();
    draw(performance.now());
  });
  observer.observe(host);
  const visible = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null);
  });
  visible.observe(host);
  window.addEventListener("pointermove", onMove);
  host.addEventListener("click", onClick);
  draw(performance.now());

  return () => {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    visible.disconnect();
    window.removeEventListener("pointermove", onMove);
    host.removeEventListener("click", onClick);
    const seenGeos = new Set<import("three").BufferGeometry>();
    const seenMats = new Set<import("three").Material>();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      if (!seenGeos.has(o.geometry)) {
        seenGeos.add(o.geometry);
        o.geometry.dispose();
      }
      if (!seenMats.has(o.material)) {
        seenMats.add(o.material);
        o.material.dispose();
      }
    });
    for (const tex of disposableTextures) tex.dispose();
    depthTarget.depthTexture?.dispose();
    depthTarget.dispose();
    composerTarget.dispose();
    composer.dispose();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

/** Interactive 3D stack of books for the homepage hero. */
export function BookStage({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    buildStage(host.current!, (href) => router.push(href))
      .then((stop) => {
        if (cancelled) return stop();
        cleanup = stop;
        setState("ready");
      })
      .catch(() => !cancelled && setState("failed"));
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [router]);

  return (
    <div
      role="img"
      aria-label="Three hardbound books titled Art, Law and Business, with the gold TAKSH letter standing on top"
      className={className}
    >
      <div
        ref={host}
        className={cn(
          "h-full w-full transition-opacity duration-500 [&>canvas]:block",
          state === "ready" ? "opacity-100" : "opacity-0"
        )}
      />
      {state === "failed" && (
        <img
          src="/images/hero-books.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </div>
  );
}
