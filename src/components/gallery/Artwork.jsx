import React, { useMemo } from 'react'
import { Text, SpotLight } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export default function Artwork({ position, rotation, title, description, color }) {
  const setActiveArt = useStore((state) => state.setActiveArt)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512; canvas.height = 720
    const ctx = canvas.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 512, 720)
    grad.addColorStop(0, color); grad.addColorStop(1, '#000')
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 720)
    for(let i=0; i<20; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.1})`
      ctx.fillRect(Math.random()*512, Math.random()*720, Math.random()*150, Math.random()*150)
    }
    return new THREE.CanvasTexture(canvas)
  }, [color])

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow onClick={() => setActiveArt({ title, description, color })}>
        <boxGeometry args={[2.2, 3.2, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[2, 3]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <SpotLight position={[0, 4, 2]} target-position={[0, 0, 0]} intensity={2} angle={0.4} />
      <Text position={[0, -2, 0]} fontSize={0.15} color="white">{title}</Text>
    </group>
  )
}