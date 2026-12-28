"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/format";

// Same values as --color-brand and --color-gold in globals.css
const BRAND = "#023a25";
const GOLD = "#e5ae2e";

/** Bottom to top. Sizes are in scene units. */
const BOOKS = [
  {
    title: "Business",
    href: "/courses/art-business-entrepreneurship",
    cloth: BRAND,
    foil: GOLD,
    metal: true,
    length: 3.5,
    depth: 2.45,
    thick: 0.66,
    turn: 0.05,
  },
  {
    title: "Law",
    href: "/courses/art-law-authentication-provenance",
    cloth: "#f1f3ee",
    foil: BRAND,
    metal: false,
    length: 3.2,
    depth: 2.25,
    thick: 0.56,
    turn: -0.13,
  },
  {
    title: "Art",
    href: "/about",
    cloth: BRAND,
    foil: GOLD,
    metal: true,
    length: 2.85,
    depth: 2.05,
    thick: 0.48,
    turn: 0.12,
  },
];

const BOARD = 0.065;
const BULGE = 0.09;

async function buildStage(
  host: HTMLDivElement,
  onOpen: (href: string) => void
): Promise<() => void> {
  const [THREE, { RoomEnvironment }] = await Promise.all([
    import("three"),
    import("three/examples/jsm/environments/RoomEnvironment.js"),
  ]);
  const family = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-display")
    .trim();
  await document.fonts.load(`120px ${family}`).catch(() => undefined);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight("#ffffff", 2.6);
  key.position.set(-3.6, 7.2, 6.8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 7;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3 });
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  const texture = (
    w: number,
    h: number,
    draw: (g: CanvasRenderingContext2D) => void,
    color = true
  ) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  // Woven book cloth, used as a bump map
  const weave = texture(
    128,
    128,
    (g) => {
      const d = g.createImageData(128, 128);
      for (let y = 0; y < 128; y++)
        for (let x = 0; x < 128; x++) {
          const v = 120 + ((x >> 1) % 2 ? 38 : 0) + ((y >> 1) % 2 ? 38 : 0) + Math.random() * 45;
          d.data.set([v, v, v, 255], (y * 128 + x) * 4);
        }
      g.putImageData(d, 0, 0);
    },
    false
  );
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  weave.repeat.set(2.2, 2.2);

  // Edges of a stack of pages
  const paper = texture(64, 256, (g) => {
    g.fillStyle = "#f3f1ea";
    g.fillRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y += 2) {
      g.fillStyle = `rgba(110, 88, 52, ${0.08 + Math.random() * 0.26})`;
      g.fillRect(0, y, 64, 1);
    }
  });
  const paperMaterial = new THREE.MeshStandardMaterial({ map: paper, roughness: 0.95 });

  const stage = new THREE.Group();
  scene.add(stage);

  let level = 0;
  const books = BOOKS.map((b, index) => {
    const book = new THREE.Group();
    const front = b.depth / 2;

    const cover = new THREE.Shape();
    cover.moveTo(-front, 0);
    cover.lineTo(front, 0);
    cover.quadraticCurveTo(front + BULGE * 2, b.thick / 2, front, b.thick);
    cover.lineTo(-front, b.thick);
    cover.lineTo(-front, b.thick - BOARD);
    cover.lineTo(front - 0.05, b.thick - BOARD);
    cover.quadraticCurveTo(front + BULGE * 2 - 0.13, b.thick / 2, front - 0.05, BOARD);
    cover.lineTo(-front, BOARD);
    cover.closePath();
    const shell = new THREE.ExtrudeGeometry(cover, {
      depth: b.length,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 20,
    });
    shell.rotateY(-Math.PI / 2);
    shell.translate(b.length / 2, 0, 0);
    book.add(
      new THREE.Mesh(
        shell,
        new THREE.MeshStandardMaterial({
          color: b.cloth,
          roughness: 0.78,
          bumpMap: weave,
          bumpScale: 0.9,
        })
      )
    );

    const pages = new THREE.Mesh(
      new THREE.BoxGeometry(b.length - 0.13, b.thick - BOARD * 2, b.depth - 0.06),
      paperMaterial
    );
    pages.position.set(0, b.thick / 2, -0.01);
    book.add(pages);

    // Title stamped along the rounded spine
    const stamp = texture(2048, Math.round((2048 * b.thick) / b.length), (g) => {
      const { width: w, height: h } = g.canvas;
      g.fillStyle = "#fff";
      for (const x of [0.055, 0.075, 0.925, 0.945]) g.fillRect(w * x, 0, x === 0.055 || x === 0.945 ? 5 : 12, h);
      g.textBaseline = "middle";
      g.textAlign = "center";
      g.font = `${h * 0.56}px ${family}`;
      g.letterSpacing = `${h * 0.06}px`;
      g.fillText(b.title, w / 2, h * 0.53);
    });
    const spine = new THREE.PlaneGeometry(b.length, b.thick, 1, 24);
    const pos = spine.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const s = pos.getY(i) / b.thick + 0.5;
      pos.setY(i, s * b.thick);
      pos.setZ(i, front + 4 * BULGE * s * (1 - s) + 0.016);
    }
    spine.computeVertexNormals();
    const title = new THREE.Mesh(
      spine,
      new THREE.MeshStandardMaterial({
        color: b.foil,
        alphaMap: stamp,
        map: null,
        transparent: true,
        metalness: b.metal ? 0.12 : 0,
        roughness: b.metal ? 0.42 : 0.7,
      })
    );
    book.add(title);

    book.traverse((o) => {
      o.userData.book = index;
      if (o !== title) o.castShadow = true;
      o.receiveShadow = true;
    });
    book.rotation.y = b.turn;
    book.position.y = level;
    stage.add(book);
    const rest = level;
    level += b.thick + 0.014;
    return { group: book, rest, pull: 0 };
  });

  // The crossbar-less A from the TAKSH wordmark
  const mark = new THREE.Shape(
    (
      [
        [-0.8, 0], [-0.4, 0], [-0.4, 0.035], [-0.565, 0.06], [-0.072, 1.119],
        [0.42, 0.06], [0.26, 0.035], [0.26, 0], [0.86, 0], [0.86, 0.035],
        [0.7, 0.06], [0.03, 1.5], [-0.64, 0.06], [-0.8, 0.035],
      ] as const
    ).map(([x, y]) => new THREE.Vector2(x, y))
  );
  const markGeometry = new THREE.ExtrudeGeometry(mark, {
    depth: 0.26,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 4,
  });
  markGeometry.translate(0, 0.014, -0.13);
  const emblem = new THREE.Mesh(
    markGeometry,
    new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.12, roughness: 0.42, envMapIntensity: 1.5 })
  );
  emblem.castShadow = true;
  emblem.receiveShadow = true;
  emblem.position.y = level;
  stage.add(emblem);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.3, color: "#00210f" })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Keep the whole stack in frame, whichever side is tighter
    const distance = Math.max(11, 11 / camera.aspect);
    camera.position.set(0, 1.55 + distance * 0.27, distance);
    camera.lookAt(0, 1.42, 0);
    camera.updateProjectionMatrix();
  };
  resize();

  const pointer = { x: 0, y: 0 };
  const ray = new THREE.Raycaster();
  const cursor = new THREE.Vector2(9, 9);
  let hovered = -1;
  const pickAt = (e: PointerEvent | MouseEvent) => {
    const r = host.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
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
    // On touch the first tap pulls the book out, the second opens it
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
    stage.rotation.y = -0.5 + (still ? 0 : look.x * 0.3 + Math.sin(t * 0.4) * 0.05 + scrolled * 0.9);
    stage.rotation.x = still ? 0 : look.y * 0.05;

    const land = (delay: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - delay) / 1.1)), 4);
    books.forEach((b, i) => {
      const k = land(i * 0.16);
      b.pull += ((hovered === i ? 0.34 : 0) - b.pull) * (still ? 1 : 1 - Math.exp(-dt * 8));
      b.group.position.set(Math.sin(BOOKS[i].turn) * b.pull, b.rest + (1 - k) * (2.4 + i), Math.cos(BOOKS[i].turn) * b.pull);
      b.group.rotation.y = BOOKS[i].turn + (1 - k) * 0.9;
    });
    const k = land(0.62);
    emblem.position.y = level + (1 - k) * 4.5;
    emblem.rotation.y = 0.32 + (1 - k) * 3 + (still ? 0 : Math.sin(t * 0.5) * 0.16);
    renderer.render(scene, camera);
  }

  const observer = new ResizeObserver(() => {
    resize();
    draw(performance.now());
  });
  observer.observe(host);
  // Render only while the scene is on screen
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
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      o.material.alphaMap?.dispose();
      o.material.dispose();
    });
    weave.dispose();
    paper.dispose();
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
