'use client'

import { FC } from 'react'

interface ArchitectureMapProps {
  steps: string[]
  stepIds: string[]
}

export const ArchitectureMap: FC<ArchitectureMapProps> = ({ steps, stepIds }) => {
  const handleClick = (index: number) => {
    const id = stepIds[index]
    if (!id) return
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-tertiary">
      {steps.map((step, sIdx) => (
        <span key={sIdx} className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleClick(sIdx)}
            aria-label={`Scroll to ${step} step`}
            className="px-3 py-1.5 bg-surface-container-high rounded text-bone-white whitespace-nowrap hover:bg-primary-container hover:text-surface-container-lowest focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:outline-none transition-colors cursor-pointer"
          >
            {step}
          </button>
          {sIdx < steps.length - 1 && (
            <span className="text-primary-container" aria-hidden="true">→</span>
          )}
        </span>
      ))}
    </div>
  )
}
