import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Global tooltip layer.
 * Any element with `data-tooltip="..."` gets a themed tooltip on mouse hover
 * or keyboard focus. Optional `data-tooltip-side="right|top|bottom"`.
 * Rendered in a portal with fixed positioning, so it is never clipped by
 * overflow containers (sidebar, progress bars, cards).
 */
export function TooltipLayer() {
  const [tip, setTip] = useState(null)
  const [pos, setPos] = useState(null)
  const currentRef = useRef(null)
  const bubbleRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }

    const show = (el, delay = 0) => {
      const text = el.getAttribute('data-tooltip')
      if (!text) return
      currentRef.current = el
      clearTimer()
      timerRef.current = setTimeout(() => {
        if (currentRef.current !== el || !el.isConnected) return
        const r = el.getBoundingClientRect()
        setTip({
          text,
          side: el.getAttribute('data-tooltip-side') || 'top',
          rect: { top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height },
        })
      }, delay)
    }

    const hide = () => {
      clearTimer()
      currentRef.current = null
      setTip(null)
    }

    const onPointerOver = (e) => {
      if (e.pointerType === 'touch') return
      const el = e.target instanceof Element ? e.target.closest('[data-tooltip]') : null
      if (el) {
        if (el !== currentRef.current) show(el, 250)
      } else if (currentRef.current) {
        hide()
      }
    }

    const onPointerOut = (e) => {
      const el = currentRef.current
      if (!el) return
      if (!(e.relatedTarget instanceof Node) || !el.contains(e.relatedTarget)) hide()
    }

    const onFocusIn = (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-tooltip]') : null
      if (!el) return
      let focusVisible = true
      try {
        focusVisible = e.target.matches(':focus-visible')
      } catch {
        focusVisible = true
      }
      if (focusVisible) show(el, 0)
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') hide()
    }

    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    document.addEventListener('pointerdown', hide)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', hide)
    window.addEventListener('scroll', hide, true)
    window.addEventListener('resize', hide)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimer()
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      document.removeEventListener('pointerdown', hide)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', hide)
      window.removeEventListener('scroll', hide, true)
      window.removeEventListener('resize', hide)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useLayoutEffect(() => {
    if (!tip || !bubbleRef.current) {
      setPos(null)
      return
    }
    const b = bubbleRef.current.getBoundingClientRect()
    const gap = 8
    const margin = 8
    const vw = window.innerWidth
    const vh = window.innerHeight
    const r = tip.rect
    let side = tip.side
    let top = 0
    let left = 0

    if (side === 'right') {
      left = r.right + gap
      top = r.top + r.height / 2 - b.height / 2
      if (left + b.width > vw - margin) side = 'top'
    }
    if (side === 'top') {
      top = r.top - gap - b.height
      left = r.left + r.width / 2 - b.width / 2
      if (top < margin) side = 'bottom'
    }
    if (side === 'bottom') {
      top = r.bottom + gap
      left = r.left + r.width / 2 - b.width / 2
    }

    left = Math.max(margin, Math.min(left, vw - b.width - margin))
    top = Math.max(margin, Math.min(top, vh - b.height - margin))
    setPos({ top, left })
  }, [tip])

  if (!tip) return null

  return createPortal(
    <div
      ref={bubbleRef}
      role="tooltip"
      className="app-tooltip"
      data-visible={pos ? 'true' : 'false'}
      style={{ top: pos ? pos.top : -9999, left: pos ? pos.left : -9999 }}
    >
      {tip.text}
    </div>,
    document.body
  )
}
