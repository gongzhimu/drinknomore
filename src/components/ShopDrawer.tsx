import { useMapStore } from '@/store/useMapStore'
import { openMiniProgram, resolveMiniProgramLink } from '@/utils/miniProgramRouter'
import { MapPin, Phone, Star, X, ExternalLink } from 'lucide-react'

export default function ShopDrawer() {
  const { selectedShop, isDrawerOpen, setDrawerOpen, setSelectedShop } = useMapStore()

  if (!selectedShop || !isDrawerOpen) return null

  const link = resolveMiniProgramLink(selectedShop)
  const categoryLabel = selectedShop.category === 'coffee' ? '☕ 咖啡' : '🧋 奶茶'
  const accentColor = selectedShop.category === 'coffee' ? 'text-cyan-400' : 'text-pink-400'
  const borderColor = selectedShop.category === 'coffee' ? 'border-cyan-400/30' : 'border-pink-400/30'
  const glowClass = selectedShop.category === 'coffee' ? 'shadow-[0_0_20px_rgba(0,240,255,0.3)]' : 'shadow-[0_0_20px_rgba(255,45,120,0.3)]'

  const handleClose = () => {
    setDrawerOpen(false)
    setTimeout(() => setSelectedShop(null), 300)
  }

  const handleOrder = () => {
    openMiniProgram(selectedShop)
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={handleClose}
      />
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl border-t ${borderColor} bg-[#0a0a0f]/80 backdrop-blur-md transition-transform duration-300 ease-out ${isDrawerOpen ? 'translate-y-0' : 'translate-y-full'}`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>

        <div className="px-5 pb-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                  {categoryLabel}
                </span>
                {selectedShop.matchedBrand && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400">
                    品牌
                  </span>
                )}
                {link.type === 'brand' && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                    官方直达
                  </span>
                )}
              </div>
              <h2 className={`text-lg font-bold ${accentColor} truncate`}>
                {selectedShop.name}
              </h2>
            </div>
            <button
              onClick={handleClose}
              className="ml-3 p-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X size={16} className="text-white/60" />
            </button>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-start gap-2 text-sm text-white/50">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              <span className="line-clamp-2">{selectedShop.address || '暂无地址信息'}</span>
            </div>
            {selectedShop.tel && (
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Phone size={14} className="shrink-0" />
                <span>{selectedShop.tel}</span>
              </div>
            )}
            {selectedShop.rating > 0 && (
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Star size={14} className="shrink-0 text-amber-400" />
                <span>{selectedShop.rating.toFixed(1)}</span>
              </div>
            )}
            {selectedShop.distance && (
              <div className="text-xs text-white/30">
                距离你 {selectedShop.distance}m
              </div>
            )}
          </div>

          <div className="text-xs text-white/20 mb-3 flex items-center gap-1">
            <ExternalLink size={10} />
            {link.type === 'brand'
              ? `将跳转至 ${link.brandName} 官方小程序`
              : '将跳转至美团外卖小程序搜索该店铺'}
          </div>

          <button
            onClick={handleOrder}
            className={`w-full py-3.5 rounded-full font-bold text-sm tracking-wider transition-all duration-200 active:scale-[0.97] ${glowClass} ${
              selectedShop.category === 'coffee'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500'
                : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500'
            } text-white`}
          >
            ⚡ 直达下单
          </button>
        </div>
      </div>
    </>
  )
}
