import { useMapStore } from '@/store/useMapStore'
import type { FilterType } from '@/types'

const FILTER_OPTIONS: { key: FilterType; label: string; icon: string }[] = [
  { key: 'all', label: '全部', icon: '🗺️' },
  { key: 'coffee', label: '咖啡', icon: '☕' },
  { key: 'tea', label: '奶茶', icon: '🧋' },
]

export default function FilterButtons() {
  const { filter, setFilter, shops } = useMapStore()

  const counts = {
    all: shops.length,
    coffee: shops.filter((s) => s.category === 'coffee').length,
    tea: shops.filter((s) => s.category === 'tea').length,
  }

  return (
    <div className="flex gap-2">
      {FILTER_OPTIONS.map(({ key, label, icon }) => {
        const isActive = filter === key
        const activeClass =
          key === 'coffee'
            ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
            : key === 'tea'
              ? 'border-pink-400/60 bg-pink-400/10 text-pink-400 shadow-[0_0_12px_rgba(255,45,120,0.2)]'
              : 'border-white/40 bg-white/10 text-white shadow-[0_0_12px_rgba(255,255,255,0.1)]'

        return (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border backdrop-blur-md transition-all duration-200 active:scale-95 ${
              isActive
                ? activeClass
                : 'border-white/10 bg-white/5 text-white/40 hover:border-white/20 hover:text-white/60'
            }`}
          >
            <span>{icon}</span>
            <span>{label}</span>
            <span className="ml-0.5 opacity-60">{counts[key]}</span>
          </button>
        )
      })}
    </div>
  )
}
