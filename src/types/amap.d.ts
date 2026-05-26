interface AMapInstance {
  destroy: () => void
  setCenter: (pos: [number, number]) => void
  setFitView: () => void
  remove: (markers: AMapMarkerInstance[]) => void
  add: (markers: AMapMarkerInstance[]) => void
  getCenter: () => { lng: number; lat: number }
}

interface AMapMarkerInstance {
  on: (event: string, callback: () => void) => void
  setPosition: (pos: [number, number]) => void
  setMap: (map: AMapInstance | null) => void
}

interface AMapGeolocationResult {
  position: { lng: number; lat: number }
  accuracy: number
}

interface AMapPlaceSearchResult {
  poiList: {
    pois: Array<{
      id: string
      name: string
      address: string
      location: { lng: number; lat: number }
      tel: string
      rating: string
      distance: string
    }>
  }
}

declare global {
  interface Window {
    AMap: {
      Map: new (container: string | HTMLElement, opts: Record<string, unknown>) => AMapInstance
      Marker: new (opts: Record<string, unknown>) => AMapMarkerInstance
      Geolocation: new (opts: Record<string, unknown>) => {
        getCurrentPosition: (
          onSuccess: (result: AMapGeolocationResult) => void,
          onError: (error: { info: string }) => void
        ) => void
      }
      PlaceSearch: new (opts: Record<string, unknown>) => {
        searchNearBy: (
          keyword: string,
          center: [number, number],
          radius: number,
          callback: (status: string, result: AMapPlaceSearchResult) => void
        ) => void
      }
      CitySearch: new () => {
        getLocalCity: (
          callback: (status: string, result: any) => void
        ) => void
      }
      Geocoder: new (opts?: Record<string, unknown>) => {
        getAddress: (
          lnglat: [number, number],
          callback: (status: string, result: { regeocode: { formattedAddress: string } }) => void
        ) => void
      }
      Event: {
        addListener: (instance: unknown, event: string, callback: (...args: unknown[]) => void) => void
      }
    }
    _AMapSecurityConfig: {
      securityJsCode: string
    }
  }
}

export type { AMapInstance, AMapMarkerInstance }
