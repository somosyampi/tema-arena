'use client'

import { useEffect, useRef, useState } from 'react'

const LABELS = { previous: 'Anteriores', next: 'Próximos' }

const track = (from: Element | null) => from?.closest('[data-rail]')?.querySelector<HTMLElement>('[data-track]') ?? null

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={flip ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
)

export function RailControls({ labels }: { labels?: Partial<typeof LABELS> }) {
  const t = { ...LABELS, ...labels }
  const root = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const list = track(root.current)
    if (!list) return
    // Folga de 4px: o scroll-snap e o arredondamento do zoom deixam a rolagem a frações do fim.
    const update = () => setEdges({ start: list.scrollLeft <= 4, end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 4 })
    update()
    list.addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      list.removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])

  const go = (direction: number) => {
    const list = track(root.current)
    list?.scrollBy({ left: direction * list.clientWidth * 0.9, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <div ref={root} className="rail-controls" data-idle={edges.start && edges.end ? '' : undefined}>
      <button className="icon-button" aria-label={t.previous} disabled={edges.start} onClick={() => go(-1)}>
        <Chevron flip />
      </button>
      <button className="icon-button" aria-label={t.next} disabled={edges.end} onClick={() => go(1)}>
        <Chevron />
      </button>
    </div>
  )
}
