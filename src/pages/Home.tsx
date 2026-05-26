import MapContainer from '@/components/MapContainer'
import ShopDrawer from '@/components/ShopDrawer'
import FilterButtons from '@/components/FilterButtons'
import LocateButton from '@/components/LocateButton'
import { useAmap } from '@/hooks/useAmap'
import { useMapStore } from '@/store/useMapStore'

export default function Home() {
  const { initMap, recenter, searchNearby, locateUser } = useAmap('amap-container')
  const { userLocation, isLoading, shops, locationError, mapReady } = useMapStore()

  const handleLocate = () => {
    if (userLocation) {
      recenter()
      searchNearby(userLocation)
    } else {
      locateUser()
    }
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0f]">
      <MapContainer initMap={initMap} />

      {!mapReady && !locationError && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0a0f]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
            <p className="text-sm text-white/50 tracking-wider">正在获取您的位置...</p>
            <p className="text-xs text-white/25">请允许浏览器定位权限</p>
          </div>
        </div>
      )}

      {locationError && !mapReady && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0a0f]">
          <div className="flex flex-col items-center gap-4 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
              <span className="text-2xl">📍</span>
            </div>
            <div>
              <p className="text-base text-red-400 font-medium">定位失败</p>
              <p className="text-sm text-red-300/60 mt-2">{locationError}</p>
            </div>
            <button
              onClick={locateUser}
              className="mt-2 px-6 py-2.5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-400 text-sm font-medium hover:bg-cyan-500/30 transition-colors"
            >
              重新定位
            </button>
          </div>
        </div>
      )}

      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
        <div className="flex items-center justify-between px-4 pt-[env(safe-area-inset-top,12px)] pb-2">
          <div className="pointer-events-auto">
            <h1 className="text-sm font-bold text-white/90 tracking-wider">
              <span className="text-cyan-400">杯</span>
              <span className="text-white/60">莫</span>
              <span className="text-pink-400">停</span>
            </h1>
            <p className="text-[10px] text-white/30 tracking-wide">
              咖啡茶饮闪击地图
            </p>
          </div>
          <div className="pointer-events-auto">
            <FilterButtons />
          </div>
        </div>
      </div>

      {isLoading && mapReady && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
            <p className="text-xs text-white/40 tracking-wider">扫描周边饮品店...</p>
          </div>
        </div>
      )}

      {!isLoading && shops.length === 0 && !locationError && mapReady && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-white/30">附近暂无饮品店</p>
            <p className="text-xs text-white/20">试试重新定位</p>
          </div>
        </div>
      )}

      {locationError && mapReady && (
        <div className="absolute top-16 left-4 right-4 z-40 pointer-events-auto">
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 backdrop-blur-md px-4 py-3 flex items-start gap-3">
            <div className="flex-1">
              <p className="text-sm text-red-400 font-medium">定位失败</p>
              <p className="text-xs text-red-300/70 mt-1">{locationError}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={locateUser}
                className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors px-2 py-1 rounded bg-cyan-400/10"
              >
                重试
              </button>
              <button
                onClick={() => useMapStore.getState().setLocationError(null)}
                className="text-xs text-white/40 hover:text-white/60 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-6 right-4 z-20">
        <LocateButton onLocate={handleLocate} />
      </div>

      <ShopDrawer />
    </div>
  )
}
