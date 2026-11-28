import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const TILES = [0, 1, 2, 3, 4, 5, 6].map((i) => `class/tile-${i}.jpg`);
const W = 2.2;
const H = 1.45;
const SIZE = (i) => (i === 0 ? [2.2, 2.65] : [W, H]);

// crop the photo to the screen's shape, like CSS object-fit: cover
function cover(tex, i) {
  const ia = tex.image.width / tex.image.height;
  const [w, h] = SIZE(i);
  const ta = w / h;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(Math.min(1, ta / ia), Math.min(1, ia / ta));
  tex.offset.set((1 - tex.repeat.x) / 2, (1 - tex.repeat.y) / 2);
}

function Screens({ active, onPick, still }) {
  const textures = useTexture(TILES.map((t) => `./assets/${t}`), (list) => list.forEach(cover));
  const group = useRef(null);
  useFrame(({ pointer, viewport }, dt) => {
    const g = group.current;
    const ease = 1 - Math.pow(0.001, dt);
    g.rotation.y += ((still ? 0 : pointer.x * 0.28) - g.rotation.y) * ease;
    g.rotation.x += ((still ? 0 : -pointer.y * 0.1) - g.rotation.x) * ease;
    g.scale.setScalar(Math.min(1, viewport.width / 8.2));
    g.children.forEach((c, i) => {
      const s = c.scale.x + ((i === active ? 1.18 : 1) - c.scale.x) * ease * 2;
      c.scale.setScalar(s);
    });
  });
  // one teacher screen in the middle, six around it on a curve
  const spots = [[0, 0, 0.3], [-2.45, 1.65, -0.3], [-2.6, 0, -0.1], [-2.45, -1.65, -0.3], [2.45, 1.65, -0.3], [2.6, 0, -0.1], [2.45, -1.65, -0.3]];
  return (
    <group ref={group}>
      {spots.map(([x, y, z], i) => (
        <group key={TILES[i]} position={[x, y, z]} rotation={[0, -x * 0.12, 0]}>
          <Float speed={still ? 0 : 1.6} rotationIntensity={0.12} floatIntensity={0.35}>
            <RoundedBox args={[SIZE(i)[0] + 0.1, SIZE(i)[1] + 0.1, 0.06]} radius={0.03} onClick={() => onPick(i)}>
              <meshBasicMaterial color={i === active ? '#f2b36b' : '#2c3892'} />
            </RoundedBox>
            <mesh position={[0, 0, 0.035]} onClick={() => onPick(i)}>
              <planeGeometry args={SIZE(i)} />
              <meshBasicMaterial map={textures[i]} toneMapped={false} />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}

export default function ClassroomScene({ active, onPick }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(false);
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} aria-hidden="true" className="h-[52vh] min-h-[360px] w-full lg:h-[640px]">
      <Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 7.4], fov: 42 }}>
        <Suspense fallback={null}>
          <Screens active={active} onPick={onPick} still={still} />
        </Suspense>
      </Canvas>
    </div>
  );
}
