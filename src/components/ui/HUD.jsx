import { useStore } from '../../store/useStore'

export default function HUD() {
  const { walkSpeed, setWalkSpeed } = useStore()

  return (
    <div style={{ position: 'absolute', bottom: 40, left: 40, color: 'white', pointerEvents: 'none' }}>
      <div style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px' }}>
        <p style={{ margin: '0 0 10px 0' }}>Walk Speed: {walkSpeed}</p>
        <input 
          type="range" min="1" max="10" step="0.5" 
          value={walkSpeed} 
          onChange={(e) => setWalkSpeed(parseFloat(e.target.value))} 
        />
        <div style={{ marginTop: '10px', fontSize: '12px' }}>WASD TO MOVE | CLICK TO LOOK</div>
      </div>
    </div>
  )
}