import type { SVGProps } from 'react'

const base = (props: SVGProps<SVGSVGElement>) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  'aria-hidden': true,
  focusable: false,
  ...props,
})

/** Points "forward": flips automatically in right-to-left pages. */
export const ArrowIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)} className={`rtl:-scale-x-100 ${p.className ?? ''}`}>
    <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="square" />
  </svg>
)
export const PlusIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M10 3v14M3 10h14" />
  </svg>
)
export const MinusIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M3 10h14" />
  </svg>
)
export const MenuIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M2 6h16M2 14h16" />
  </svg>
)
export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M4 4l12 12M16 4L4 16" />
  </svg>
)
export const ChevronIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M5 8l5 5 5-5" />
  </svg>
)
export const ExternalIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)} className={`rtl:-scale-x-100 ${p.className ?? ''}`}>
    <path d="M7 4h9v9M16 4L5 15" />
  </svg>
)
