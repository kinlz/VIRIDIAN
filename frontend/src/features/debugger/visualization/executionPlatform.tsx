import { useState } from "react";
import { RoundedBox, Text } from "@react-three/drei";
import { ExecutionNode } from "./executionCanvas";

interface Props {
  node: ExecutionNode;
  onSelect?: (node: ExecutionNode) => void;
}

const colors = {
  pending: "#273344",
  active: "#B9822E",
  completed: "#226B57",
  error: "#9B343D",
};

function ExecutionPlatform({ node, onSelect }: Props) {
  const [hovered, setHovered] = useState(false);

  const color = colors[node.status];

  return (
    <group
      position={node.position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.(node);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Platform shadow/base */}
      <RoundedBox
        args={[2.8, 0.18, 1.8]}
        radius={0.12}
        position={[0, -0.35, 0]}
      >
        <meshStandardMaterial color="#111B29" roughness={0.65} />
      </RoundedBox>

      {/* Main platform */}
      <RoundedBox
        args={[2.8, 0.22, 1.8]}
        radius={0.12}
        position={[0, -0.16, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.35 : 0.12}
          roughness={0.4}
          metalness={0.35}
        />
      </RoundedBox>

      {/* Function title */}
      <Text
        position={[0, 0.25, 0]}
        fontSize={0.2}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {node.name}
      </Text>

      {/* Source information */}
      <Text
        position={[0, -0.05, 0]}
        fontSize={0.105}
        color="#D0D8E5"
        anchorX="center"
        anchorY="middle"
      >
        {`${node.file}:${node.line}`}
      </Text>

      {/* Execution status */}
      <mesh position={[1.05, 0.18, 0.55]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          color={node.status === "active" ? "#FFD166" : color}
          emissive={color}
          emissiveIntensity={0.7}
        />
      </mesh>
    </group>
  );
}

export default ExecutionPlatform;
