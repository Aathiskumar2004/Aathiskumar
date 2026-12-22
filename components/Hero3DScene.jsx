"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ *
 *  Hero3DScene
 *  A stack of three glowing layers (Frontend / API / Database) with
 *  data packets travelling between them. It sits behind the hero,
 *  centred on whatever element you pass as `anchorRef`, and reacts to
 *  mouse movement and page scroll.
 *
 *  Tweak the constants below to change size, speed and colours.
 * ------------------------------------------------------------------ */

const FOV = 40;
const CAMERA_Z = 12;
const PLATE = 5; // width / depth of each layer (scene units)
const LAYER_GAP = 1.5; // vertical distance between layers
const SIZE_VS_ANCHOR = 1.0; // stack width relative to the anchor element
const BASE_ROT_X = 0.52; // resting tilt (radians)
const BASE_ROT_Y = -0.62;

const COLORS = {
  frontend: 0x7dd3fc, // sky-300
  backend: 0xc4b5fd, // violet-300
  database: 0xa5b4fc, // indigo-300
  packet: 0xe0f2fe, // sky-100
};

// Node positions (x, z) on each layer: top = frontend, middle = API, bottom = database
const NODES = [
  [[-1.5, -1.3], [1.4, -1.5], [-1.2, 1.4], [1.6, 1.2]],
  [[-1.8, -0.4], [0.2, -1.6], [1.7, 0.3], [-0.3, 1.5]],
  [[-1.4, -1.5], [1.5, -1.0], [0.1, 0.2], [-1.0, 1.6]],
];

export default function Hero3DScene({ anchorRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If WebGL is unavailable, skip the scene silently – the hero still works.
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, CAMERA_Z);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    const group = new THREE.Group();
    scene.add(group);

    /* ---------- Layers ---------- */
    const layerColors = [COLORS.frontend, COLORS.backend, COLORS.database];
    const plateGeo = track(new THREE.BoxGeometry(PLATE, 0.06, PLATE));
    const edgesGeo = track(new THREE.EdgesGeometry(plateGeo));
    const nodeGeo = track(new THREE.SphereGeometry(0.09, 16, 16));
    const haloGeo = track(new THREE.SphereGeometry(0.22, 16, 16));

    layerColors.forEach((color, l) => {
      const layer = new THREE.Group();
      layer.position.y = (1 - l) * LAYER_GAP;

      const fill = new THREE.Mesh(
        plateGeo,
        track(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.05, depthWrite: false }))
      );
      const edges = new THREE.LineSegments(
        edgesGeo,
        track(new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.7 }))
      );
      const grid = new THREE.GridHelper(PLATE, 10, color, color);
      grid.position.y = 0.031;
      grid.material.transparent = true;
      grid.material.opacity = 0.16;
      grid.material.depthWrite = false;
      track(grid.geometry);
      track(grid.material);

      const nodeMat = track(new THREE.MeshBasicMaterial({ color }));
      const haloMat = track(
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.14, depthWrite: false })
      );
      NODES[l].forEach(([x, z]) => {
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        const halo = new THREE.Mesh(haloGeo, haloMat);
        node.position.set(x, 0.1, z);
        halo.position.copy(node.position);
        layer.add(node, halo);
      });

      layer.add(fill, edges, grid);
      group.add(layer);
    });

    /* ---------- Connectors + data packets ---------- */
    const nodePoint = (l, i) => {
      const [x, z] = NODES[l][i];
      return new THREE.Vector3(x, (1 - l) * LAYER_GAP + 0.1, z);
    };

    const linePositions = [];
    const packets = [];
    // Each trail is a single draw call with a fading vertex colour.
    const orbitTrails = [COLORS.frontend, COLORS.backend].map((color, i) => {
      const plane = new THREE.Group();
      plane.rotation.z = i ? -0.38 : 0.38;
      group.add(plane);
      const rotor = new THREE.Group();
      plane.add(rotor);
      const radius = 3.66 + i * 0.16;
      const points = [];
      const shades = [];
      const tint = new THREE.Color(color);
      for (let j = 0; j <= 96; j++) {
        const u = j / 96;
        const angle = (i ? -1 : 1) * u * 2.8;
        points.push(new THREE.Vector3(radius * Math.cos(angle), 0, radius * Math.sin(angle)));
        shades.push(...tint.clone().multiplyScalar((1 - u) ** 3).toArray());
      }
      const arc = track(new THREE.BufferGeometry().setFromPoints(points));
      arc.setAttribute("color", new THREE.Float32BufferAttribute(shades, 3));
      rotor.add(new THREE.Line(arc, track(new THREE.LineBasicMaterial({
        vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      }))));
      const beacon = new THREE.Mesh(nodeGeo, track(new THREE.MeshBasicMaterial({ color })));
      beacon.position.x = radius;
      beacon.add(new THREE.Mesh(haloGeo, track(new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: 0.16, depthWrite: false,
      }))));
      rotor.add(beacon);
      rotor.rotation.y = i * Math.PI;
      return rotor;
    });

    const packetGeo = track(new THREE.SphereGeometry(0.06, 12, 12));
    const packetMat = track(new THREE.MeshBasicMaterial({ color: COLORS.packet }));

    for (let l = 0; l < 2; l++) {
      for (let i = 0; i < NODES[l].length; i++) {
        const a = nodePoint(l, i);
        const b = nodePoint(l + 1, i);
        linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);

        const goingDown = (l + i) % 2 === 0; // alternate request / response direction
        const mesh = new THREE.Mesh(packetGeo, packetMat);
        group.add(mesh);
        packets.push({
          mesh,
          from: goingDown ? a : b,
          to: goingDown ? b : a,
          speed: 0.16 + Math.random() * 0.12,
          offset: Math.random(),
        });
      }
    }

    const linkGeo = track(new THREE.BufferGeometry());
    linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    group.add(
      new THREE.LineSegments(
        linkGeo,
        track(new THREE.LineBasicMaterial({ color: COLORS.frontend, transparent: true, opacity: 0.22 }))
      )
    );

    /* ---------- Background dust ---------- */
    const DUST = 140;
    const dustPositions = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 16;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const dustGeo = track(new THREE.BufferGeometry());
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(
      dustGeo,
      track(
        new THREE.PointsMaterial({
          color: COLORS.frontend,
          size: 0.035,
          transparent: true,
          opacity: 0.45,
          depthWrite: false,
        })
      )
    );
    scene.add(dust);

    /* ---------- Layout: size the canvas and centre the stack on the anchor ---------- */
    const anchorPos = new THREE.Vector3();
    let lastW = 0;
    let lastH = 0;

    const placeAnchor = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;

      let ndcX = 0.45;
      let ndcY = 0;
      let anchorW = w * 0.4;
      const anchor = anchorRef && anchorRef.current;
      if (anchor) {
        const a = anchor.getBoundingClientRect();
        const m = mount.getBoundingClientRect();
        ndcX = ((a.left + a.width / 2 - m.left) / m.width) * 2 - 1;
        ndcY = -(((a.top + a.height / 2 - m.top) / m.height) * 2 - 1);
        anchorW = a.width;
      }

      camera.updateMatrixWorld();
      const dir = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      anchorPos.copy(camera.position).addScaledVector(dir, dist);

      const pxPerUnit = h / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAMERA_Z);
      group.scale.setScalar((anchorW * SIZE_VS_ANCHOR) / pxPerUnit / PLATE);
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      if (w !== lastW || h !== lastH) {
        lastW = w;
        lastH = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      placeAnchor();
    };

    /* ---------- Interaction ---------- */
    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    /* ---------- Render ---------- */
    const renderStatic = () => {
      group.rotation.set(BASE_ROT_X, BASE_ROT_Y, 0);
      group.position.copy(anchorPos);
      packets.forEach((p) => p.mesh.position.lerpVectors(p.from, p.to, 0.5));
      renderer.render(scene, camera);
    };

    let raf = 0;
    let frameCount = 0;
    const startTime = performance.now();

    const frame = (now) => {
      const t = (now - startTime) / 1000;
      smooth.x += (pointer.x - smooth.x) * 0.05;
      smooth.y += (pointer.y - smooth.y) * 0.05;
      const scrollY = window.scrollY;

      group.rotation.y = BASE_ROT_Y + Math.sin(t * 0.25) * 0.12 + smooth.x * 0.3 + scrollY * 0.0008;
      group.rotation.x = BASE_ROT_X + smooth.y * 0.12 - scrollY * 0.0002;
      group.position.copy(anchorPos);
      group.position.y += Math.sin(t * 0.6) * 0.08;

      packets.forEach((p) => {
        const k = (t * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.from, p.to, k);
        p.mesh.scale.setScalar(0.5 + Math.sin(k * Math.PI) * 0.9);
      });

      orbitTrails[0].rotation.y = t * 0.55;
      orbitTrails[1].rotation.y = Math.PI - t * 0.42;
      dust.rotation.y = t * 0.015 + smooth.x * 0.05;

      // Re-check the anchor now and then in case fonts or layout shifted it
      if (++frameCount % 90 === 0) placeAnchor();

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderStatic();
    });
    resizeObserver.observe(mount);
    const settleTimer = setTimeout(() => {
      placeAnchor();
      if (reduceMotion) renderStatic();
    }, 800);

    let visibilityObserver = null;
    if (reduceMotion) {
      renderStatic();
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      // Only animate while the hero is on screen
      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      });
      visibilityObserver.observe(mount);
    }

    // Gentle fade-in once the first frame is ready
    const fadeRaf = requestAnimationFrame(() => {
      mount.style.opacity = "1";
    });

    return () => {
      stop();
      cancelAnimationFrame(fadeRaf);
      clearTimeout(settleTimer);
      resizeObserver.disconnect();
      if (visibilityObserver) visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, [anchorRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-0 transition-opacity duration-1000"
    />
  );
}
