import React from 'react';

export const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight 
        position={[10, 10, 10]} 
        intensity={1.2} 
        castShadow 
      />
    </>
  );
};