import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboard } from "../../hooks/useKeyboard";
import * as THREE from "three";

export const Player = () => {
  const { forward, backward, left, right } = useKeyboard();
  const { camera } = useThree();
  const velocity = 0.15;

  useFrame(() => {
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();

    const side = new THREE.Vector3().crossVectors(camera.up, direction).normalize();

    if (forward) camera.position.addScaledVector(direction, velocity);
    if (backward) camera.position.addScaledVector(direction, -velocity);
    if (left) camera.position.addScaledVector(side, velocity);
    if (right) camera.position.addScaledVector(side, -velocity);

    camera.position.y = 1.6; // Eye level
  });
  return null;
};