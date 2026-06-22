"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LaptopScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    // renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // scene + camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0.8, 4.5);

    // lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const yellowLight = new THREE.PointLight(0xf5e642, 3, 8);
    yellowLight.position.set(2, 2, 2);
    scene.add(yellowLight);

    const blueLight = new THREE.PointLight(0x3a6cf4, 2, 8);
    blueLight.position.set(-2, 1, 1);
    scene.add(blueLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.6);
    rimLight.position.set(0, 3, -3);
    scene.add(rimLight);

    // materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0d1526,
      metalness: 0.9,
      roughness: 0.2,
    });
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x050a14,
      metalness: 0.1,
      roughness: 0.5,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xf5e642,
      transparent: true,
      opacity: 0.85,
    });
    const keyMat = new THREE.MeshStandardMaterial({
      color: 0x1a2a44,
      metalness: 0.5,
      roughness: 0.6,
    });

    const laptop = new THREE.Group();

    // ── base (keyboard deck) ──
    const baseGeo = new THREE.BoxGeometry(2.8, 0.08, 2);
    const base = new THREE.Mesh(baseGeo, bodyMat);
    base.position.y = 0;
    laptop.add(base);

    // ── lid (screen back) ──
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.04, -1);

    const lidGeo = new THREE.BoxGeometry(2.8, 0.06, 1.9);
    const lid = new THREE.Mesh(lidGeo, bodyMat);
    lid.position.set(0, 0.95, 0.95);
    lid.rotation.x = -Math.PI * 0.38;
    lidGroup.add(lid);

    // screen bezel
    const bezelGeo = new THREE.BoxGeometry(2.62, 1.7, 0.04);
    const bezel = new THREE.Mesh(bezelGeo, bodyMat);
    bezel.position.set(0, 0.95, 0.94);
    bezel.rotation.x = -Math.PI * 0.38;
    lidGroup.add(bezel);

    // screen face
    const screenGeo = new THREE.BoxGeometry(2.44, 1.52, 0.01);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0.95, 0.965);
    screenMesh.rotation.x = -Math.PI * 0.38;
    lidGroup.add(screenMesh);

    laptop.add(lidGroup);

    // ── screen glow lines (fake code) ──
    const lineColors = [0xf5e642, 0x3a9cf4, 0xf5e642, 0x6affa0, 0xf5e642];
    for (let i = 0; i < 5; i++) {
      const lw = 0.3 + Math.random() * 1.1;
      const lineGeo = new THREE.BoxGeometry(lw, 0.04, 0.005);
      const lineMat = new THREE.MeshBasicMaterial({
        color: lineColors[i],
        transparent: true,
        opacity: 0.7,
      });
      const line = new THREE.Mesh(lineGeo, lineMat);
      const xOff = -1.1 + lw / 2 + Math.random() * 0.2;
      line.position.set(xOff, 0.95 + 0.5 - i * 0.22, 0.97);
      line.rotation.x = -Math.PI * 0.38;
      lidGroup.add(line);
    }

    // ── keyboard keys (simplified grid) ──
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 12; col++) {
        const keyGeo = new THREE.BoxGeometry(0.17, 0.04, 0.15);
        const key = new THREE.Mesh(keyGeo, keyMat);
        key.position.set(-1.1 + col * 0.19, 0.07, 0.3 + row * 0.19);
        laptop.add(key);
      }
    }

    // ── trackpad ──
    const padGeo = new THREE.BoxGeometry(0.8, 0.02, 0.5);
    const padMat = new THREE.MeshStandardMaterial({
      color: 0x162035,
      metalness: 0.7,
      roughness: 0.3,
    });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.set(0, 0.05, -0.4);
    laptop.add(pad);

    // ── screen glow plane ──
    const glowGeo = new THREE.PlaneGeometry(2.44, 1.52);
    const glowPlane = new THREE.Mesh(glowGeo, glowMat);
    glowPlane.position.set(0, 0.95, 0.968);
    glowPlane.rotation.x = -Math.PI * 0.38;
    lidGroup.add(glowPlane);
    glowPlane.visible = false; // will pulse via opacity

    laptop.rotation.y = 0.3;
    laptop.position.y = -0.3;
    scene.add(laptop);

    // ── floating particles ──
    const particleCount = 60;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf5e642,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // mouse tracking
    let targetRotY = 0.3;
    let targetRotX = 0;
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = 0.3 + nx * 0.3;
      targetRotX = ny * 0.15;
    };
    window.addEventListener("mousemove", onMouseMove);

    // resize
    const onResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    // animate
    let frame = 0;
    let animId: number;
    const tick = () => {
      animId = requestAnimationFrame(tick);
      frame++;

      // smooth rotation follow mouse
      laptop.rotation.y += (targetRotY - laptop.rotation.y) * 0.04;
      laptop.rotation.x += (targetRotX - laptop.rotation.x) * 0.04;

      // gentle float
      laptop.position.y = -0.3 + Math.sin(frame * 0.012) * 0.08;

      // yellow light pulse
      yellowLight.intensity = 2.5 + Math.sin(frame * 0.03) * 0.8;

      // rotate particles slowly
      particles.rotation.y += 0.001;
      particles.rotation.x += 0.0003;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full"
      style={{ minHeight: "420px" }}
    />
  );
}
