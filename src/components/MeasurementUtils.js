export function polygonAreaMeters2(points) {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const {x: x1, z: y1} = points[i];
    const {x: x2, z: y2} = points[(i + 1) % points.length];
    area += (x1 * y2 - x2 * y1);
  }
  return Math.abs(area) * 0.5;
}

export function maxDiameter(points) {
  let maxD = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dz = points[i].z - points[j].z;
      const d = Math.hypot(dx, dz);
      if (d > maxD) maxD = d;
    }
  }
  return maxD;
}
