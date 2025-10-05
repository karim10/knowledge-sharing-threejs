import { Detailed } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh, Group } from "three";

function Cube({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={position} frustumCulled={true}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={Math.random() * 0xffffff} />
    </mesh>
  );
}

export function ManyCubes() {
  const cubes = [];
  const gridSize = 20;

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      for (let z = 0; z < gridSize; z++) {
        const position: [number, number, number] = [
          (x - gridSize / 2) * 1.5,
          (y - gridSize / 2) * 1.5,
          (z - gridSize / 2) * 1.5,
        ];
        cubes.push(<LodCube key={`${x}-${y}-${z}`} position={position} />);
      }
    }
  }

  return <>{cubes}</>;
}

function LodCube({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<Group>(null);
  const color = Math.random() * 0xffffff;

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.01;
      groupRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <Detailed distances={[0, 15, 30]}>
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh>
          <octahedronGeometry args={[0.35]} />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh>
          <tetrahedronGeometry args={[0.3]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </Detailed>
    </group>
  );
}
