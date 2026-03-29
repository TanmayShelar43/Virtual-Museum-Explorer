import { create } from 'zustand'

export const useStore = create((set) => ({
  activeArt: null,
  setActiveArt: (art) => set({ activeArt: art }),
  walkSpeed: 4,
  setWalkSpeed: (speed) => set({ walkSpeed: speed }),
}))