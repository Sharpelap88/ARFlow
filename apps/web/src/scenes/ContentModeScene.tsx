import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float, Html } from "@react-three/drei";
import * as THREE from "three";

interface ContentModeSceneProps {
  mode: string | null;
}

// AI Automation Mode - Workflow diagrams with connected nodes
function AIAutomationScene() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => [
    { id: "input", label: "DATA", pos: [-2, 1, 0] as [number, number, number], color: "#00f0ff" },
    { id: "agent1", label: "AI AGENT", pos: [0, 1.5, 0] as [number, number, number], color: "#7000ff" },
    { id: "agent2", label: "MCP", pos: [0, 0.5, 0] as [number, number, number], color: "#ff00a0" },
    { id: "process", label: "PROCESS", pos: [2, 1, 0] as [number, number, number], color: "#00f0ff" },
    { id: "output", label: "OUTPUT", pos: [2, -0.5, 0] as [number, number, number], color: "#00ff88" },
  ], []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Title */}
      <Text position={[0, 2.5, 0]} fontSize={0.2} color="#00f0ff" anchorX="center">
        AI AUTOMATION
      </Text>

      {/* Connection lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={8}
            array={new Float32Array([
              ...nodes[0].pos, ...nodes[1].pos,
              ...nodes[0].pos, ...nodes[2].pos,
              ...nodes[1].pos, ...nodes[3].pos,
              ...nodes[2].pos, ...nodes[4].pos,
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.4} />
      </lineSegments>

      {/* Animated data packets */}
      {Array.from({ length: 4 }).map((_, i) => (
        <DataPacket key={i} startNode={nodes[i % nodes.length]} endNode={nodes[(i + 1) % nodes.length]} delay={i * 0.5} />
      ))}

      {/* Nodes */}
      {nodes.map((node) => (
        <Float key={node.id} speed={2} floatIntensity={0.2}>
          <mesh position={node.pos}>
            <boxGeometry args={[0.5, 0.3, 0.1]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.8} />
          </mesh>
          <Text position={[node.pos[0], node.pos[1], node.pos[2] + 0.1]} fontSize={0.08} color="#ffffff" anchorX="center">
            {node.label}
          </Text>
        </Float>
      ))}
    </group>
  );
}

function DataPacket({ startNode, endNode, delay }: { startNode: any; endNode: any; delay: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = ((clock.getElapsedTime() + delay) % 2) / 2;
    meshRef.current.position.x = startNode.pos[0] + (endNode.pos[0] - startNode.pos[0]) * t;
    meshRef.current.position.y = startNode.pos[1] + (endNode.pos[1] - startNode.pos[1]) * t;
    meshRef.current.position.z = startNode.pos[2] + (endNode.pos[2] - startNode.pos[2]) * t;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#00f0ff" />
    </mesh>
  );
}

// GrainOS Mode - Animated grain silos, price charts
function GrainOSScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  const commodities = [
    { name: "WMA", price: "4,850", change: "+2.3%", color: "#00f0ff" },
    { name: "YMA", price: "4,620", change: "+1.8%", color: "#7000ff" },
    { name: "WEAT", price: "6,120", change: "-0.5%", color: "#ff00a0" },
    { name: "SOY", price: "8,900", change: "+3.1%", color: "#00ff88" },
  ];

  return (
    <group ref={groupRef}>
      <Text position={[0, 2.5, 0]} fontSize={0.2} color="#00f0ff" anchorX="center">
        GRAINOS
      </Text>

      {/* Silo towers */}
      {commodities.map((comm, i) => {
        const angle = (i / commodities.length) * Math.PI * 2;
        const x = Math.cos(angle) * 2;
        const z = Math.sin(angle) * 2;
        const height = 0.5 + Math.random() * 1;

        return (
          <group key={comm.name} position={[x, 0, z]}>
            <mesh position={[0, height / 2, 0]}>
              <cylinderGeometry args={[0.3, 0.4, height, 16]} />
              <meshBasicMaterial color={comm.color} transparent opacity={0.6} wireframe />
            </mesh>
            <Text position={[0, height + 0.3, 0]} fontSize={0.1} color={comm.color} anchorX="center">
              {comm.name}
            </Text>
            <Text position={[0, height + 0.1, 0]} fontSize={0.07} color="#ffffff" anchorX="center">
              R{comm.price}
            </Text>
          </group>
        );
      })}

      {/* Price chart lines */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 2]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

// Construction Mode - 3D building wireframes, timelines
function ConstructionScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Text position={[0, 2.5, 0]} fontSize={0.2} color="#00f0ff" anchorX="center">
        CONSTRUCTION
      </Text>

      {/* Building wireframe */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 2, 1.5]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Floors */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.4 - 0.5, 0]}>
          <boxGeometry args={[1.6, 0.05, 1.6]} />
          <meshBasicMaterial color="#7000ff" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Crane */}
      <mesh position={[-1.5, 1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
        <meshBasicMaterial color="#ff00a0" />
      </mesh>
      <mesh position={[-0.8, 2.8, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.03, 0.03, 1.5, 8]} />
        <meshBasicMaterial color="#ff00a0" />
      </mesh>

      {/* Timeline */}
      <mesh position={[0, -1.2, 0]}>
        <boxGeometry args={[3, 0.05, 0.05]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>
      {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
        <Text key={q} position={[-1.2 + i * 0.8, -1.5, 0]} fontSize={0.08} color="#ffffff">
          {q}
        </Text>
      ))}
    </group>
  );
}

// Analytics Mode - 3D charts, rotating dashboards
function AnalyticsScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  const bars = [
    { label: "REV", value: 0.8, color: "#00f0ff" },
    { label: "COST", value: 0.5, color: "#ff00a0" },
    { label: "PROF", value: 0.6, color: "#00ff88" },
    { label: "GROW", value: 0.9, color: "#7000ff" },
  ];

  return (
    <group ref={groupRef}>
      <Text position={[0, 2.5, 0]} fontSize={0.2} color="#00f0ff" anchorX="center">
        ANALYTICS
      </Text>

      {/* 3D Bar chart */}
      {bars.map((bar, i) => (
        <group key={bar.label} position={[(i - 1.5) * 0.8, 0, 0]}>
          <mesh position={[0, bar.value / 2, 0]}>
            <boxGeometry args={[0.4, bar.value, 0.4]} />
            <meshBasicMaterial color={bar.color} transparent opacity={0.7} />
          </mesh>
          <Text position={[0, bar.value + 0.2, 0]} fontSize={0.07} color="#ffffff" anchorX="center">
            {bar.label}
          </Text>
        </group>
      ))}

      {/* KPI ring */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1, 1.1, 32]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating numbers */}
      <Float speed={3} floatIntensity={0.3}>
        <Text position={[1.5, 0, 0]} fontSize={0.12} color="#00f0ff">
          +127%
        </Text>
      </Float>
      <Float speed={2.5} floatIntensity={0.3}>
        <Text position={[-1.5, 0.5, 0]} fontSize={0.12} color="#00ff88">
          98.5%
        </Text>
      </Float>
    </group>
  );
}

export function ContentModeScene({ mode }: ContentModeSceneProps) {
  if (!mode) return null;

  switch (mode) {
    case "services":
      return <AIAutomationScene />;
    case "cases":
      return <GrainOSScene />;
    case "portfolio":
      return <ConstructionScene />;
    case "demo":
      return <AnalyticsScene />;
    default:
      return null;
  }
}
