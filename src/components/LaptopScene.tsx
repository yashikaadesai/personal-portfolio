"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function buildCodeCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext("2d")!;

  // editor background
  ctx.fillStyle = "#0d1117";
  ctx.fillRect(0, 0, 640, 400);

  // top chrome bar
  ctx.fillStyle = "#161b22";
  ctx.fillRect(0, 0, 640, 30);

  // traffic-light dots
  [["#ff5f57", 16], ["#ffbd2e", 36], ["#28ca41", 56]].forEach(([color, x]) => {
    ctx.beginPath();
    ctx.arc(x as number, 15, 5, 0, Math.PI * 2);
    ctx.fillStyle = color as string;
    ctx.fill();
  });

  // file tab
  ctx.font = "11px 'Courier New', monospace";
  ctx.fillStyle = "#8b949e";
  ctx.textAlign = "center";
  ctx.fillText("portfolio.tsx", 320, 20);
  ctx.textAlign = "left";

  const FONT = "13px 'Courier New', monospace";
  ctx.font = FONT;
  const LH = 22; // line height
  let y = 62;

  function token(text: string, color: string, x: number): number {
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    return ctx.measureText(text).width;
  }

  function lineNum(n: number) {
    ctx.fillStyle = "#3d4451";
    ctx.fillText(String(n).padStart(2, " "), 10, y);
  }

  // line 1
  lineNum(1); token("// yashika.desai", "#5c6370", 38); y += LH;
  // line 2
  lineNum(2); y += LH;
  // line 3
  lineNum(3); {
    let x = 38;
    x += token("const ", "#c792ea", x);
    x += token("stack", "#82aaff", x);
    x += token(" = [", "#abb2bf", x);
  } y += LH;
  // line 4
  lineNum(4); token("  'TypeScript',", "#c3e88d", 38); y += LH;
  // line 5
  lineNum(5); token("  'React', 'Python',", "#c3e88d", 38); y += LH;
  // line 6
  lineNum(6); token("]", "#abb2bf", 38); y += LH;
  // line 7
  lineNum(7); y += LH;
  // line 8
  lineNum(8); {
    let x = 38;
    x += token("export ", "#c792ea", x);
    x += token("const ", "#c792ea", x);
    x += token("work", "#82aaff", x);
    x += token(" = {", "#abb2bf", x);
  } y += LH;
  // line 9
  lineNum(9); {
    let x = 38;
    x += token("  current: ", "#abb2bf", x);
    x += token("'Ludus'", "#c3e88d", x);
    token(",", "#abb2bf", x);
  } y += LH;
  // line 10
  lineNum(10); {
    let x = 38;
    x += token("  award: ", "#abb2bf", x);
    token("'Amazon Sigma Award'", "#c3e88d", x);
  } y += LH;
  // line 11
  lineNum(11); token("}", "#abb2bf", 38); y += LH;
  // line 12
  lineNum(12); y += LH;
  // line 13
  lineNum(13); {
    let x = 38;
    x += token("function ", "#82aaff", x);
    x += token("Portfolio", "#ffcb6b", x);
    token("() {", "#abb2bf", x);
  } y += LH;
  // line 14
  lineNum(14); {
    let x = 38;
    x += token("  return ", "#c792ea", x);
    token("<App />", "#f07178", x);
  } y += LH;
  // line 15
  lineNum(15); token("}", "#abb2bf", 38); y += LH;
  // cursor blink (static)
  ctx.fillStyle = "rgba(245,230,66,0.85)";
  ctx.fillRect(38, y - 17, 8, 16);

  return canvas;
}

export default function LaptopScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 1.1, 5.2);
    camera.lookAt(0, 0.3, 0);

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const yellow = new THREE.PointLight(0xf5e642, 3.5, 10);
    yellow.position.set(2.5, 2.5, 2);
    scene.add(yellow);
    const blue = new THREE.PointLight(0x3a6cf4, 2, 10);
    blue.position.set(-2.5, 1, 1);
    scene.add(blue);
    const rim = new THREE.DirectionalLight(0xffffff, 0.5);
    rim.position.set(0, 4, -3);
    scene.add(rim);
    // screen glow light
    const screenGlow = new THREE.PointLight(0x82aaff, 1.2, 4);
    screenGlow.position.set(0, 1.2, 0.8);
    scene.add(screenGlow);

    // materials
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0d1526, metalness: 0.88, roughness: 0.18 });
    const keyMat  = new THREE.MeshStandardMaterial({ color: 0x1a2a44, metalness: 0.5,  roughness: 0.6  });
    const padMat  = new THREE.MeshStandardMaterial({ color: 0x162035, metalness: 0.7,  roughness: 0.3  });

    // canvas texture for screen
    const codeCanvas = buildCodeCanvas();
    const codeTex = new THREE.CanvasTexture(codeCanvas);
    const screenMat = new THREE.MeshBasicMaterial({ map: codeTex });

    const laptop = new THREE.Group();

    // ── BASE ──
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.11, 2.0), bodyMat);
    laptop.add(base); // top surface at y = 0.055

    // ── KEYS ──
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 12; col++) {
        const key = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.04, 0.14), keyMat);
        key.position.set(-1.1 + col * 0.195, 0.075, 0.22 + row * 0.18);
        laptop.add(key);
      }
    }

    // ── TRACKPAD ──
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.02, 0.55), padMat);
    pad.position.set(0, 0.065, -0.42);
    laptop.add(pad);

    // ── LID (pivot at hinge — back-top of base) ──
    const LID_H = 1.92;
    const LID_W = 3.0;
    const LID_D = 0.065;

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.055, -1.0); // hinge: back edge, top surface
    laptop.add(lidPivot);

    // Lid back shell — extends upward from pivot (center at half height)
    const lidBack = new THREE.Mesh(new THREE.BoxGeometry(LID_W, LID_H, LID_D), bodyMat);
    lidBack.position.set(0, LID_H / 2, 0);
    lidPivot.add(lidBack);

    // Bezel (front face frame, slightly proud of lid)
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(LID_W - 0.14, LID_H - 0.10, 0.04), bodyMat);
    bezel.position.set(0, LID_H / 2 + 0.02, LID_D / 2 + 0.008);
    lidPivot.add(bezel);

    // Screen face with code texture
    const SCR_W = LID_W - 0.36;
    const SCR_H = LID_H - 0.28;
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), screenMat);
    screenMesh.position.set(0, LID_H / 2 + 0.01, LID_D / 2 + 0.032);
    lidPivot.add(screenMesh);

    // Tilt lid: positive x tilts top slightly away from camera (natural open position)
    lidPivot.rotation.x = 0.28;

    laptop.rotation.y = 0.35;
    laptop.position.y = -0.4;
    scene.add(laptop);

    // ── PARTICLES ──
    const cnt = 70;
    const pos = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xf5e642, size: 0.035, transparent: true, opacity: 0.45 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // mouse tracking
    let targetY = 0.35, targetX = 0;
    const onMouse = (e: MouseEvent) => {
      targetY = 0.35 + ((e.clientX / window.innerWidth) - 0.5) * 0.45;
      targetX = ((e.clientY / window.innerHeight) - 0.5) * 0.18;
    };
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      const nw = mount.clientWidth, nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let frame = 0, animId: number;
    const tick = () => {
      animId = requestAnimationFrame(tick);
      frame++;
      laptop.rotation.y += (targetY - laptop.rotation.y) * 0.04;
      laptop.rotation.x += (targetX - laptop.rotation.x) * 0.04;
      laptop.position.y = -0.4 + Math.sin(frame * 0.012) * 0.09;
      yellow.intensity = 3 + Math.sin(frame * 0.028) * 0.7;
      screenGlow.intensity = 1.0 + Math.sin(frame * 0.04) * 0.3;
      particles.rotation.y += 0.0008;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      codeTex.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" style={{ minHeight: "460px" }} />;
}
