import { useState } from 'react';
import { useTexture, Html } from '@react-three/drei';

export const ArtPiece = ({ data }) => {
  const [showDetails, setShowDetails] = useState(false);
  const texture = useTexture(data.url);

  return (
    <group position={data.position} rotation={data.rotation}>
      {/* 1. Frame & Painting */}
      <mesh onClick={() => setShowDetails(!showDetails)} style={{ cursor: 'pointer' }}>
        <boxGeometry args={[3.2, 4.2, 0.2]} />
        <meshStandardMaterial color="#2b1d0e" />
      </mesh>
      <mesh position={[0, 0, 0.11]} onClick={() => setShowDetails(!showDetails)}>
        <planeGeometry args={[3, 4]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {/* 2. Side Info Trigger (Chota Gold Icon) */}
      {!showDetails && (
        <Html position={[1.8, 0, 0]} center>
          <button 
            onClick={() => setShowDetails(true)}
            className="info-trigger-btn"
          >
            i
          </button>
        </Html>
      )}

      {/* 3. Side Detail Card (Painting ke face se door) */}
      {showDetails && (
        <Html position={[4, 0, 0]} center>
          <div className="painting-card-side">
            <button className="close-card" onClick={() => setShowDetails(false)}>✕</button>
            <h3>{data.title}</h3>
            <p className="artist-name">By {data.artist}</p>
            <p className="description-text">{data.description}</p>
            <div className="price-tag">{data.price}</div>
            
            {/* Purchase Button */}
            <button 
              className="buy-button" 
              onClick={() => alert(`Redirecting to Secure Payment for ${data.title}...`)}
            >
              Acquire Artwork
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};