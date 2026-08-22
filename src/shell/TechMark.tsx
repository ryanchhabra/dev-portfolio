import * as si from 'simple-icons'

type Props = {
  /** simple-icons export suffix, e.g. 'React' for siReact */
  name: string
  size?: number
  /** 'brand' uses the official brand colour; otherwise the CSS currentColor */
  color?: 'brand' | 'current'
  title?: string
}

/**
 * Renders a real brand mark from simple-icons. Using the official path data
 * avoids hand-drawn approximations of well-known logos.
 */
export default function TechMark({ name, size = 24, color = 'current', title }: Props) {
  const icon = (si as unknown as Record<string, { path: string; hex: string; title: string } | undefined>)[
    `si${name}`
  ]
  if (!icon) return null
  return (
    <svg
      role="img"
      aria-label={title ?? icon.title}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color === 'brand' ? `#${icon.hex}` : 'currentColor'}
      style={{ display: 'block', flex: 'none' }}
    >
      <path d={icon.path} />
    </svg>
  )
}
