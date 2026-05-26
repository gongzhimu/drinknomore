import { create } from 'zustand'
import type { MapState } from '@/types'

export const useMapStore = create<MapState>((set) => ({
  userLocation: null,
  locationError: null,
  shops: [],
  selectedShop: null,
  filter: 'all',
  isDrawerOpen: false,
  isLoading: true,
  mapReady: false,
  setUserLocation: (loc) => set({ userLocation: loc }),
  setLocationError: (error) => set({ locationError: error }),
  setShops: (shops) => set({ shops }),
  setSelectedShop: (shop) => set({ selectedShop: shop }),
  setFilter: (filter) => set({ filter }),
  setDrawerOpen: (open) => set({ isDrawerOpen: open }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setMapReady: (ready) => set({ mapReady: ready }),
}))
