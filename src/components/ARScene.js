import React, { useState } from "react";
import { ViroARScene, ViroText, ViroPolyline, ViroNode, ViroSphere } from "react-viro";
import { polygonAreaMeters2, maxDiameter } from "./MeasurementUtils";

export default function ARScene() {
  const [points, setPoints] = useState([]);
  const [metrics, setMetrics] = useState({ area: 0, diameter: 0 });

  const handleTap = (source) => {
    const { position } = source; // world coords [x, y, z]
    const newPoint = { x: position[0], y: position[1], z: position[2] };
    const updatedPoints = [...points, newPoint];

    const area = polygonAreaMeters2(updatedPoints);
    const diameter = maxDiameter(updatedPoints);

    setPoints(updatedPoints);
    setMetrics({ area, diameter });
  };

  return (
    <ViroARScene onClick={handleTap}>
      {/* Draw polygon */}
      {points.length > 1 && (
        <ViroPolyline
          points={points.map(p => [p.x, p.y, p.z])}
          thickness={0.002}
          materials={["line"]}
        />
      )}

      {points.map((p, i) => (
        <ViroNode key={i} position={[p.x, p.y, p.z]}>
          <ViroSphere radius={0.005} />
        </ViroNode>
      ))}

      {/* Display measurements */}
      <ViroText
        text={`Area: ${metrics.area.toFixed(2)} m²\nDiameter: ${metrics.diameter.toFixed(2)} m`}
        position={[0, 0, -1]} // in front of user
        style={{ fontSize: 20, color: "white" }}
      />
    </ViroARScene>
  );
}
