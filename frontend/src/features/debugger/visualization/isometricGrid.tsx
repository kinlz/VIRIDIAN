import { Grid } from "@react-three/drei";

function IsometricGrid() {
  return (
    <Grid
      position={[0, -0.55, 0]}
      args={[100, 100]}
      cellSize={1}
      cellThickness={0.5}
      cellColor="#28384B"
      sectionSize={5}
      sectionThickness={1}
      sectionColor="#405773"
      fadeDistance={35}
      fadeStrength={1}
      infiniteGrid
    />
  );
}

export default IsometricGrid;
