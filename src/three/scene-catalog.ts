export function initialProductIndex(keys: string[]): number {
  if (!keys.length) throw new Error('The scene requires at least one product');
  return Math.max(0, keys.indexOf('fig'));
}

type Pose = { rx: number; ry: number; rz: number; dx: number; dy: number; dz: number };
const neutralPose: Pose = { rx: 0, ry: 0, rz: 0, dx: 0, dy: 0, dz: 0 };
export function productPose(poses: Record<string, Pose>, key: string): Pose {
  return poses[key] ?? neutralPose;
}
