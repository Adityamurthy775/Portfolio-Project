import { useCallback, useEffect, useRef, useState } from 'react'

const DEFAULT_ITEMS = ['Ambient', 'House', 'Techno', 'Jazz', 'Lo-Fi', 'Synthwave']

export default function OptionWheel({
  items = DEFAULT_ITEMS,
  defaultSelected = 0,
  onChange,
  textColor = '#a6a6a6',
  activeColor = '#ffffff',
  side = 'left',
  fontSize = 3,
  spacing = 1.4,
  curve = 1,
  tilt = 6,
  blur = 2,
  fade = 0.25,
  minOpacity = 0.05,
  smoothing = 200,
  inset = 80,
  loop = false,
  draggable = true,
  className = '',
}) {
  const rootRef = useRef(null)
  const itemRefs = useRef([])
  const positionRef = useRef(defaultSelected)
  const targetRef = useRef(defaultSelected)
  const frameRef = useRef(null)
  const lastTimeRef = useRef(0)
  const dragRef = useRef(null)
  const selectedRef = useRef(defaultSelected)
  const [selectedIndex, setSelectedIndex] = useState(defaultSelected)
  const [isDragging, setIsDragging] = useState(false)

  const runFrame = useCallback((now) => {
    const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05)
    lastTimeRef.current = now
    const rowHeight = Math.max(fontSize * spacing * 16, 1)
    const easing = 1 - Math.exp(-dt / Math.max(smoothing, 1) * 1000)
    const next = positionRef.current + (targetRef.current - positionRef.current) * easing
    const settled = Math.abs(targetRef.current - next) < 0.001
    positionRef.current = settled ? targetRef.current : next

    const mirror = side === 'right' ? -1 : 1
    const tiltRadians = (tilt * Math.PI) / 180
    const radius = tiltRadians > 0.0005 ? rowHeight / tiltRadians : 0

    itemRefs.current.forEach((element, index) => {
      if (!element) return
      let distance = index - positionRef.current
      if (loop && items.length > 1) {
        distance = ((distance % items.length) + items.length) % items.length
        if (distance > items.length / 2) distance -= items.length
      }
      const absoluteDistance = Math.abs(distance)
      const angle = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, distance * tiltRadians))
      const y = radius ? radius * Math.sin(angle) : distance * rowHeight
      const x = radius ? -mirror * radius * (1 - Math.cos(angle)) * curve : 0
      const rotation = radius ? (mirror * angle * 180) / Math.PI : 0
      element.style.transform = 'translate(' + x.toFixed(2) + 'px, calc(' + y.toFixed(2) + 'px - 50%)) rotate(' + rotation.toFixed(3) + 'deg)'
      element.style.opacity = String(Math.max(minOpacity, 1 - absoluteDistance * fade))
      element.style.filter = blur > 0 ? 'blur(' + (absoluteDistance * blur).toFixed(2) + 'px)' : 'none'
      element.style.setProperty('--ow-progress', Math.max(0, 1 - Math.min(absoluteDistance, 1)).toFixed(4))
    })

    frameRef.current = settled ? null : requestAnimationFrame(runFrame)
  }, [blur, curve, fade, fontSize, items.length, loop, minOpacity, side, smoothing, spacing, tilt])

  const startFrame = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    lastTimeRef.current = performance.now()
    frameRef.current = requestAnimationFrame(runFrame)
  }, [runFrame])

  const selectTarget = useCallback((value, snap = false) => {
    let next = value
    if (!loop) next = Math.min(Math.max(next, 0), Math.max(items.length - 1, 0))
    if (snap) next = Math.round(next)
    targetRef.current = next
    const index = ((Math.round(next) % items.length) + items.length) % items.length
    if (index !== selectedRef.current) {
      selectedRef.current = index
      setSelectedIndex(index)
      onChange?.(index, items[index])
    }
    startFrame()
  }, [items, loop, onChange, startFrame])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const onWheel = (event) => {
      event.preventDefault()
      const rowHeight = Math.max(fontSize * spacing * 16, 1)
      const delta = event.deltaMode === 1 ? event.deltaY * 24 : event.deltaY
      selectTarget(targetRef.current + Math.max(-1, Math.min(1, delta / rowHeight)))
    }
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => root.removeEventListener('wheel', onWheel)
  }, [fontSize, selectTarget, spacing])

  useEffect(() => {
    selectTarget(targetRef.current)
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [selectTarget])

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown' && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    selectTarget(Math.round(targetRef.current) + (event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 1), true)
  }

  const handlePointerDown = (event) => {
    if (!draggable) return
    dragRef.current = { y: event.clientY, start: targetRef.current, id: event.pointerId }
    setIsDragging(true)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current) return
    const rowHeight = Math.max(fontSize * spacing * 16, 1)
    const distance = event.clientY - dragRef.current.y
    if (Math.abs(distance) > 4) {
      rootRef.current?.setPointerCapture(dragRef.current.id)
      selectTarget(dragRef.current.start - distance / rowHeight)
    }
  }

  const handlePointerUp = () => {
    if (!dragRef.current) return
    dragRef.current = null
    setIsDragging(false)
    selectTarget(targetRef.current, true)
  }

  return (
    <div
      ref={rootRef}
      role='listbox'
      tabIndex={0}
      aria-label='Relevant skills'
      className={'relative h-full w-full select-none overflow-hidden outline-none [touch-action:none] ' + (isDragging ? 'cursor-grabbing ' : 'cursor-grab ') + className}
      style={{ '--ow-text': textColor, '--ow-active': activeColor, '--ow-size': fontSize + 'rem', '--ow-inset': inset + 'px' }}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {items.map((item, index) => (
        <div
          key={item + index}
          ref={(element) => { itemRefs.current[index] = element }}
          role='option'
          aria-selected={selectedIndex === index}
          onClick={() => selectTarget(index, true)}
          className={'absolute top-1/2 whitespace-nowrap leading-none [font-size:var(--ow-size)] [color:color-mix(in_srgb,var(--ow-active)_calc(var(--ow-progress,0)*100%),var(--ow-text))] ' + (side === 'right' ? 'right-[var(--ow-inset)] origin-right' : 'left-[var(--ow-inset)] origin-left')}
        >
          {item}
        </div>
      ))}
    </div>
  )
}
