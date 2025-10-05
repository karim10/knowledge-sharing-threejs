import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Instances, Instance } from "@react-three/drei";
import { Group } from "three";

function RotatingInstance({
  position,
}: {
  position: [number, number, number];
}) {
  const ref = useRef<Group>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.01;
      ref.current.rotation.y += 0.01;
    }
  });

  return (
    <Instance
      ref={ref}
      position={position}
      color={Math.random() * 0xffffff}
      scale={Math.random() * 2 + 0.5}
    />
  );
}

export function InstancedManyCubes() {
  const gridSize = 20;

  const cubes = [];
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      for (let z = 0; z < gridSize; z++) {
        const position: [number, number, number] = [
          (x - gridSize / 2) * 1.5,
          (y - gridSize / 2) * 1.5,
          (z - gridSize / 2) * 1.5,
        ];

        cubes.push(
          <RotatingInstance key={`${x}-${y}-${z}`} position={position} />
        );
      }
    }
  }

  return (
    <Instances limit={10000}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial />
      {cubes}
    </Instances>
  );
}
