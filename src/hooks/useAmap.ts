import { useEffect, useRef, useCallback } from 'react'
import { useMapStore } from '@/store/useMapStore'
import { matchBrand } from '@/utils/brandLibrary'
import type { Shop, FilterType } from '@/types'

const AMAP_KEY = '3658ad73437b4a614f61277693e7fee6'
const AMAP_SCRIPT_ID = 'amap-sdk-script'

function loadAmapScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.AMap) {
      resolve()
      return
    }
    if (document.getElementById(AMAP_SCRIPT_ID)) {
      const check = setInterval(() => {
        if (window.AMap) {
          clearInterval(check)
          resolve()
        }
      }, 100)
      return
    }
    const script = document.createElement('script')
    script.id = AMAP_SCRIPT_ID
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_KEY}&plugin=AMap.Geolocation,AMap.PlaceSearch,AMap.CitySearch`
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('高德地图 SDK 加载失败'))
    document.head.appendChild(script)
  })
}

function createMarkerContent(category: 'coffee' | 'tea', isBrand: boolean): string {
  const color = category === 'coffee' ? '#00f0ff' : '#ff2d78'
  const glowColor = category === 'coffee' ? 'rgba(0,240,255,0.4)' : 'rgba(255,45,120,0.4)'
  const icon = category === 'coffee' ? '☕' : '🧋'
  const size = isBrand ? 44 : 36
  const fontSize = isBrand ? 20 : 16
  const border = isBrand ? 2 : 1

  return `<div style="
    width:${size}px;height:${size}px;
    display:flex;align-items:center;justify-content:center;
    background:rgba(10,10,15,0.85);
    border:${border}px solid ${color};
    border-radius:50%;
    font-size:${fontSize}px;
    box-shadow:0 0 12px ${glowColor}, 0 0 24px ${glowColor};
    cursor:pointer;
    transition:transform 0.2s;
  ">${icon}</div>`
}

function createUserLocationMarkerContent(): string {
  return `<div style="position:relative;width:24px;height:24px;">
    <div style="position:absolute;inset:0;border-radius:50%;background:rgba(59,130,246,0.25);animation:pulse-blue 2s ease-in-out infinite;"></div>
    <div style="position:absolute;inset:4px;border-radius:50%;background:rgba(59,130,246,0.4);"></div>
    <div style="position:absolute;inset:8px;border-radius:50%;background:#3b82f6;border:2px solid rgba(255,255,255,0.8);box-shadow:0 0 8px rgba(59,130,246,0.6);"></div>
  </div>
  <style>@keyframes pulse-blue{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(2);opacity:0}}</style>`
}

function getGeolocationErrorMessage(error: GeolocationPositionError): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return '定位权限被拒绝，请在浏览器设置中允许定位'
    case error.POSITION_UNAVAILABLE:
      return '无法获取位置信息，请检查设备定位服务是否开启'
    case error.TIMEOUT:
      return '定位请求超时，请检查网络连接后重试'
    default:
      return '定位失败，请检查定位权限和网络设置'
  }
}

function extractLngLat(position: any): { lng: number; lat: number } | null {
  if (!position) return null

  const lng = position.lng ?? position.longitude ?? position.getLng?.()
  const lat = position.lat ?? position.latitude ?? position.getLat?.()
  if (typeof lng === 'number' && typeof lat === 'number' && !isNaN(lng) && !isNaN(lat)) {
    return { lng, lat }
  }

  if (typeof position.toArray === 'function') {
    const arr = position.toArray()
    if (Array.isArray(arr) && arr.length >= 2 && typeof arr[0] === 'number' && typeof arr[1] === 'number') {
      return { lng: arr[0], lat: arr[1] }
    }
  }

  if (typeof position.toString === 'function') {
    const str = position.toString()
    const parts = str.split(',').map(Number)
    if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      return { lng: parts[0], lat: parts[1] }
    }
  }

  if (Array.isArray(position) && position.length >= 2 && typeof position[0] === 'number' && typeof position[1] === 'number') {
    return { lng: position[0], lat: position[1] }
  }

  return null
}

function browserGeolocate(): Promise<{ lng: number; lat: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('浏览器不支持定位功能'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lng: position.coords.longitude,
          lat: position.coords.latitude,
        })
      },
      (error) => {
        reject(new Error(getGeolocationErrorMessage(error)))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  })
}

function amapGeolocate(): Promise<{ lng: number; lat: number }> {
  return new Promise((resolve, reject) => {
    if (!window.AMap) {
      reject(new Error('高德地图未加载'))
      return
    }
    const geolocation = new window.AMap.Geolocation({
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
      convert: true,
      showButton: false,
      showMarker: false,
      showCircle: false,
      panToLocation: false,
      zoomToAccuracy: false,
    })

    geolocation.getCurrentPosition(
      (result) => {
        console.log('[AMap Geolocation] result:', JSON.stringify(result))
        console.log('[AMap Geolocation] position:', result.position)
        console.log('[AMap Geolocation] position type:', typeof result.position)

        const coords = extractLngLat(result.position)
        if (coords) {
          resolve(coords)
        } else {
          console.warn('[AMap Geolocation] 无法从 position 提取坐标，尝试从 result 直接提取')
          const directCoords = extractLngLat(result)
          if (directCoords) {
            resolve(directCoords)
          } else {
            reject(new Error('高德定位返回数据异常'))
          }
        }
      },
      (error) => {
        console.warn('[AMap Geolocation] error:', error)
        reject(new Error('高德GPS定位获取失败'))
      }
    )
  })
}

function amapIPLocate(): Promise<{ lng: number; lat: number }> {
  return new Promise((resolve, reject) => {
    if (!window.AMap || !window.AMap.CitySearch) {
      reject(new Error('高德IP定位插件未加载'))
      return
    }
    const citySearch = new window.AMap.CitySearch()

    citySearch.getLocalCity(
      (status: string, result: any) => {
        console.log('[AMap CitySearch] status:', status, 'result:', result)
        if (status === 'complete' && result.info === 'OK') {
          const center = result.bounds?.getCenter?.()
          const coords = center ? extractLngLat(center) : null
          if (coords) {
            resolve(coords)
          } else if (result.city) {
            const cityCenter = result.citycenter
            if (cityCenter) {
              const cityCoords = extractLngLat(cityCenter)
              if (cityCoords) {
                resolve(cityCoords)
              } else {
                reject(new Error('IP定位城市中心坐标解析失败'))
              }
            } else {
              reject(new Error('IP定位城市中心坐标缺失'))
            }
          } else {
            reject(new Error('IP定位返回数据异常'))
          }
        } else {
          reject(new Error('IP定位获取失败: ' + (result.info || status)))
        }
      }
    )
  })
}

async function tryGetLocation(): Promise<{ lng: number; lat: number }> {
  try {
    const pos = await browserGeolocate()
    console.log('[定位] 浏览器定位成功:', pos)
    return pos
  } catch (browserError: any) {
    console.warn('[定位] 浏览器定位失败:', browserError.message)
  }

  try {
    const pos = await amapGeolocate()
    console.log('[定位] 高德GPS定位成功:', pos)
    return pos
  } catch (amapError: any) {
    console.warn('[定位] 高德GPS定位失败:', amapError.message)
  }

  try {
    const pos = await amapIPLocate()
    console.log('[定位] 高德IP定位成功:', pos)
    return pos
  } catch (ipError: any) {
    console.warn('[定位] 高德IP定位失败:', ipError.message)
  }

  throw new Error('所有定位方式均失败，请检查网络连接和定位权限')
}

export function useAmap(containerId: string) {
  const mapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const userMarkerRef = useRef<any>(null)
  const {
    userLocation,
    filter,
    setUserLocation,
    setLocationError,
    setShops,
    setSelectedShop,
    setDrawerOpen,
    setIsLoading,
    setMapReady,
  } = useMapStore()

  const addUserMarker = useCallback((position: [number, number]) => {
    if (!mapRef.current) return

    if (userMarkerRef.current) {
      userMarkerRef.current.setPosition(position)
      return
    }

    const marker = new window.AMap.Marker({
      position,
      content: createUserLocationMarkerContent(),
      offset: [-12, -12],
      anchor: 'center',
      zIndex: 200,
    })
    marker.setMap(mapRef.current)
    userMarkerRef.current = marker
  }, [])

  const createMap = useCallback((center: [number, number]) => {
    if (mapRef.current) return

    const map = new window.AMap.Map(containerId, {
      zoom: 15,
      center,
      mapStyle: 'amap://styles/dark',
      resizeEnable: true,
      rotateEnable: false,
      pitchEnable: false,
      viewMode: '2D',
      zooms: [12, 18],
      showLabel: true,
      showBuildings: false,
    })

    mapRef.current = map
    setMapReady(true)
    addUserMarker(center)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const searchNearby = useCallback((center: [number, number]) => {
    if (!window.AMap) return
    setIsLoading(true)

    const placeSearch = new window.AMap.PlaceSearch({
      pageSize: 50,
      pageIndex: 1,
      extensions: 'all',
    })

    const keywords = ['咖啡馆', '奶茶店']
    const allShops: Shop[] = []
    let completed = 0

    keywords.forEach((keyword) => {
      const category: 'coffee' | 'tea' = keyword === '咖啡馆' ? 'coffee' : 'tea'

      placeSearch.searchNearBy(
        keyword,
        center,
        1000,
        (status, result) => {
          completed++
          if (status === 'complete' && result.poiList?.pois) {
            const shops: Shop[] = result.poiList.pois.map((poi) => ({
              id: poi.id,
              name: poi.name,
              address: poi.address || '',
              location: [poi.location.lng, poi.location.lat] as [number, number],
              category,
              tel: poi.tel || '',
              rating: poi.rating ? parseFloat(poi.rating) : 0,
              distance: poi.distance || '',
              matchedBrand: matchBrand(poi.name),
            }))
            allShops.push(...shops)
          }

          if (completed === keywords.length) {
            setShops(allShops)
            setIsLoading(false)
          }
        }
      )
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const initMap = useCallback(async () => {
    try {
      await loadAmapScript()
    } catch {
      setIsLoading(false)
      setLocationError('高德地图 SDK 加载失败')
      return
    }

    setIsLoading(true)

    try {
      const pos = await tryGetLocation()
      const location: [number, number] = [pos.lng, pos.lat]
      setUserLocation(location)
      createMap(location)
      searchNearby(location)
    } catch (error: any) {
      const errorMsg = error.message || '定位失败'
      setLocationError(errorMsg)
      setIsLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const locateUser = useCallback(async () => {
    setLocationError(null)
    setIsLoading(true)

    try {
      const pos = await tryGetLocation()
      const location: [number, number] = [pos.lng, pos.lat]
      setUserLocation(location)

      if (mapRef.current) {
        mapRef.current.setCenter(location)
        addUserMarker(location)
      } else {
        createMap(location)
      }
      searchNearby(location)
    } catch (error: any) {
      const errorMsg = error.message || '定位失败'
      setLocationError(errorMsg)
      setIsLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const renderMarkers = useCallback((shops: Shop[], currentFilter: FilterType) => {
    if (!mapRef.current) return

    markersRef.current.forEach((m) => m.setMap(null))
    markersRef.current = []

    const filtered = currentFilter === 'all'
      ? shops
      : shops.filter((s) => s.category === currentFilter)

    const newMarkers = filtered.map((shop) => {
      const marker = new window.AMap.Marker({
        position: shop.location,
        content: createMarkerContent(shop.category, !!shop.matchedBrand),
        offset: [-18, -18],
        anchor: 'center',
        extData: shop,
      })

      marker.on('click', () => {
        setSelectedShop(shop)
        setDrawerOpen(true)
      })

      return marker
    })

    mapRef.current.add(newMarkers)
    markersRef.current = newMarkers

    if (newMarkers.length > 0 && mapRef.current) {
      mapRef.current.setFitView()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const recenter = useCallback(() => {
    if (userLocation && mapRef.current) {
      mapRef.current.setCenter(userLocation)
    }
  }, [userLocation])

  useEffect(() => {
    const shops = useMapStore.getState().shops
    renderMarkers(shops, filter)
  }, [filter, renderMarkers])

  useEffect(() => {
    const unsub = useMapStore.subscribe((state) => {
      renderMarkers(state.shops, state.filter)
    })
    return unsub
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderMarkers])

  return { initMap, recenter, searchNearby, locateUser }
}
