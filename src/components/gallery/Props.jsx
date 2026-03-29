import { Sparkles, ContactShadows } from '@react-three/drei'

export default function Props() {
  return (
    // Cambiamos el fragment <> por <group> para que coincida con el cierre
    <group>
      <Sparkles 
        count={100} 
        scale={20} 
        size={1} 
        speed={0.3} 
        opacity={0.2} 
      />
      
      {/* Gallery Bench */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[4, 0.5, 1.2]} />
        <meshStandardMaterial color="#222" metalness={0.5} roughness={0.2} />
      </mesh>

      <ContactShadows 
        position={[0, 0.01, 0]} 
        opacity={0.4} 
        scale={20} 
        blur={2} 
      />
    </group>
  )
}