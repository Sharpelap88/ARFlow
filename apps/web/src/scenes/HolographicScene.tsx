import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Trail, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "../store";

function WireframeLogo() {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.1;
    }
    if (materialRef.current) {
      materialRef.current.opacity = 0.5 + Math.sin(clock.getElapsedTime() * 2) * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer torus - wireframe style */}
      <mesh>
        <torusGeometry args={[1.2, 0.08, 8, 50]} />
        <meshBasicMaterial
          ref={materialRef}
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Inner ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.06, 8, 40]} />
        <meshBasicMaterial color="#7000ff" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Center sphere */}
      <Float speed={3} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.3, 1]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.7} />
        </mesh>
      </Float>

      {/* Orbiting particles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1.5,
              Math.sin(angle) * 0.3,
              Math.sin(angle) * 1.5,
            ]}
          >
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        );
      })}
    </group>
  );
}

function EnergyParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 800;

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      vel[i * 3] = (Math.random() - 0.5) * 0.01;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame(() => {
    if (!particlesRef.current) return;
    const pos = particlesRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];

      // Wrap around
      if (Math.abs(pos[i * 3]) > 4) velocities[i * 3] *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 4) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 4) velocities[i * 3 + 2] *= -1;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.rotation.y += 0.001;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f0ff"
        size={0.02}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DataStreams() {
  const streamsRef = useRef<THREE.Group>(null);

  const streams = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 6,
      z: (Math.random() - 0.5) * 6,
      speed: 0.5 + Math.random() * 1,
      text: ["AI_AGENT", "WORKFLOW", "MCP", "API", "GRAIN", "FUTURES", "AUTOMATE", "BUILD"][i],
    }));
  }, []);

  useFrame(({ clock }) => {
    if (streamsRef.current) {
      streamsRef.current.children.forEach((child, i) => {
        child.position.y = ((clock.getElapsedTime() * streams[i].speed + i) % 6) - 3;
      });
    }
  });

  return (
    <group ref={streamsRef}>
      {streams.map((stream) => (
        <Text
          key={stream.id}
          position={[stream.x, -3, stream.z]}
          fontSize={0.15}
          color="#00f0ff"
          fillOpacity={0.4}
          anchorX="center"
          anchorY="middle"
        >
          {stream.text}
        </Text>
      ))}
    </group>
  );
}

function NetworkNodes() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      position: [
        Math.cos((i / 16) * Math.PI * 2) * 2.5,
        Math.sin(i * 0.5) * 1,
        Math.sin((i / 16) * Math.PI * 2) * 2.5,
      ] as [number, number, number],
    }));
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodes.length * 2}
            array={new Float32Array(
              nodes.flatMap((node, i) => {
                const next = nodes[(i + 1) % nodes.length];
                return [...node.position, ...next.position];
              })
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.15} />
      </lineSegments>

      {/* Nodes */}
      {nodes.map((node) => (
        <Float key={node.id} speed={2} rotationIntensity={0} floatIntensity={0.3}>
          <mesh position={node.position}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CircuitLines() {
  const linesRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (linesRef.current) {
      linesRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshBasicMaterial;
          mat.opacity = 0.2 + Math.sin(clock.getElapsedTime() * 2 + i) * 0.2;
        }
      });
    }
  });

  return (
    <group ref={linesRef}>
      {Array.from({ length: 20 }).map((_, i) => {
        const startX = (Math.random() - 0.5) * 8;
        const startZ = (Math.random() - 0.5) * 8;
        const endX = startX + (Math.random() - 0.5) * 3;
        const endZ = startZ + (Math.random() - 0.5) * 3;
        const points = [
          new THREE.Vector3(startX, -2, startZ),
          new THREE.Vector3(endX, -2, endZ),
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial color="#00f0ff" transparent opacity={0.3} />
          </line>
        );
      })}
    </group>
  );
}

function GlassPanels() {
  const { cardData } = useStore();

  return (
    <group position={[2.5, 0, 0]}>
      {/* Main info panel */}
      <Float speed={1.5} floatIntensity={0.2}>
        <mesh position={[0, 0.5, 0]}>
          <planeGeometry args={[2, 1.2]} />
          <MeshDistortMaterial
            color="#000000"
            transparent
            opacity={0.7}
            distort={0.1}
            speed={2}
          />
        </mesh>
        <Text
          position={[0, 0.8, 0.01]}
          fontSize={0.15}
          color="#00f0ff"
          anchorX="center"
        >
          {cardData?.name || "XEQT AI"}
        </Text>
        <Text
          position={[0, 0.5, 0.01]}
          fontSize={0.08}
          color="#ffffff"
          anchorX="center"
        >
          {cardData?.title || "AI Solutions"}
        </Text>
        <Text
          position={[0, 0.2, 0.01]}
          fontSize={0.06}
          color="#00f0ff"
          anchorX="center"
          fillOpacity={0.7}
        >
          {cardData?.company || "xeqt.co.za"}
        </Text>
      </Float>

      {/* Stats panel */}
      <Float speed={1.2} floatIntensity={0.15}>
        <mesh position={[0, -0.8, 0]}>
          <planeGeometry args={[1.8, 0.6]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.5} />
        </mesh>
        <Text
          position={[-0.6, -0.7, 0.01]}
          fontSize={0.05}
          color="#00f0ff"
        >
          AUTOMATION
        </Text>
        <Text
          position={[0, -0.7, 0.01]}
          fontSize={0.05}
          color="#7000ff"
        >
          AR/VR
        </Text>
        <Text
          position={[0.6, -0.7, 0.01]}
          fontSize={0.05}
          color="#ff00a0"
        >
          ANALYTICS
        </Text>
      </Float>
    </group>
  );
}

export function HolographicScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#00f0ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#7000ff" />
      <pointLight position={[0, 5, -5]} intensity={0.3} color="#ff00a0" />

      {/* Main elements */}
      <WireframeLogo />
      <EnergyParticles />
      <DataStreams />
      <NetworkNodes />
      <CircuitLines />
      <GlassPanels />
    </>
  );
}
