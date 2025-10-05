import { Canvas, useFrame } from "@react-three/fiber";
import { Stats, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { Mesh } from "three";
import { ManyCubes } from "./ManyCubes";
import { InstancedManyCubes } from "./InstancedManyCubes";
import { Perf } from "r3f-perf";

function RotatingCube() {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={0x00ff88} />
    </mesh>
  );
}

export function SceneWithR3F() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: "grey" }}
        frameloop="demand"
      >
        <Perf />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        {/* <RotatingCube /> */}
        <ManyCubes />
        {/* <InstancedManyCubes /> */}
        <OrbitControls />
        <Stats />
      </Canvas>
    </div>
  );
}
