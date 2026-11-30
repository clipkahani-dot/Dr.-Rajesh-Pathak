import { useState, useEffect, useRef } from 'react'
import { RotateCw, Pause, Play, MoveHorizontal, BookOpen } from 'lucide-react'

const PRESETS = [
  { id: 'hero', label: '3D Showcase', rotX: -2, rotY: 26 },
  { id: 'front', label: 'Front Cover', rotX: 0, rotY: 0 },
  { id: 'spine', label: 'Spine', rotX: 0, rotY: 90 },
  { id: 'back', label: 'Back Cover', rotX: 0, rotY: 180 },
]

export default function Book3DViewer() {
  const [rotX, setRotX] = useState(-2)
  const [rotY, setRotY] = useState(26)
  const [autoRotate, setAutoRotate] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [activePreset, setActivePreset] = useState('hero')
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: -2, baseY: 26 })
  const stageRef = useRef(null)

  // Gentle showcase auto-rotation only when explicitly enabled by user
  useEffect(() => {
    if (!autoRotate || isDragging) return undefined
    let frameId
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      setRotY((prev) => prev + dt * 20)
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [autoRotate, isDragging])

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setAutoRotate(false)
    setActivePreset('')
    setIsDragging(true)
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rotX,
      baseY: rotY,
    }
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    setRotY(dragRef.current.baseY + dx * 0.55)
    const nextX = Math.max(-20, Math.min(20, dragRef.current.baseX - dy * 0.22))
    setRotX(nextX)
  }

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }

  const applyPreset = (preset) => {
    setAutoRotate(false)
    setActivePreset(preset.id)
    setRotX(preset.rotX)
    setRotY(preset.rotY)
  }

  const toggleAutoSpin = () => {
    setActivePreset('')
    setAutoRotate((prev) => !prev)
  }

  return (
    <div className="flex flex-col items-center select-none">
      {/* Studio Podium Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Interactive 3D view of Homoeopathic Rx On Single Symptom Paperback. Drag to rotate."
        style={{ touchAction: 'pan-y' }}
        className={`relative w-full py-10 sm:py-14 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(245,196,81,0.12),rgba(5,32,25,0.97)_70%)] border border-emerald-800/60 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Ambient Top Spotlight & Grounded Studio Floor Shadow (flat z-0 background) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-64 sm:w-96 h-64 sm:h-80 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-56 sm:w-72 h-6 rounded-full bg-black/75 blur-xl" />
        </div>

        {/* Isolated 3D Book Mesh (Clean floating 360° view without pedestal base) */}
        <div
          className="relative z-20 flex items-center justify-center [--bw:210px] [--bh:309px] [--bd:26px] sm:[--bw:272px] sm:[--bh:401px] sm:[--bd:34px] md:[--bw:292px] md:[--bh:430px] md:[--bd:36px]"
          style={{
            width: 'var(--bw)',
            height: 'var(--bh)',
            perspective: '1600px',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              transformStyle: 'preserve-3d',
              willChange: isDragging || autoRotate ? 'transform' : 'auto',
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: isDragging || autoRotate ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* 1. FRONT COVER */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'translateZ(calc(var(--bd) / 2))',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-r-[3px] overflow-hidden shadow-2xl bg-[#041813] border border-amber-400/45"
            >
              <picture className="block w-full h-full">
                <source srcSet="/images/books/cover-front.webp" type="image/webp" />
                <img
                  src="/images/books/cover-front.jpg"
                  alt="Homoeopathic Rx On Single Symptom Vol. 1 Paperback — Front Cover"
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-white/10 to-transparent"
              />
            </div>

            {/* 2. BACK COVER */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(180deg) translateZ(calc(var(--bd) / 2))',
                backfaceVisibility: 'hidden',
              }}
              className="rounded-l-[3px] overflow-hidden shadow-2xl bg-[#041813] border border-amber-400/45"
            >
              <picture className="block w-full h-full">
                <source srcSet="/images/books/cover-back.webp" type="image/webp" />
                <img
                  src="/images/books/cover-back.jpg"
                  alt="Homoeopathic Rx On Single Symptom Vol. 1 Paperback — Back Cover & Author"
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-1.5 bg-gradient-to-l from-white/10 to-transparent"
              />
            </div>

            {/* 3. SPINE (Vector Crisp Typography) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                width: 'var(--bd)',
                height: 'var(--bh)',
                marginLeft: 'calc(var(--bd) / -2)',
                transform: 'rotateY(-90deg) translateZ(calc(var(--bw) / 2))',
                backfaceVisibility: 'hidden',
              }}
              className="overflow-hidden bg-gradient-to-r from-[#072119] via-[#03130d] to-[#061d16] border-y border-amber-400/50 flex flex-col items-center justify-between py-4 shadow-inner"
            >
              <div className="w-3.5 h-px bg-amber-400/60" />
              <div
                style={{
                  writingMode: 'vertical-rl',
                  fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
                }}
                className="flex items-center gap-1.5 text-[#e8c66e] tracking-[0.06em] sm:tracking-[0.08em] font-semibold text-[8px] sm:text-[9.5px] whitespace-nowrap select-none"
              >
                <span className="uppercase">HOMOEOPATHIC Rx ON SINGLE SYMPTOM</span>
                <span className="text-amber-300/80">•</span>
                <span className="text-amber-200 font-medium tracking-wider">Dr. Rajesh Pathak</span>
              </div>
              <div className="w-3.5 h-px bg-amber-400/60" />
            </div>

            {/* 4. FORE-EDGE CREAM PAPER PAGES (Right Edge) */}
            <div
              style={{
                position: 'absolute',
                top: '3px',
                left: '50%',
                width: 'calc(var(--bd) - 4px)',
                height: 'calc(var(--bh) - 6px)',
                marginLeft: 'calc((var(--bd) - 4px) / -2)',
                transform: 'rotateY(90deg) translateZ(calc(var(--bw) / 2 - 2px))',
                backgroundImage:
                  'repeating-linear-gradient(90deg, #f5eedb 0px, #f5eedb 1.5px, #ddd1b4 2.5px)',
              }}
              className="shadow-inner"
            />

            {/* 5. TOP CREAM PAPER EDGE */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '2px',
                width: 'calc(var(--bw) - 4px)',
                height: 'calc(var(--bd) - 4px)',
                marginTop: 'calc((var(--bd) - 4px) / -2)',
                transform: 'rotateX(90deg) translateZ(calc(var(--bh) / 2 - 2px))',
                backgroundImage:
                  'repeating-linear-gradient(0deg, #f2e8d2 0px, #f2e8d2 1.5px, #d9cbb0 2.5px)',
              }}
            />

            {/* 6. BOTTOM CREAM PAPER EDGE */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '2px',
                width: 'calc(var(--bw) - 4px)',
                height: 'calc(var(--bd) - 4px)',
                marginTop: 'calc((var(--bd) - 4px) / -2)',
                transform: 'rotateX(-90deg) translateZ(calc(var(--bh) / 2 - 2px))',
                backgroundImage:
                  'repeating-linear-gradient(0deg, #e7dcc4 0px, #e7dcc4 1.5px, #cebfa2 2.5px)',
              }}
            />
          </div>
        </div>

        {/* Drag Hint Badge */}
        <div className="pointer-events-none absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-[11px] font-medium text-emerald-200 flex items-center gap-1.5">
          <MoveHorizontal className="w-3.5 h-3.5 text-amber-300" />
          <span>Drag 360°</span>
        </div>
      </div>

      {/* 3D Camera Angle Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {PRESETS.map((preset) => {
          const isSelected = !autoRotate && activePreset === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                isSelected
                  ? 'bg-amber-400 text-emerald-950 border-amber-300 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-emerald-100 border-white/15'
              }`}
            >
              {preset.label}
            </button>
          )
        })}

        <button
          type="button"
          onClick={toggleAutoSpin}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border inline-flex items-center gap-1.5 ${
            autoRotate
              ? 'bg-emerald-500 text-emerald-950 border-emerald-400 shadow-md'
              : 'bg-white/10 hover:bg-white/20 text-emerald-100 border-white/15'
          }`}
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoRotate ? 'Auto Spin On' : 'Auto Spin'}</span>
        </button>

        <button
          type="button"
          onClick={() => applyPreset(PRESETS[0])}
          title="Reset angle"
          className="p-1.5 rounded-xl text-xs bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/15 transition cursor-pointer"
          aria-label="Reset 3D book angle"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="mt-2 text-[11px] text-emerald-300/85 flex items-center gap-1.5">
        <BookOpen className="w-3.5 h-3.5 text-amber-300" />
        <span>Drag left or right to rotate 360°, or tap any view preset above</span>
      </p>
    </div>
  )
}
