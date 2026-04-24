import { useEffect, useRef, useState } from 'react'

function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const rafRef = useRef(null)
  const targetRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const ringPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const hoveringInteractiveRef = useRef(false)
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    setIsCoarsePointer(coarse)

    if (coarse) {
      return undefined
    }

    const handleMouseMove = (event) => {
      targetRef.current = { x: event.clientX, y: event.clientY }
      if (dotRef.current) {
        const dotScale = hoveringInteractiveRef.current ? 2 : 1
        dotRef.current.style.transform = `translate3d(${event.clientX - 6}px, ${event.clientY - 6}px, 0) scale(${dotScale})`
      }
    }

    const handleOver = (event) => {
      if (
        event.target.closest(
          'a, button, input, textarea, select, label, [role="button"], .interactive-target',
        )
      ) {
        hoveringInteractiveRef.current = true
        setIsHoveringInteractive(true)
      }
    }

    const handleOut = (event) => {
      if (
        event.target.closest(
          'a, button, input, textarea, select, label, [role="button"], .interactive-target',
        )
      ) {
        hoveringInteractiveRef.current = false
        setIsHoveringInteractive(false)
      }
    }

    const tick = () => {
      const ringPos = ringPosRef.current
      const target = targetRef.current
      ringPos.x += (target.x - ringPos.x) * 0.12
      ringPos.y += (target.y - ringPos.y) * 0.12

      if (ringRef.current) {
        const ringScale = hoveringInteractiveRef.current ? 1.5 : 1
        ringRef.current.style.transform = `translate3d(${ringPos.x - 18}px, ${ringPos.y - 18}px, 0) scale(${ringScale})`
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)
    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  if (isCoarsePointer) {
    return null
  }

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 rounded-full bg-neon-ice-500 mix-blend-screen"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border transition-colors duration-200"
        style={{ borderColor: isHoveringInteractive ? '#00ffd9' : '#d92644' }}
      />
    </>
  )
}

export default Cursor
