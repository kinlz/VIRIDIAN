import { Line } from "@react-three/drei";
import { ExecutionNode } from "./executionCanvas";

interface Props {
  from: ExecutionNode;
  to: ExecutionNode;
}

function ExecutionConnection({ from, to }: Props) {
  const start: [number, number, number] = [
    from.position[0],
    0.05,
    from.position[2],
  ];

  const end: [number, number, number] = [to.position[0], 0.05, to.position[2]];

  const middle: [number, number, number] = [
    (start[0] + end[0]) / 2,
    0.1,
    (start[2] + end[2]) / 2,
  ];

  const active = to.status === "active";

  return (
    <Line
      points={[start, middle, end]}
      color={active ? "#E6B354" : "#4D789D"}
      lineWidth={active ? 2.5 : 1.5}
      transparent
      opacity={active ? 1 : 0.65}
    />
  );
}

export default ExecutionConnection;
