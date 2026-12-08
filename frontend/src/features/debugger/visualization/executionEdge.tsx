import { Line } from "@react-three/drei";

interface ExecutionEdgeProps {
  start: [number, number, number];
  end: [number, number, number];
  active?: boolean;
}

function ExecutionEdge({ start, end, active = false }: ExecutionEdgeProps) {
  return (
    <Line
      points={[start, end]}
      color={active ? "#D49B37" : "#596273"}
      lineWidth={active ? 2.5 : 1}
    />
  );
}

export default ExecutionEdge;
