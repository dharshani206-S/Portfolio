"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";

export default function HeroScene3D() {
  const bgCanvasRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  // Subtle 3D WebGL particle & orbital halo behind the portrait (never obscuring the face)
  useEffect(() => {
    const container = bgCanvasRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const haloGroup = new THREE.Group();
    scene.add(haloGroup);

    // Outer subtle navy & pearl orbital rings behind portrait
    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x112240,
      roughness: 0.3,
      metalness: 0.75,
      transparent: true,
      opacity: 0.35,
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce6f5,
      roughness: 0.2,
      metalness: 0.3,
      transparent: true,
      opacity: 0.55,
    });

    const ring1Geo = new THREE.TorusGeometry(2.65, 0.022, 16, 120);
    const ring1 = new THREE.Mesh(ring1Geo, navyMat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 8;
    haloGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.95, 0.018, 16, 120);
    const ring2 = new THREE.Mesh(ring2Geo, pearlMat);
    ring2.rotation.x = -Math.PI / 2.8;
    ring2.rotation.z = Math.PI / 5;
    haloGroup.add(ring2);

    // Floating background particles
    const particleCount = 75;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x1d3557,
      size: 0.055,
      transparent: true,
      opacity: 0.38,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    const startTime = performance.now();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      ring1.rotation.z = elapsed * 0.12;
      ring2.rotation.y = -elapsed * 0.1;
      haloGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.15;
      particles.rotation.y = elapsed * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      ring1Geo.dispose();
      ring2Geo.dispose();
      navyMat.dispose();
      pearlMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setTilt({
      rx: ((y - cy) / cy) * -9,
      ry: ((x - cx) / cx) * 9,
      gx: (x / rect.width) * 100,
      gy: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[450px] flex items-center justify-center overflow-hidden">
      {/* Subtle 3D WebGL Background Halo */}
      <div
        ref={bgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Crisp 3D Interactive Portrait Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(${tilt.active ? 1.02 : 1}, ${tilt.active ? 1.02 : 1}, 1)`,
          transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 w-[230px] sm:w-[290px] lg:w-[310px] aspect-[4/4.5] cursor-pointer"
      >
        {/* 3D Navy Depth Backing Plate */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-24px) rotate(4deg)" }}
          className="absolute inset-2 rounded-[28px] navy-3d-card opacity-90"
        />

        {/* Pearl-White Beveled Frame */}
        <div
          style={{ transform: "translateZ(0px)" }}
          className="relative w-full h-full rounded-[28px] pearl-glass p-2.5 shadow-2xl"
        >
          <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#e8eef7] border border-[#0a192f]/10">
            <Image
              src="/dharshani-profile.png"
              alt="Dharshani Sivapakasam"
              fill
              sizes="(max-width: 640px) 270px, 310px"
              className="object-cover object-top"
              priority
            />

            {/* Subtle specular pearl sheen on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 0.55 : 0,
                background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.45), transparent 72%)`,
              }}
            />

            {/* Soft navy bottom edge vignette for polish */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a192f]/25 to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
