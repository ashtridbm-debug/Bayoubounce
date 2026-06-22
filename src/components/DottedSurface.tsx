"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
};

function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return !!gl;
  } catch {
    return false;
  }
}

export function DottedSurface({ className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  useEffect(() => {
    if (supported !== true) return;
    const container = containerRef.current;
    if (!container) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");

        const SEPARATION = 150;
        const AMOUNTX = 40;
        const AMOUNTY = 60;

        const getSize = () => ({
          width: container.clientWidth,
          height: container.clientHeight,
        });

        const { width: initialW, height: initialH } = getSize();

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
          55,
          initialW / Math.max(initialH, 1),
          1,
          10000
        );
        camera.position.set(0, 355, 1220);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
        });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(initialW, initialH);
        renderer.setClearColor(0x000000, 0);

        container.appendChild(renderer.domElement);

        const positions: number[] = [];
        const colors: number[] = [];

        for (let ix = 0; ix < AMOUNTX; ix++) {
          for (let iy = 0; iy < AMOUNTY; iy++) {
            const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
            const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
            positions.push(x, 0, z);
            colors.push(0, 0, 0);
          }
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(positions, 3)
        );
        geometry.setAttribute(
          "color",
          new THREE.Float32BufferAttribute(colors, 3)
        );

        const material = new THREE.PointsMaterial({
          size: 8,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          sizeAttenuation: true,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        let count = 0;
        let animationId = 0;

        const animate = () => {
          animationId = requestAnimationFrame(animate);
          const posAttr = geometry.attributes.position;
          const posArr = posAttr.array as Float32Array;
          let i = 0;
          for (let ix = 0; ix < AMOUNTX; ix++) {
            for (let iy = 0; iy < AMOUNTY; iy++) {
              const index = i * 3;
              posArr[index + 1] =
                Math.sin((ix + count) * 0.3) * 50 +
                Math.sin((iy + count) * 0.5) * 50;
              i++;
            }
          }
          posAttr.needsUpdate = true;
          renderer.render(scene, camera);
          count += 0.1;
        };

        animate();

        const handleResize = () => {
          const { width, height } = getSize();
          if (!width || !height) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };

        const ro = new ResizeObserver(handleResize);
        ro.observe(container);

        cleanup = () => {
          cancelAnimationFrame(animationId);
          ro.disconnect();
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch (err) {
        // WebGL context creation or Three.js failed — silently fall back to no animation
        if (process.env.NODE_ENV === "development") {
          console.warn("DottedSurface disabled:", err);
        }
      }
    })();

    return () => {
      cleanup?.();
    };
  }, [supported]);

  if (supported === false) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        className ?? ""
      }`}
    />
  );
}
