import React, { useEffect, Suspense } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Canvas } from "@react-three/fiber";
import { PointerLockControls, Html } from "@react-three/drei";

// Core Museum Components
import { Lights } from "./components/core/Lights";
import { Architecture } from "./components/gallery/Architecture";
import { Player } from "./components/core/Player";

// UI Component
import LandingPage from './components/ui/LandingPage';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll Management based on URL path
  useEffect(() => {
    if (location.pathname === '/museum') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [location.pathname]);

  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "#0a0a0a" }}>
      
      <Routes>
        {/* --- Home / Landing Page --- */}
        <Route 
          path="/" 
          element={<LandingPage onEnter={() => navigate('/museum')} />} 
        />

        {/* --- 3D Museum Experience --- */}
        <Route 
          path="/museum" 
          element={
            <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
              <Canvas 
                shadows 
                camera={{ position: [0, 1.7, 10], fov: 60 }}
              >
                <Lights />
                <Suspense fallback={
                  <Html center>
                    <div style={{ color: 'white', letterSpacing: '5px', fontSize: '0.8rem' }}>
                      PREPARING SPACE...
                    </div>
                  </Html>
                }>
                  <Architecture />
                  <Player />
                </Suspense>
                <PointerLockControls />
              </Canvas>

              {/* Museum UI Overlay */}
              <div style={uiOverlayStyle}>
                <div style={instructionStyle}>
                  <span>WALK: WASD | LOOK: MOUSE</span>
                </div>
                <button 
                  onClick={() => navigate('/')} 
                  style={exitButtonStyle}
                >
                  Exit to Lobby
                </button>
              </div>
            </div>
          } 
        />
      </Routes>

    </div>
  );
}

// Minimal UI Styles
const uiOverlayStyle = {
  position: 'absolute',
  bottom: '40px',
  left: '50%',
  transform: 'translateX(-50%)',
  textAlign: 'center',
  zIndex: 10
};

const instructionStyle = {
  color: 'rgba(255, 255, 255, 0.4)',
  fontSize: '11px',
  letterSpacing: '3px',
  textTransform: 'uppercase',
  marginBottom: '20px'
};

const exitButtonStyle = {
  pointerEvents: 'auto',
  background: 'transparent',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white',
  padding: '10px 25px',
  fontSize: '11px',
  letterSpacing: '2px',
  textTransform: 'uppercase',
  cursor: 'pointer'
};

export default App;