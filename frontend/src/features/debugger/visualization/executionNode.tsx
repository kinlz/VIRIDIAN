import { useState } from "react";
import { RoundedBox, Text } from "@react-three/drei";

interface FunctionNodeProps {
  name: string;
  position: [number, number, number];
  status: "pending" | "active" | "completed";
  onSelect?: () => void;
}

const nodeColors = {
  pending: "#D0D5DF",
  active: "#D49B37",
  completed: "#238B65",
};

function ExecutionNode({
  name,
  position,
  status,
  onSelect,
}: FunctionNodeProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.();
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox
        args={[2.4, 0.9, 0.35]}
        radius={0.08}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial
          color={nodeColors[status]}
          emissive={status === "active" ? "#9A641B" : "#000000"}
          emissiveIntensity={status === "active" ? 0.5 : 0}
          roughness={0.4}
        />
      </RoundedBox>

      <Text
        position={[0, 0.05, 2.2]}
        fontSize={0.19}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>

      <Text
        position={[0, -0.2, -1.2]}
        fontSize={0.1}
        color="#D0D5DF"
        anchorX="center"
      >
        {status.toUpperCase()}
      </Text>

      {hovered && (
        <pointLight
          position={[0, 0, 4]}
          intensity={0.5}
          color="#65A9FF"
          distance={3}
        />
      )}
    </group>
  );
}

export default ExecutionNode;
