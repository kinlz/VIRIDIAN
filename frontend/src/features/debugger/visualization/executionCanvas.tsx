import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import "../styles/executionCanvas.scss";
import IsometricGrid from "./isometricGrid";
import ExecutionConnection from "./executionConnection";
import ExecutionPlatform from "./executionPlatform";

function ExecutionScene() {
  return (
    <>
      <color attach="background" args={["#101722"]} />

      <ambientLight intensity={1.2} />

      <directionalLight position={[8, 12, 8]} intensity={2} castShadow />

      <pointLight position={[-5, 5, 5]} color="#398BFF" intensity={25} />

      <IsometricGrid />

      {/* Connections */}
      {executionNodes.slice(0, -1).map((node, index) => (
        <ExecutionConnection
          key={`${node.id}-${executionNodes[index + 1].id}`}
          from={node}
          to={executionNodes[index + 1]}
        />
      ))}

      {/* Platforms */}
      {executionNodes.map((node) => (
        <ExecutionPlatform
          key={node.id}
          node={node}
          onSelect={(selected) => {
            console.log("Selected execution:", selected);
          }}
        />
      ))}

      <OrbitControls
        makeDefault
        enableDamping
        // enableRotate={false}
        enablePan
        enableZoom
        minZoom={20}
        maxZoom={100}
        target={[0, 0, 0]}
      />
    </>
  );
}

export default function ExecutionCanvas() {
  return (
    <div className="execution-canvas">
      <Canvas
        orthographic
        camera={{
          position: [12, 12, 12],
          zoom: 42,
          near: 0.1,
          far: 200,
        }}
        shadows
        dpr={[1, 4]}
      >
        <ExecutionScene />
      </Canvas>
    </div>
  );
}
export type ExecutionStatus = "pending" | "active" | "completed" | "error";

export interface ExecutionNode {
  id: string;
  name: string;
  file: string;
  line: number;

  position: [number, number, number];

  status: ExecutionStatus;
}

export const executionNodes: ExecutionNode[] = [
  {
    id: "1",
    name: "createUser()",
    file: "UserController.java",
    line: 18,
    position: [-6, 0, 5],
    status: "completed",
  },
  {
    id: "2",
    name: "validateUser()",
    file: "UserService.java",
    line: 25,
    position: [-3.5, 0, 2],
    status: "completed",
  },
  {
    id: "3",
    name: "saveUser()",
    file: "UserService.java",
    line: 42,
    position: [-1, 0, -1],
    status: "active",
  },
  {
    id: "4",
    name: "sendEmail()",
    file: "EmailService.java",
    line: 15,
    position: [1.5, 0, -4],
    status: "pending",
  },
];
