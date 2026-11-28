import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 520;

function Dust() {
  const ref = useRef(null);
  const [positions] = useState(() => {
    const a = new Float32Array(COUNT * 3);
    for (let i = 0; i < a.length; i += 3) {
      a[i] = (Math.random() - 0.5) * 18;
      a[i + 1] = (Math.random() - 0.5) * 12;
      a[i + 2] = (Math.random() - 0.5) * 8;
    }
    return a;
  });
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.012;
    ref.current.position.y = (window.scrollY * 0.00025) % 1.5;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#51ade5" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function Atmosphere() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce), (max-width: 720px)');
    const sync = () => setOn(!m.matches && !document.hidden);
    sync();
    m.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => { m.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,rgb(44_56_146/.35),transparent),radial-gradient(50%_40%_at_10%_80%,rgb(81_173_229/.12),transparent)]" />
      <Canvas frameloop={on ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }} gl={{ antialias: false, alpha: true }}>
        <Dust />
      </Canvas>
    </div>
  );
}
