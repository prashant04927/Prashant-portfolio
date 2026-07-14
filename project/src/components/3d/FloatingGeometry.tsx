import { useRef } from 'react';
import { MeshDistortMaterial, Float, Sphere, Icosahedron, Torus } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMousePosition } from '../../hooks';
import * as THREE from 'three';

export function FloatingGeometry() {
  const mesh1Ref = useRef<THREE.Mesh>(null);
  const mesh2Ref = useRef<THREE.Mesh>(null);
  const mesh3Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { normalizedX, normalizedY } = useMousePosition();

  useFrame(() => {
    if (mesh1Ref.current) {
      mesh1Ref.current.rotation.x += 0.005;
      mesh1Ref.current.rotation.y += 0.008;
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.y += 0.006;
      mesh2Ref.current.rotation.z += 0.004;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        normalizedX * 0.3,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        normalizedY * 0.2,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere ref={mesh1Ref} args={[1.5, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#00f5ff"
            transparent
            opacity={0.3}
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.5}>
        <Icosahedron ref={mesh2Ref} args={[1, 1]} position={[3, 1, -2]}>
          <MeshDistortMaterial
            color="#00ffa3"
            transparent
            opacity={0.2}
            distort={0.3}
            speed={3}
            roughness={0.3}
            metalness={0.9}
            wireframe
          />
        </Icosahedron>
      </Float>

      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
        <Torus ref={mesh3Ref} args={[0.8, 0.3, 32, 64]} position={[-3, -1, -1]}>
          <MeshDistortMaterial
            color="#6366f1"
            transparent
            opacity={0.25}
            distort={0.2}
            speed={2.5}
            roughness={0.4}
            metalness={0.7}
          />
        </Torus>
      </Float>
    </group>
  );
}
