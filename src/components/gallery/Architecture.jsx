import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import { paintingsData } from '../../data/paintings'; // Step 1 wala data
import { ArtPiece } from './ArtPiece'; // Naya component

const ROOM_WIDTH = 16;
const ROOM_DEPTH = 24;
const ROOM_HEIGHT = 6; 

export const Architecture = () => {
  const parquetTexture = useTexture('/assets/floor-texture.jpg'); 

  parquetTexture.wrapS = parquetTexture.wrapT = THREE.RepeatWrapping; 
  parquetTexture.repeat.set(4, 6); 

  return (
    <group>
      {/* --- Floor --- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial map={parquetTexture} roughness={0.7} />
      </mesh>

      {/* --- Ceiling --- */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM_HEIGHT, 0]}>
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* --- Walls --- */}
      {/* Front Wall */}
      <mesh position={[0, ROOM_HEIGHT / 2, -ROOM_DEPTH / 2]}>
        <boxGeometry args={[ROOM_WIDTH, ROOM_HEIGHT, 0.5]} />
        <meshStandardMaterial color="#f5f5dc" />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[ROOM_DEPTH, ROOM_HEIGHT, 0.5]} />
        <meshStandardMaterial color="#f5f5dc" />
      </mesh>
      {/* Right Wall */}
      <mesh position={[ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[ROOM_DEPTH, ROOM_HEIGHT, 0.5]} />
        <meshStandardMaterial color="#f5f5dc" />
      </mesh>
      {/* Back Wall */}
      <mesh position={[0, ROOM_HEIGHT / 2, ROOM_DEPTH / 2]} rotation={[0, Math.PI, 0]}>
        <boxGeometry args={[ROOM_WIDTH, ROOM_HEIGHT, 0.5]} />
        <meshStandardMaterial color="#f5f5dc" />
      </mesh>

      {/* --- DYNAMIC PAINTINGS FROM DB/MOCK --- */}
      {paintingsData.map((art) => (
        <ArtPiece key={art.id} data={art} />
      ))}
    </group>
  );
};