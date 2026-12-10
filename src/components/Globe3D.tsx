import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface GlobeMarker {
  lat: number;
  lon: number;
  color?: string;
  size?: number;
}

interface Globe3DProps {
  mode?: 'crisis' | 'unified' | 'resilience';
  markers?: GlobeMarker[];
  showArcs?: boolean;
  rotationSpeed?: number;
  className?: string;
}

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Create a crisp procedural Earth texture on an offscreen canvas (100% offline, zero external URLs)
function createEarthTexture(mode: 'crisis' | 'unified' | 'resilience'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
  oceanGrad.addColorStop(0, '#041226');
  oceanGrad.addColorStop(0.5, '#071b36');
  oceanGrad.addColorStop(1, '#030d1d');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle lat/lon grid on surface
  ctx.strokeStyle = mode === 'resilience' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(34, 211, 238, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Continent polygons scaled to 1024x512
  const sx = 1024 / 1000;
  const sy = 512 / 500;
  const landPolys: Array<Array<[number, number]>> = [
    // North America
    [[95,78],[155,62],[225,58],[285,72],[305,98],[265,128],[245,155],[220,178],[205,212],[222,230],[210,242],[185,222],[165,195],[142,175],[118,142],[88,118],[72,95]],
    // Greenland
    [[325,38],[388,32],[408,58],[375,85],[340,78]],
    // South America
    [[232,250],[275,248],[325,275],[342,315],[315,365],[285,415],[268,452],[252,445],[248,385],[235,335],[222,285]],
    // Europe
    [[455,105],[495,88],[545,78],[585,92],[575,125],[548,142],[515,148],[482,145],[460,132]],
    // Africa
    [[458,175],[515,168],[568,178],[598,215],[615,245],[585,295],[565,348],[538,382],[512,355],[498,302],[478,262],[448,238],[442,205]],
    // Asia
    [[580,82],[665,68],[765,72],[868,85],[915,105],[882,135],[850,158],[835,195],[795,218],[762,235],[745,265],[718,248],[692,262],[675,232],[635,215],[605,195],[582,165],[575,130]],
    // Japan
    [[868,142],[884,132],[892,155],[872,175],[860,168]],
    // Australia
    [[795,322],[865,318],[898,348],[892,392],[852,405],[802,388],[785,355]],
  ];

  ctx.fillStyle = mode === 'resilience' ? '#123836' : '#132b4d';
  ctx.strokeStyle = mode === 'resilience' ? '#34d399' : '#38bdf8';
  ctx.lineWidth = 2;

  for (const poly of landPolys) {
    ctx.beginPath();
    poly.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px * sx, py * sy);
      else ctx.lineTo(px * sx, py * sy);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  for (let i = 0; i < 95; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const rx = 18 + Math.random() * 52;
    const ry = 6 + Math.random() * 18;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, rx);
    grad.addColorStop(0, 'rgba(224, 242, 254, 0.22)');
    grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

const DEFAULT_CRISIS_MARKERS: GlobeMarker[] = [
  { lat: 38.3, lon: 142.4, color: '#ef4444' }, // Japan EQ
  { lat: 26.2, lon: 91.7, color: '#38bdf8' },  // Assam Flood
  { lat: 16.5, lon: 85.2, color: '#f97316' },  // Bay of Bengal Cyclone
  { lat: -8.1, lon: 112.9, color: '#fb923c' }, // Indonesia Volcano
  { lat: 2.5, lon: 95.8, color: '#22d3ee' },   // Sumatra Tsunami
  { lat: 36.7, lon: -121.9, color: '#ef4444' }, // California
  { lat: -33.4, lon: -70.6, color: '#ef4444' }, // Chile
];

export const Globe3D: React.FC<Globe3DProps> = ({
  mode = 'crisis',
  markers = DEFAULT_CRISIS_MARKERS,
  showArcs = false,
  rotationSpeed = 0.0022,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 500;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
      camera.position.z = 3.15;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Lighting
      const ambient = new THREE.AmbientLight(0xdbeafe, 1.15);
      scene.add(ambient);
      const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.3);
      dirLight.position.set(5, 3, 5);
      scene.add(dirLight);

      const globeGroup = new THREE.Group();
      scene.add(globeGroup);

      // Earth sphere
      const earthGeo = new THREE.SphereGeometry(1, 48, 48);
      const earthTex = createEarthTexture(mode);
      const earthMat = new THREE.MeshPhongMaterial({
        map: earthTex,
        specular: new THREE.Color('#0ea5e9'),
        shininess: 14,
      });
      const earthMesh = new THREE.Mesh(earthGeo, earthMat);
      globeGroup.add(earthMesh);

      // Wireframe lat/lon shell
      const wireGeo = new THREE.SphereGeometry(1.008, 24, 18);
      const wireMat = new THREE.MeshBasicMaterial({
        color: mode === 'resilience' ? '#10b981' : '#22d3ee',
        wireframe: true,
        transparent: true,
        opacity: 0.09,
      });
      globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

      // Cloud layer
      const cloudGeo = new THREE.SphereGeometry(1.022, 40, 40);
      const cloudTex = createCloudTexture();
      const cloudMat = new THREE.MeshBasicMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      });
      const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      globeGroup.add(cloudMesh);

      // Atmosphere glow
      const atmoGeo = new THREE.SphereGeometry(1.08, 40, 40);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: mode === 'resilience' ? '#10b981' : '#06b6d4',
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      });
      scene.add(new THREE.Mesh(atmoGeo, atmoMat));

      // Markers
      const markerMeshes: THREE.Mesh[] = [];
      markers.forEach((m, idx) => {
        const pos = latLonToVector3(m.lat, m.lon, 1.025);
        const dotGeo = new THREE.SphereGeometry(m.size || 0.024, 12, 12);
        const dotColor = m.color || (mode === 'resilience' ? '#10b981' : '#ef4444');
        const dotMat = new THREE.MeshBasicMaterial({ color: dotColor });
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.copy(pos);
        globeGroup.add(dot);

        // Ring around marker
        const ringGeo = new THREE.RingGeometry(0.03, 0.048, 24);
        const ringMat = new THREE.MeshBasicMaterial({
          color: dotColor,
          transparent: true,
          opacity: 0.75,
          side: THREE.DoubleSide,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(pos);
        ring.lookAt(pos.clone().multiplyScalar(2));
        ring.userData = { phase: idx * 0.9 };
        globeGroup.add(ring);
        markerMeshes.push(ring);
      });

      // Optional 3D network arcs (for Resilience / Unified / Conclusion)
      if (showArcs && markers.length >= 2) {
        for (let i = 0; i < markers.length; i++) {
          const m1 = markers[i];
          const m2 = markers[(i + 1) % markers.length];
          const v1 = latLonToVector3(m1.lat, m1.lon, 1.02);
          const v2 = latLonToVector3(m2.lat, m2.lon, 1.02);
          const mid = v1.clone().add(v2).multiplyScalar(0.5).normalize().multiplyScalar(1.32);
          const curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
          const points = curve.getPoints(32);
          const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
          const arcMat = new THREE.LineBasicMaterial({
            color: mode === 'resilience' ? '#34d399' : '#22d3ee',
            transparent: true,
            opacity: 0.55,
          });
          globeGroup.add(new THREE.Line(arcGeo, arcMat));
        }
      }

      // Initial tilt toward Asia-Pacific / India
      globeGroup.rotation.y = -2.2;
      globeGroup.rotation.x = 0.25;

      const clock = new THREE.Clock();
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        globeGroup.rotation.y += rotationSpeed;
        cloudMesh.rotation.y += rotationSpeed * 0.45;

        markerMeshes.forEach((ring) => {
          const s = 1 + 0.55 * Math.sin(t * 3 + ring.userData.phase);
          ring.scale.set(s, s, 1);
        });

        renderer?.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 500;
        const h = container.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
        earthTex.dispose();
        cloudTex.dispose();
        renderer?.dispose();
      };
    } catch {
      // Fallback handled by container background if WebGL fails
    }
  }, [mode, showArcs, rotationSpeed, markers]);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full flex items-center justify-center ${className}`}
      aria-label="Interactive 3D Earth Globe"
    />
  );
};
