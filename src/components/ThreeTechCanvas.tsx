import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeTechCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 16;

    // Renderer (transparent so light pastel bg shines through)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ================= 1. 3D PARTICLE CONSTELLATION =================
    const PARTICLE_COUNT = 85;
    const BOUNDS_X = 18;
    const BOUNDS_Y = 11;
    const BOUNDS_Z = 9;
    const CONNECT_DIST = 3.8;

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const velocities: Array<{ x: number; y: number; z: number }> = [];

    const palette = [
      new THREE.Color('#005A70'), // Brand deep teal
      new THREE.Color('#0891b2'), // Cyan 600
      new THREE.Color('#0284c7'), // Sky 600
      new THREE.Color('#4f46e5'), // Indigo 600
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * BOUNDS_X * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS_Y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * BOUNDS_Z * 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      velocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Create a crisp circular sprite texture for particles
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const ctx = spriteCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.85)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(spriteCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.28,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particlesMesh);

    // Dynamic Connection Lines
    const maxSegments = (PARTICLE_COUNT * (PARTICLE_COUNT - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: '#0891b2',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(linesMesh);

    // ================= 2. FLOATING 3D WIREFRAME SHAPES =================
    const icoGeo = new THREE.IcosahedronGeometry(2.3, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: '#0891b2',
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    icosahedron.position.set(8.8, 3.8, -3.5);
    rootGroup.add(icosahedron);

    const torusGeo = new THREE.TorusGeometry(1.8, 0.45, 12, 32);
    const torusMat = new THREE.MeshBasicMaterial({
      color: '#4f46e5',
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(-9.2, -3.4, -2.5);
    rootGroup.add(torus);

    const octaGeo = new THREE.OctahedronGeometry(1.5, 0);
    const octaMat = new THREE.MeshBasicMaterial({
      color: '#005A70',
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const octahedron = new THREE.Mesh(octaGeo, octaMat);
    octahedron.position.set(-7.5, 4.6, -4.5);
    rootGroup.add(octahedron);

    // ================= 3. MOUSE & SCROLL INTERACTION =================
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let targetScrollY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      targetScrollY = window.scrollY * 0.0012;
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

    // ================= 4. ANIMATION LOOP =================
    let animFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth lerp mouse parallax
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      rootGroup.rotation.y = currentMouseX * 0.18 + t * 0.025;
      rootGroup.rotation.x = currentMouseY * 0.12 + targetScrollY * 0.4;

      // Animate floating wireframes
      icosahedron.rotation.x = t * 0.22;
      icosahedron.rotation.y = t * 0.28;
      icosahedron.position.y = 3.8 + Math.sin(t * 0.9) * 0.45;

      torus.rotation.x = t * 0.26;
      torus.rotation.z = t * 0.18;
      torus.position.y = -3.4 + Math.cos(t * 0.8) * 0.5;

      octahedron.rotation.y = -t * 0.35;
      octahedron.rotation.z = t * 0.2;
      octahedron.position.y = 4.6 + Math.sin(t * 1.1 + 1) * 0.35;

      // Update particle drift
      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        arr[ix] += velocities[i].x;
        arr[ix + 1] += velocities[i].y;
        arr[ix + 2] += velocities[i].z;

        if (arr[ix] > BOUNDS_X || arr[ix] < -BOUNDS_X) velocities[i].x *= -1;
        if (arr[ix + 1] > BOUNDS_Y || arr[ix + 1] < -BOUNDS_Y) velocities[i].y *= -1;
        if (arr[ix + 2] > BOUNDS_Z || arr[ix + 2] < -BOUNDS_Z) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Recompute constellation lines
      let vertexIdx = 0;
      const distSqLimit = CONNECT_DIST * CONNECT_DIST;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ax = arr[i * 3];
        const ay = arr[i * 3 + 1];
        const az = arr[i * 3 + 2];

        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const bx = arr[j * 3];
          const by = arr[j * 3 + 1];
          const bz = arr[j * 3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const dSq = dx * dx + dy * dy + dz * dz;

          if (dSq < distSqLimit) {
            linePositions[vertexIdx++] = ax;
            linePositions[vertexIdx++] = ay;
            linePositions[vertexIdx++] = az;
            linePositions[vertexIdx++] = bx;
            linePositions[vertexIdx++] = by;
            linePositions[vertexIdx++] = bz;
          }
        }
      }

      lineGeo.setDrawRange(0, vertexIdx / 3);
      (lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      particleGeo.dispose();
      particleMat.dispose();
      particleTexture.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      octaGeo.dispose();
      octaMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
