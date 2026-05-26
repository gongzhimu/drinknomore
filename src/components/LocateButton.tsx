import { LocateFixed, Loader2 } from 'lucide-react'
import { useMapStore } from '@/store/useMapStore'

interface LocateButtonProps {
  onLocate: () => void
}

export default function LocateButton({ onLocate }: LocateButtonProps) {
  const { isLoading } = useMapStore()

  return (
    <button
      onClick={onLocate}
      className="w-12 h-12 rounded-full bg-[#0a0a0f]/80 border border-white/10 backdrop-blur-md flex items-center justify-center transition-all duration-200 active:scale-90 hover:border-cyan-400/30 hover:shadow-[0_0_12px_rgba(0,240,255,0.15)]"
    >
      {isLoading ? (
        <Loader2 size={20} className="text-cyan-400 animate-spin" />
      ) : (
        <LocateFixed size={20} className="text-cyan-400" />
      )}
    </button>
  )
}
