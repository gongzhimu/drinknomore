import { useEffect, useRef } from 'react'

interface MapContainerProps {
  initMap: () => void
}

export default function MapContainer({ initMap }: MapContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    initMap()
  }, [initMap])

  return (
    <div className="relative w-full h-full">
      <div
        id="amap-container"
        ref={containerRef}
        className="w-full h-full"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none z-10">
        <div className="w-5 h-5 relative">
          <div className="absolute inset-0 rounded-full bg-cyan-400/30 animate-ping" />
          <div className="absolute inset-1 rounded-full bg-cyan-400/50" />
        </div>
      </div>
      <div className="amap-controls" />
    </div>
  )
}
