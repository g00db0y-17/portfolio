import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated math helpers for zero GC inside render loop
const _dummyObj = new THREE.Object3D();

export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL from GPU renderer string only (never UA)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.6);

    // Mandatory studio reflections for dark metallic PBR surfaces
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm key + cool sky/ground fill + crisp lime rim accent
    const hemiLight = new THREE.HemisphereLight(0xb8c8d8, 0x0b0b0c, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.9);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb6ff4a, 2.2);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);

    // Composite architectural 3D sculpture (7 distinct parts across silhouette scales)
    const sculpture = new THREE.Group();
    sculpture.position.set(1.65, 0.1, -0.8);
    scene.add(sculpture);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x141416,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
    });
    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: 0x2a2a2e,
      metalness: 0.92,
      roughness: 0.48,
    });
    const matteGraphiteMat = new THREE.MeshStandardMaterial({
      color: 0x101012,
      metalness: 0.35,
      roughness: 0.76,
    });
    const limeAccentMat = new THREE.MeshStandardMaterial({
      color: 0xb6ff4a,
      emissive: 0x6ba818,
      emissiveIntensity: 0.65,
      metalness: 0.25,
      roughness: 0.25,
    });
    materialsToDispose.push(obsidianMat, brushedMetalMat, matteGraphiteMat, limeAccentMat);

    // 1. Primary silhouette: Outer chamfered ring frame
    const outerRingGeo = new THREE.TorusGeometry(2.05, 0.055, 24, 96);
    geometriesToDispose.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, obsidianMat);
    outerRing.rotation.x = Math.PI * 0.22;
    sculpture.add(outerRing);

    // 2. Secondary tilted brushed titanium gyroscope ring
    const midRingGeo = new THREE.TorusGeometry(1.52, 0.036, 20, 84);
    geometriesToDispose.push(midRingGeo);
    const midRing = new THREE.Mesh(midRingGeo, brushedMetalMat);
    midRing.rotation.set(-Math.PI * 0.3, Math.PI * 0.18, 0);
    sculpture.add(midRing);

    // 3. Thin electric lime precision accent ring
    const accentRingGeo = new THREE.TorusGeometry(1.16, 0.015, 16, 72);
    geometriesToDispose.push(accentRingGeo);
    const accentRing = new THREE.Mesh(accentRingGeo, limeAccentMat);
    accentRing.rotation.set(Math.PI * 0.4, -Math.PI * 0.15, 0);
    sculpture.add(accentRing);

    // 4. Sculpted beveled architectural monolith core (ExtrudeGeometry)
    const hexShape = new THREE.Shape();
    const radius = 0.72;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) hexShape.moveTo(x, y);
      else hexShape.lineTo(x, y);
    }
    hexShape.closePath();

    const coreExtrudeGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 3,
    });
    coreExtrudeGeo.center();
    geometriesToDispose.push(coreExtrudeGeo);
    const coreMesh = new THREE.Mesh(coreExtrudeGeo, obsidianMat);
    sculpture.add(coreMesh);

    // 5. Recessed matte inner prism frame
    const innerPrismGeo = new THREE.OctahedronGeometry(0.46, 0);
    geometriesToDispose.push(innerPrismGeo);
    const innerPrism = new THREE.Mesh(innerPrismGeo, matteGraphiteMat);
    innerPrism.position.z = 0.24;
    sculpture.add(innerPrism);

    // 6. Precision axial pins connecting frame
    const pinGeo = new THREE.CylinderGeometry(0.02, 0.02, 4.1, 12);
    geometriesToDispose.push(pinGeo);
    const pinVertical = new THREE.Mesh(pinGeo, brushedMetalMat);
    pinVertical.rotation.z = Math.PI * 0.16;
    sculpture.add(pinVertical);

    // 7. Instanced orbiting micro-facets (28 nodes, single draw call)
    const nodeCount = 28;
    const nodeGeo = new THREE.OctahedronGeometry(0.042, 0);
    geometriesToDispose.push(nodeGeo);
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, brushedMetalMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const orbitParams = Array.from({ length: nodeCount }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const orbitR = 2.35 + (idx % 4) * 0.32;
      const scale = 0.75 + (idx % 3) * 0.22;
      return { phi, theta, orbitR, scale, speed: 0.08 + (idx % 5) * 0.02 };
    });

    const accentColor = new THREE.Color(0xb6ff4a);
    const neutralColor = new THREE.Color(0x52525b);
    for (let i = 0; i < nodeCount; i++) {
      instancedNodes.setColorAt(i, i % 6 === 0 ? accentColor : neutralColor);
    }
    if (instancedNodes.instanceColor) {
      instancedNodes.instanceColor.needsUpdate = true;
    }
    sculpture.add(instancedNodes);

    // Pointer parallax state
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 0.55;
      targetY = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculpture.position.x = w < 1024 ? 0.2 : 1.65;
    };
    handleResize();

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Visibility observer to pause WebGL loop when scrolled past hero
    let isInView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function updateScene(elapsed: number, delta: number) {
      pointerX = THREE.MathUtils.damp(pointerX, targetX, 3.2, delta);
      pointerY = THREE.MathUtils.damp(pointerY, targetY, 3.2, delta);

      sculpture.rotation.y = elapsed * 0.14 + pointerX;
      sculpture.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + pointerY;

      outerRing.rotation.z = elapsed * 0.12;
      midRing.rotation.x = -Math.PI * 0.3 + elapsed * 0.19;
      accentRing.rotation.y = -elapsed * 0.28;
      coreMesh.rotation.z = -elapsed * 0.1;
      innerPrism.rotation.y = elapsed * 0.32;

      for (let i = 0; i < nodeCount; i++) {
        const p = orbitParams[i];
        const t = p.theta + elapsed * p.speed;
        _dummyObj.position.set(
          p.orbitR * Math.sin(p.phi) * Math.cos(t),
          p.orbitR * Math.cos(p.phi) * 0.72,
          p.orbitR * Math.sin(p.phi) * Math.sin(t)
        );
        _dummyObj.rotation.set(elapsed * 0.4 + i, elapsed * 0.3, 0);
        _dummyObj.scale.setScalar(p.scale);
        _dummyObj.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummyObj.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
    }

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 100);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    // Initial crisp frame
    updateScene(0.8, 0.016);
    renderer.render(scene, camera);

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (isInView) {
        updateScene(elapsed, delta);
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (!prefersReduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      geometriesToDispose.forEach((geo) => geo.dispose());
      materialsToDispose.forEach((mat) => mat.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  );
}
