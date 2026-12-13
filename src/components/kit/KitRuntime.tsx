'use client'

import { useEffect } from 'react'

const SCRIPTS = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js', '/assets/diagrams/mount.js']

/**
 * Starts the design kit's module scripts once React has hydrated the page, so
 * the kit's DOM work (the hero's word masks, fragments, moments, diagrams)
 * never races hydration. Each script loads once per document.
 */
export function KitRuntime() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[data-kit="${src}"]`)) continue
      const s = document.createElement('script')
      s.type = 'module'
      s.src = src
      s.dataset.kit = src
      document.body.appendChild(s)
    }
  }, [])
  return null
}
