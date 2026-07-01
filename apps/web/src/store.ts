import { create } from "zustand";

interface CardData {
  id: string;
  name: string;
  title: string;
  company: string;
  bio?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  whatsapp?: string;
  website?: string;
  portfolio?: string;
}

interface ARState {
  cardData: CardData | null;
  isMarkerDetected: boolean;
  isHologramVisible: boolean;
  activeMode: string | null;
  showMenu: boolean;
  scanCount: number;
  
  setCardData: (data: CardData | null) => void;
  setMarkerDetected: (detected: boolean) => void;
  setHologramVisible: (visible: boolean) => void;
  setActiveMode: (mode: string | null) => void;
  setShowMenu: (show: boolean) => void;
  incrementScan: () => void;
}

export const useStore = create<ARState>((set) => ({
  cardData: null,
  isMarkerDetected: false,
  isHologramVisible: false,
  activeMode: null,
  showMenu: false,
  scanCount: 0,
  
  setCardData: (data) => set({ cardData: data }),
  setMarkerDetected: (detected) => set({ isMarkerDetected: detected }),
  setHologramVisible: (visible) => set({ isHologramVisible: visible }),
  setActiveMode: (mode) => set({ activeMode: mode }),
  setShowMenu: (show) => set({ showMenu: show }),
  incrementScan: () => set((state) => ({ scanCount: state.scanCount + 1 })),
}));
