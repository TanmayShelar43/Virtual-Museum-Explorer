import { useEffect, useState } from 'react';

export const useKeyboard = () => {
  const [actions, setActions] = useState({ forward: false, backward: false, left: false, right: false });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'KeyW') setActions((prev) => ({ ...prev, forward: true }));
      if (e.code === 'KeyS') setActions((prev) => ({ ...prev, backward: true }));
      if (e.code === 'KeyA') setActions((prev) => ({ ...prev, left: true }));
      if (e.code === 'KeyD') setActions((prev) => ({ ...prev, right: true }));
    };

    const handleKeyUp = (e) => {
      if (e.code === 'KeyW') setActions((prev) => ({ ...prev, forward: false }));
      if (e.code === 'KeyS') setActions((prev) => ({ ...prev, backward: false }));
      if (e.code === 'KeyA') setActions((prev) => ({ ...prev, left: false }));
      if (e.code === 'KeyD') setActions((prev) => ({ ...prev, right: false }));
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return actions;
};