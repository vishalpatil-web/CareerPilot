import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface NodeProps {
  position: [number, number, number];
  color: string;
  size?: number;
  speed?: number;
}

function GlowingNode({ position, color, size = 0.3, speed = 1 }: NodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[size, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      {/* Glow effect */}
      <mesh position={position}>
        <sphereGeometry args={[size * 1.5, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>
    </Float>
  );
}

interface ConnectionLineProps {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
}

function ConnectionLine({ start, end, color }: ConnectionLineProps) {
  const points = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2 + 0.5,
        (start[2] + end[2]) / 2
      ),
      new THREE.Vector3(...end)
    );
    return curve.getPoints(20);
  }, [start, end]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  return (
    <primitive object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.4 }))} />
  );
}

function SkillGalaxyScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const nodes: { position: [number, number, number]; color: string; size: number }[] = [
    // Center node - Career
    { position: [0, 0, 0], color: '#6366f1', size: 0.5 },
    // Skill nodes
    { position: [2, 1, 0], color: '#06b6d4', size: 0.35 },
    { position: [-1.5, 1.5, 1], color: '#8b5cf6', size: 0.3 },
    { position: [1, -1.5, 0.5], color: '#10b981', size: 0.35 },
    { position: [-2, -0.5, -0.5], color: '#f59e0b', size: 0.3 },
    { position: [0.5, 2, -1], color: '#ec4899', size: 0.25 },
    { position: [-1, -2, 0], color: '#06b6d4', size: 0.28 },
    { position: [2.5, -0.5, 0.5], color: '#8b5cf6', size: 0.25 },
  ];

  const connections: { start: [number, number, number]; end: [number, number, number]; color: string }[] = [
    { start: [0, 0, 0], end: [2, 1, 0], color: '#06b6d4' },
    { start: [0, 0, 0], end: [-1.5, 1.5, 1], color: '#8b5cf6' },
    { start: [0, 0, 0], end: [1, -1.5, 0.5], color: '#10b981' },
    { start: [0, 0, 0], end: [-2, -0.5, -0.5], color: '#f59e0b' },
    { start: [2, 1, 0], end: [0.5, 2, -1], color: '#ec4899' },
    { start: [-1.5, 1.5, 1], end: [0.5, 2, -1], color: '#8b5cf6' },
    { start: [1, -1.5, 0.5], end: [-1, -2, 0], color: '#06b6d4' },
    { start: [2, 1, 0], end: [2.5, -0.5, 0.5], color: '#8b5cf6' },
  ];

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Background particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.5} />
        </mesh>
      ))}

      {/* Connection lines */}
      {connections.map((conn, i) => (
        <ConnectionLine key={i} {...conn} />
      ))}

      {/* Skill nodes */}
      {nodes.map((node, i) => (
        <GlowingNode key={i} {...node} speed={0.5 + Math.random() * 0.5} />
      ))}
    </group>
  );
}

export default function SkillGalaxy() {
  return (
    <div className="w-full h-full min-h-[400px] relative">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />
        <SkillGalaxyScene />
      </Canvas>

      {/* Overlay glow effect */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-cyan/10 via-transparent to-transparent" />
    </div>
  );
}
