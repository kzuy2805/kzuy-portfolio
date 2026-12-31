import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WAVE_VERTEX_SHADER = `
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_pixelRatio;
  attribute float a_scale;
  attribute vec3 a_color;

  varying vec3 v_color;
  varying float v_alpha;

  void main() {
    vec3 pos = position;

    // Multi-layered silky 3D ocean waves
    float wave1 = sin(pos.x * 0.24 + u_time * 0.85) * 0.72;
    float wave2 = cos(pos.z * 0.28 + u_time * 0.70) * 0.58;
    float wave3 = sin((pos.x * 0.16 + pos.z * 0.18) + u_time * 0.55) * 0.36;

    // Subtle interactive ripple driven by cursor
    vec2 mouseWorld = u_mouse * vec2(12.0, 7.0);
    float distMouse = length(pos.xz - mouseWorld);
    float ripple = exp(-distMouse * 0.22) * sin(distMouse * 1.4 - u_time * 3.0) * 0.45;

    float height = wave1 + wave2 + wave3 + ripple;
    pos.y += height;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Depth-aware size & crest brightness
    float depth = -mvPosition.z;
    float crest = smoothstep(-1.4, 1.6, height);
    gl_PointSize = (a_scale * (1.0 + crest * 0.55) * 52.0 * u_pixelRatio) / max(depth, 1.0);

    // Distance fog fade into luminous horizon
    float fogFade = smoothstep(34.0, 10.0, depth);
    v_alpha = (0.28 + crest * 0.55) * fogFade;
    v_color = mix(a_color, vec3(0.03, 0.57, 0.70), crest * 0.35);
  }
`;

const WAVE_FRAGMENT_SHADER = `
  varying vec3 v_color;
  varying float v_alpha;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    // Soft glowing pearl-core sphere falloff
    float core = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(v_color, core * v_alpha);
  }
`;

export default function ThreeWaveBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 5.4, 15.0);
    camera.lookAt(0, -1.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ================= 1. GPU GLSL 3D SILK WAVE FIELD =================
    const COLS = 68;
    const ROWS = 36;
    const COUNT = COLS * ROWS;
    const SEP = 0.62;

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);

    const cDeepTeal = new THREE.Color('#005A70');
    const cCyan = new THREE.Color('#0891b2');
    const cSky = new THREE.Color('#0284c7');
    const cIndigo = new THREE.Color('#4f46e5');
    const tmp = new THREE.Color();

    let idx = 0;
    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        positions[idx * 3] = (ix - COLS / 2) * SEP;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (iz - ROWS / 2) * SEP;

        const u = ix / (COLS - 1);
        const v = iz / (ROWS - 1);
        if (u < 0.35) {
          tmp.lerpColors(cDeepTeal, cCyan, u / 0.35);
        } else if (u < 0.7) {
          tmp.lerpColors(cCyan, cSky, (u - 0.35) / 0.35);
        } else {
          tmp.lerpColors(cSky, cIndigo, (u - 0.7) / 0.3);
        }
        // Subtle depth tint
        tmp.offsetHSL(0, 0, (1 - v) * 0.05);

        colors[idx * 3] = tmp.r;
        colors[idx * 3 + 1] = tmp.g;
        colors[idx * 3 + 2] = tmp.b;

        scales[idx] = 0.75 + ((ix + iz) % 3) * 0.18;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute('a_color', new THREE.BufferAttribute(colors, 3));
    waveGeo.setAttribute('a_scale', new THREE.BufferAttribute(scales, 1));

    const waveUniforms = {
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2(0, 0) },
      u_pixelRatio: { value: dpr },
    };

    const waveMat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      uniforms: waveUniforms,
      transparent: true,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.position.y = -2.5;
    scene.add(wavePoints);

    // ================= 2. REALISTICALLY LIT 3D GLASSY SCULPTURE =================
    const ambientLight = new THREE.AmbientLight('#ffffff', 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#38bdf8', 2.2);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#818cf8', 1.8);
    rimLight.position.set(-10, -4, 6);
    scene.add(rimLight);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(7.6, 2.7, -3.2);
    scene.add(sculptureGroup);

    // Translucent frosted glass torus knot with real specular sheen
    const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.36, 128, 24);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: '#bae6fd',
      roughness: 0.18,
      metalness: 0.12,
      transmission: 0.65,
      thickness: 1.2,
      transparent: true,
      opacity: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Subtle crisp metallic orbital ring framing the sculpture
    const haloGeo = new THREE.TorusGeometry(2.65, 0.018, 16, 120);
    const haloMat = new THREE.MeshStandardMaterial({
      color: '#0891b2',
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      opacity: 0.35,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.x = Math.PI / 2.6;
    sculptureGroup.add(haloRing);

    // ================= 3. SMOOTH MOUSE & SCROLL INTERACTION =================
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      const nextDpr = Math.min(window.devicePixelRatio, 2);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(nextDpr);
      waveUniforms.u_pixelRatio.value = nextDpr;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.045;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.045;

      waveUniforms.u_time.value = t;
      waveUniforms.u_mouse.value.set(smoothMouseX, smoothMouseY);

      // Smooth camera glide
      const scrollNorm = Math.min(scrollY / 1600, 1.5);
      camera.position.x = smoothMouseX * 1.9;
      camera.position.y = 5.4 - smoothMouseY * 0.9 - scrollNorm * 0.6;
      camera.lookAt(0, -1.2 - scrollNorm * 0.5, 0);

      // Graceful sculpture motion
      knotMesh.rotation.x = t * 0.22 + smoothMouseY * 0.35;
      knotMesh.rotation.y = t * 0.3 + smoothMouseX * 0.45;
      haloRing.rotation.z = -t * 0.25;
      sculptureGroup.position.y = 2.7 + Math.sin(t * 0.85) * 0.28 - scrollNorm * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      waveGeo.dispose();
      waveMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Multi-stop pearlescent architectural canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 12% 8%, rgba(14, 165, 233, 0.13), transparent 62%), radial-gradient(ellipse 70% 50% at 88% 15%, rgba(99, 102, 241, 0.12), transparent 62%), radial-gradient(ellipse 60% 45% at 50% 95%, rgba(6, 182, 212, 0.10), transparent 60%), linear-gradient(180deg, #fafcff 0%, #f1f5f9 100%)',
        }}
      />
      <div ref={containerRef} aria-hidden="true" className="absolute inset-0" />
    </div>
  );
}
