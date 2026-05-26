export interface BrandRoute {
  keywords: string[]
  brandName: string
  appid: string
  path: string
  shortLink: string
}

export interface Shop {
  id: string
  name: string
  address: string
  location: [number, number]
  category: 'coffee' | 'tea'
  tel: string
  rating: number
  distance: string
  matchedBrand?: BrandRoute
}

export type FilterType = 'all' | 'coffee' | 'tea'

export interface MapState {
  userLocation: [number, number] | null
  locationError: string | null
  shops: Shop[]
  selectedShop: Shop | null
  filter: FilterType
  isDrawerOpen: boolean
  isLoading: boolean
  mapReady: boolean
  setUserLocation: (loc: [number, number]) => void
  setLocationError: (error: string | null) => void
  setShops: (shops: Shop[]) => void
  setSelectedShop: (shop: Shop | null) => void
  setFilter: (filter: FilterType) => void
  setDrawerOpen: (open: boolean) => void
  setIsLoading: (loading: boolean) => void
  setMapReady: (ready: boolean) => void
}
