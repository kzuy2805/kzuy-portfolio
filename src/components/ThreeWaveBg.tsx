import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Sleek Three.js 3D Interactive Wave Field (Point-Cloud Ocean) + Soft Aurora Glow.
 * Clearly visible 3D depth & smooth wave motion reacting to mouse + scroll,
 * while remaining ordered, clean, and easy on the eyes for HR.
 */
export default function ThreeWaveBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 5.2, 14.5);
    camera.lookAt(0, -1.0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ================= 3D INTERACTIVE WAVE POINT-CLOUD =================
    const COLS = 56;
    const ROWS = 28;
    const COUNT = COLS * ROWS;
    const SEPARATION = 0.72;

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const colorTeal = new THREE.Color('#005A70');
    const colorCyan = new THREE.Color('#06b6d4');
    const colorIndigo = new THREE.Color('#4f46e5');
    const tempColor = new THREE.Color();

    let idx = 0;
    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        const x = (ix - COLS / 2) * SEPARATION;
        const z = (iz - ROWS / 2) * SEPARATION;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;

        // Smooth horizontal gradient from Teal -> Cyan -> Indigo
        const u = ix / (COLS - 1);
        if (u < 0.5) {
          tempColor.lerpColors(colorTeal, colorCyan, u * 2);
        } else {
          tempColor.lerpColors(colorCyan, colorIndigo, (u - 0.5) * 2);
        }
        colors[idx * 3] = tempColor.r;
        colors[idx * 3 + 1] = tempColor.g;
        colors[idx * 3 + 2] = tempColor.b;
        idx++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Crisp circular glowing dot texture
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const ctx = dotCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.85)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const dotTexture = new THREE.CanvasTexture(dotCanvas);

    const material = new THREE.PointsMaterial({
      size: 0.22,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const wavePoints = new THREE.Points(geometry, material);
    wavePoints.position.y = -2.2;
    scene.add(wavePoints);

    // Subtle floating 3D Glass Torus Ring in upper-right hero area for extra depth
    const ringGeo = new THREE.TorusGeometry(2.6, 0.035, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#0891b2',
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.position.set(7.5, 2.8, -3.5);
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.9, 0.028, 16, 80);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: '#6366f1',
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.position.set(7.5, 2.8, -3.5);
    scene.add(ring2);

    // Mouse & Scroll Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let scrollOffset = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0025;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Update 3D Wave Ocean heights
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      let p = 0;
      for (let ix = 0; ix < COLS; ix++) {
        for (let iz = 0; iz < ROWS; iz++) {
          const y =
            Math.sin((ix + t * 2.2) * 0.28) * 0.75 +
            Math.cos((iz + t * 1.8) * 0.34) * 0.65 +
            Math.sin((ix * 0.15 + iz * 0.15 + t * 1.4)) * 0.35;
          arr[p * 3 + 1] = y;
          p++;
        }
      }
      posAttr.needsUpdate = true;

      // Smooth camera parallax + scroll glide
      camera.position.x = mouseX * 2.2;
      camera.position.y = 5.2 - mouseY * 1.1;
      camera.lookAt(0, -1.2 - scrollOffset * 0.4, 0);

      // Smooth orbital rings
      ring1.rotation.x = t * 0.35 + mouseY * 0.4;
      ring1.rotation.y = t * 0.25 + mouseX * 0.4;
      ring2.rotation.x = -t * 0.42 + mouseY * 0.3;
      ring2.rotation.z = t * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      geometry.dispose();
      material.dispose();
      dotTexture.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Crisp bright base with soft pastel aurora accents */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 15% 10%, rgba(14, 165, 233, 0.14), transparent 65%), radial-gradient(ellipse 65% 45% at 88% 20%, rgba(99, 102, 241, 0.12), transparent 65%), linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        }}
      />
      <div ref={containerRef} aria-hidden="true" className="absolute inset-0" />
    </div>
  );
}
