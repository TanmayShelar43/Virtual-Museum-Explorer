import { useStore } from '../../store/useStore'

export default function Overlay() {
  const { activeArt, setActiveArt } = useStore()

  if (!activeArt) return null

  return (
    <div style={{
      position: 'absolute', top: 0, right: 0, width: '400px', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)',
      color: 'white', padding: '60px', zIndex: 100, display: 'flex', flexDirection: 'column'
    }}>
      <h1 style={{ color: activeArt.color, fontSize: '3rem', margin: '0 0 20px 0' }}>{activeArt.title}</h1>
      <p style={{ fontSize: '1.2rem', lineHeight: '1.6', opacity: 0.8 }}>{activeArt.description}</p>
      <div style={{ flexGrow: 1 }} />
      <button 
        onClick={() => setActiveArt(null)}
        style={{ padding: '15px', background: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
      >
        CLOSE
      </button>
    </div>
  )
}